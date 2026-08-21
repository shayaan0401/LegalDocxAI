"""Orchestrator for planning, tool dispatch, retrieval, and conversation memory.

The agent contains no document-analysis, drafting, classification, extraction,
or editing implementation. Those operations are delegated exclusively to tools.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass
from typing import Any

from .memory import DocumentSession, DocumentStore
from .planner import Intent, plan
from .tools import (
    answer_document_question_tool,
    classify_document_tool,
    edit_docx_tool,
    extract_clause_tool,
    format_result_tool,
    general_chat_tool,
    generate_summary_tool,
    generate_template_tool,
    retrieve_document_tool,
)


logger = logging.getLogger(__name__)


@dataclass
class AgentResponse:
    """JSON-serializable response returned by the legal agent."""

    success: bool
    answer: str
    sources: list[dict[str, int]]
    intent: str
    tool: str | None = None
    error: str | None = None
    tool_result: Any | None = None

    @property
    def used_fallback(self) -> bool:
        """Compatibility flag for previous callers."""
        return not self.success

    def to_dict(self) -> dict[str, Any]:
        """Return the response using the common API JSON shape."""
        return {
            "success": self.success,
            "error": self.error,
            "result": {
                "answer": self.answer,
                "sources": self.sources,
                "intent": self.intent,
                "tool": self.tool,
                "tool_result": self.tool_result,
            },
        }


class LegalDocumentAgent:
    """Coordinate planner, tools, retriever, and lightweight memory only."""

    def __init__(self, store: DocumentStore) -> None:
        self.store = store

    @staticmethod
    def _sources(session: DocumentSession, evidence: list[dict[str, str | int]]) -> list[dict[str, int]]:
        """Map retrieved text back to existing chunk source identifiers."""
        texts = {str(item.get("text", "")) for item in evidence}
        return [chunk.source() for chunk in session.chunks if chunk.text in texts]

    def _record(
        self,
        document_id: str | None,
        user_message: str,
        answer: str,
        tool: str | None,
        intent: str,
    ) -> None:
        """Store the completed interaction and compact current-session summary."""
        if not document_id:
            return
        try:
            self.store.add_message(document_id, "user", user_message)
            self.store.add_message(
                document_id,
                "assistant",
                answer,
                tool_call={"tool": tool, "intent": intent},
            )
            session = self.store.get_document(document_id)
            if session:
                session.memory.set_summary(f"Latest request: {intent}. Latest tool: {tool}.")
        except KeyError:
            # A template request may not be tied to an uploaded document.
            return

    def run(
        self,
        user_message: str,
        document_id: str | None = None,
        payload: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Plan and dispatch a request, returning standard JSON.

        ``payload`` is optional structured input for edit/template actions. The
        agent never interprets document content; it simply passes data to tools.
        """
        decision = plan(user_message)
        intent = Intent(decision["intent"])
        logger.info("Legal Agent received intent '%s' for document session '%s'.", intent.value, document_id)
        session = self.store.get_document(document_id) if document_id else None
        data = payload or {}
        tool_name: str | None = None
        sources: list[dict[str, int]] = []

        document_intents = {
            Intent.SUMMARIZE,
            Intent.CLASSIFY,
            Intent.CLAUSE_ANALYSIS,
            Intent.ASK_DOCUMENT_QUESTION,
            Intent.EDIT_DOCUMENT,
        }
        if intent in document_intents and not session:
            return AgentResponse(False, "Upload a document before asking about it.", [], intent.value, error="Document session not found.").to_dict()

        if intent == Intent.CLASSIFY:
            tool_name = "classify_document_tool"
            response = classify_document_tool(session.document_data)
        elif intent == Intent.SUMMARIZE:
            tool_name = "generate_summary_tool"
            response = generate_summary_tool(session.document_data)
        elif intent == Intent.CLAUSE_ANALYSIS:
            tool_name = "extract_clause_tool"
            response = extract_clause_tool(session.document_data)
        elif intent == Intent.GENERATE_TEMPLATE:
            tool_name = "generate_template_tool"
            response = generate_template_tool(str(data.get("template_id", "")), data.get("details", {}))
        elif intent == Intent.EDIT_DOCUMENT:
            tool_name = "edit_docx_tool"
            response = edit_docx_tool(
                str(data.get("filename") or session.document_data.get("document_name", "legal-document.docx")),
                str(data.get("content") or session.document_data.get("text", "")),
                str(data.get("title") or session.document_data.get("document_name", "Legal Agreement")),
                user_message,
            )
        elif intent in {Intent.GENERAL_CHAT, Intent.UNKNOWN}:
            tool_name = "general_chat_tool"
            history = self.store.get_history(document_id) if document_id else []
            response = general_chat_tool(user_message, history)
        else:
            tool_name = "answer_document_question_tool"
            retrieval = retrieve_document_tool(user_message, session.document_data)
            if not retrieval["success"]:
                response = retrieval
            else:
                evidence = retrieval["result"]
                sources = self._sources(session, evidence)
                if not evidence:
                    answer = (
                        "I could not find information in the uploaded document "
                        "that answers this question."
                    )
                    self._record(document_id, user_message, answer, tool_name, intent.value)
                    return AgentResponse(True, answer, [], intent.value, tool_name).to_dict()
                response = answer_document_question_tool(
                    user_message,
                    evidence,
                    self.store.get_history(document_id),
                    intent.value,
                )

        if not response["success"]:
            logger.warning("Legal Agent tool '%s' failed for intent '%s'.", tool_name, intent.value)
            answer = "I could not complete that request. Please try again."
            self._record(document_id, user_message, answer, tool_name, intent.value)
            return AgentResponse(False, answer, sources, intent.value, tool_name, response["error"]).to_dict()

        presentation = format_result_tool(response["result"])
        answer = presentation["result"] if presentation["success"] else "The request completed, but its result could not be displayed."
        logger.info("Legal Agent completed intent '%s' with tool '%s'.", intent.value, tool_name)
        self._record(document_id, user_message, answer, tool_name, intent.value)
        tool_result = response["result"] if intent == Intent.EDIT_DOCUMENT else None
        return AgentResponse(True, answer, sources, intent.value, tool_name, tool_result=tool_result).to_dict()

    def ask(self, document_id: str, question: str) -> AgentResponse:
        """Compatibility adapter for the existing `/chat/ask` route."""
        result = self.run(question, document_id)
        payload = result["result"]
        return AgentResponse(
            success=result["success"],
            answer=payload["answer"],
            sources=payload["sources"],
            intent=payload["intent"],
            tool=payload["tool"],
            error=result["error"],
        )

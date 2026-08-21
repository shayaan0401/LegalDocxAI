"""Intent-only planner for the legal AI workflow.

This module deliberately has no FastAPI, document parsing, retrieval, or
editing logic. It classifies a user message so an orchestrator can decide what
to execute next.
"""

from __future__ import annotations

import logging
import re
from enum import StrEnum
from typing import TypedDict

try:
    from ai_client import call_groq_json
except ImportError:
    from ..ai_client import call_groq_json


logger = logging.getLogger(__name__)


class Intent(StrEnum):
    """Supported high-level user intents."""

    SUMMARIZE = "summarize"
    CLASSIFY = "classify"
    CLAUSE_ANALYSIS = "clause_analysis"
    EDIT_DOCUMENT = "edit_document"
    GENERATE_TEMPLATE = "generate_template"
    ASK_DOCUMENT_QUESTION = "ask_document_question"
    GENERAL_CHAT = "general_chat"
    UNKNOWN = "unknown"


class PlannerResult(TypedDict):
    """Stable planner result consumed by an agent orchestrator."""

    intent: str
    reason: str
    confidence: float


_INTENTS = {intent.value for intent in Intent}
_SYSTEM_PROMPT = """You are an intent classifier for a legal-document AI.
Classify the user's message into exactly one of these intents:
- summarize: request to summarize a document or its section
- classify: request to identify document type/category
- clause_analysis: request to find, explain, compare, identify, or assess clauses/risks
- edit_document: request to change, rewrite, redline, or edit a document
- generate_template: request to create/generate an agreement from a template
- ask_document_question: a factual question about an uploaded document
- general_chat: greeting, thanks, casual conversation, or a question not asking about a document
- unknown: anything else or insufficient context

Return only JSON in this shape:
{"intent":"one allowed intent","reason":"short reason","confidence":0.0}
"""


def _result(intent: Intent, reason: str, confidence: float) -> PlannerResult:
    """Create a normalized planner result."""
    return {
        "intent": intent.value,
        "reason": reason,
        "confidence": round(max(0.0, min(float(confidence), 1.0)), 2),
    }


def _fallback_plan(user_message: str) -> PlannerResult:
    """Classify common requests without an LLM when Groq is unavailable."""
    message = user_message.lower().strip()
    if not message:
        return _result(Intent.UNKNOWN, "The message is empty.", 1.0)

    if re.fullmatch(r"(?:hi|hello|hey|good morning|good afternoon|good evening|thanks|thank you)[!,. ]*", message):
        return _result(Intent.GENERAL_CHAT, "The message is a greeting or conversational message.", 0.95)

    if any(word in message for word in ("template", "generate agreement", "create agreement", "draft agreement")):
        return _result(Intent.GENERATE_TEMPLATE, "The message asks to create an agreement or use a template.", 0.82)
    if any(word in message for word in ("edit", "rewrite", "redline", "change this document", "modify document")):
        return _result(Intent.EDIT_DOCUMENT, "The message asks to modify document content.", 0.82)
    if any(word in message for word in ("summarize", "summary", "summarise")):
        return _result(Intent.SUMMARIZE, "The message asks for a summary.", 0.88)
    if any(word in message for word in ("classify", "document type", "what type of document", "category")):
        return _result(Intent.CLASSIFY, "The message asks for document classification.", 0.83)
    if any(word in message for word in (
        "clause", "indemnity", "confidentiality", "arbitration", "liability",
        "termination", "notice period", "risk", "missing", "compare",
    )):
        return _result(Intent.CLAUSE_ANALYSIS, "The message refers to clauses, obligations, or contractual risks.", 0.78)
    if any(word in message for word in ("who", "what", "when", "where", "how", "which")):
        return _result(Intent.ASK_DOCUMENT_QUESTION, "The message is a factual document question.", 0.65)
    return _result(Intent.UNKNOWN, "No reliable intent keyword was found.", 0.35)


def plan(user_message: str) -> PlannerResult:
    """Classify a user message with Groq and fall back safely to keywords.

    This function only returns a decision. It never reads a document, calls a
    tool, changes files, or depends on FastAPI.
    """
    if not isinstance(user_message, str):
        return _result(Intent.UNKNOWN, "The user message must be text.", 1.0)

    try:
        response = call_groq_json(_SYSTEM_PROMPT, f"User message:\n{user_message}")
        intent = str(response.get("intent", "")).strip().lower()
        if intent not in _INTENTS:
            raise ValueError("Groq returned an unsupported intent.")
        reason = str(response.get("reason", "Classified by Groq.")).strip() or "Classified by Groq."
        confidence = float(response.get("confidence", 0.7))
        return _result(Intent(intent), reason, confidence)
    except Exception as exc:
        logger.info("Planner is using keyword fallback: %s", exc)
        return _fallback_plan(user_message)


# Compatibility bridge for the existing agent. New code should consume plan()
# and dispatch its Intent outside this planner.
class ToolName(StrEnum):
    READ_DOCUMENT = "read_document"
    SEARCH_DOCUMENT = "search_document"
    FIND_CLAUSE = "find_clause"
    SUMMARIZE_SECTION = "summarize_section"
    EXPLAIN_CLAUSE = "explain_clause"
    RISK_ANALYSIS = "risk_analysis"
    MISSING_CLAUSE_DETECTOR = "missing_clause_detector"
    DOCUMENT_METADATA = "document_metadata"
    COMPARE_CLAUSES = "compare_clauses"


def choose_tool(question: str) -> ToolName:
    """Map the intent-only result to a legacy tool name for current callers."""
    result = plan(question)
    intent = Intent(result["intent"])
    if intent == Intent.SUMMARIZE:
        return ToolName.SUMMARIZE_SECTION
    if intent == Intent.CLASSIFY:
        return ToolName.DOCUMENT_METADATA
    if intent == Intent.CLAUSE_ANALYSIS:
        return ToolName.RISK_ANALYSIS if "risk" in question.lower() else ToolName.FIND_CLAUSE
    return ToolName.SEARCH_DOCUMENT

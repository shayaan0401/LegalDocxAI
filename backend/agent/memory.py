"""Lightweight in-memory conversation state for legal-document sessions.

This module is intentionally independent of FastAPI, databases, vector stores,
and retrieval systems. It holds only the current document context and recent
conversation state for the running Python process.
"""

from __future__ import annotations

import logging
from collections import deque
from dataclasses import dataclass, field
from threading import RLock
from typing import Any, Deque

from .retriever import DocumentChunk


logger = logging.getLogger(__name__)

MAX_MESSAGES = 20  # Ten user/assistant interactions.
MAX_TOOL_CALLS = 10


@dataclass
class ConversationMessage:
    """One user or assistant message stored in conversation memory."""

    role: str
    content: str
    tool_call: dict[str, Any] | None = None

    def to_dict(self) -> dict[str, Any]:
        """Return a JSON-serializable copy of this message."""
        result: dict[str, Any] = {"role": self.role, "content": self.content}
        if self.tool_call is not None:
            result["tool_call"] = self.tool_call.copy()
        return result


@dataclass
class ConversationTurn:
    """Legacy question/answer representation retained for the current agent."""

    question: str
    answer: str


class ConversationMemory:
    """Stores a document, its metadata, and a short conversation history."""

    def __init__(self, max_messages: int = MAX_MESSAGES) -> None:
        self._messages: Deque[ConversationMessage] = deque(maxlen=max_messages)
        self._tool_calls: Deque[dict[str, Any]] = deque(maxlen=MAX_TOOL_CALLS)
        self._document: dict[str, Any] | None = None
        self._document_type: str | None = None
        self._summary: str = ""

    def add_message(
        self,
        role: str,
        content: str,
        tool_call: dict[str, Any] | None = None,
    ) -> None:
        """Add one user or assistant message and optionally record its tool call."""
        normalized_role = role.strip().lower()
        if normalized_role not in {"user", "assistant"}:
            raise ValueError("role must be 'user' or 'assistant'.")
        message = ConversationMessage(normalized_role, str(content).strip(), tool_call)
        self._messages.append(message)
        if tool_call is not None:
            self._tool_calls.append(tool_call.copy())

    def get_history(self) -> list[dict[str, Any]]:
        """Return a JSON-safe copy of messages in chronological order."""
        return [message.to_dict() for message in self._messages]

    def clear(self, keep_document: bool = True) -> None:
        """Clear messages, tool calls, and summary; optionally clear document context."""
        self._messages.clear()
        self._tool_calls.clear()
        self._summary = ""
        if not keep_document:
            self._document = None
            self._document_type = None

    def set_document(self, document: dict[str, Any], document_type: str | None = None) -> None:
        """Set the current uploaded document and optional classified document type."""
        self._document = document.copy()
        self._document_type = document_type

    def get_document(self) -> dict[str, Any] | None:
        """Return a shallow copy of the current uploaded document."""
        return self._document.copy() if self._document is not None else None

    def get_document_type(self) -> str | None:
        """Return the current document classification, if it was provided."""
        return self._document_type

    def set_summary(self, summary: str) -> None:
        """Store a compact summary of the current conversation."""
        self._summary = str(summary).strip()

    def get_summary(self) -> str:
        """Return the stored conversation summary."""
        return self._summary

    def get_tool_calls(self) -> list[dict[str, Any]]:
        """Return previous tool-call metadata in chronological order."""
        return [tool_call.copy() for tool_call in self._tool_calls]


@dataclass
class DocumentSession:
    """Document-specific runtime state used by the existing legal agent."""

    document_id: str
    document_data: dict[str, Any]
    chunks: list[DocumentChunk]
    memory: ConversationMemory = field(default_factory=ConversationMemory)


class DocumentStore:
    """Thread-safe process-local registry of document conversation memories.

    The compatibility methods (`add_document`, `add_turn`, `history`, `reset`)
    keep the current chat router and agent operational. New callers should use
    `set_document`, `add_message`, `get_history`, and `clear`.
    """

    def __init__(self) -> None:
        self._sessions: dict[str, DocumentSession] = {}
        self._lock = RLock()

    def set_document(
        self,
        document_id: str,
        document_data: dict[str, Any],
        chunks: list[DocumentChunk] | None = None,
        document_type: str | None = None,
    ) -> None:
        """Create or replace a session's current uploaded document."""
        with self._lock:
            session = DocumentSession(document_id, document_data, chunks or [])
            session.memory.set_document(document_data, document_type)
            self._sessions[document_id] = session
            logger.info("Stored document session '%s'.", document_id)

    def get_document(self, document_id: str) -> DocumentSession | None:
        """Return the current session for an uploaded document ID."""
        with self._lock:
            return self._sessions.get(document_id)

    def add_message(
        self,
        document_id: str,
        role: str,
        content: str,
        tool_call: dict[str, Any] | None = None,
    ) -> None:
        """Add a message to one document's conversation memory."""
        with self._lock:
            session = self._sessions.get(document_id)
            if session is None:
                raise KeyError(f"No document session found for '{document_id}'.")
            session.memory.add_message(role, content, tool_call)

    def get_history(self, document_id: str) -> list[dict[str, Any]]:
        """Return one document's complete lightweight message history."""
        with self._lock:
            session = self._sessions.get(document_id)
            return session.memory.get_history() if session else []

    def clear(self, document_id: str | None = None, keep_document: bool = True) -> int:
        """Clear one session or all sessions, optionally removing document context."""
        with self._lock:
            sessions = list(self._sessions.values()) if document_id is None else []
            if document_id is not None and document_id in self._sessions:
                sessions = [self._sessions[document_id]]
            for session in sessions:
                session.memory.clear(keep_document=keep_document)
            logger.info("Cleared %d conversation session(s).", len(sessions))
            return len(sessions)

    # ---- Backwards-compatible API used by the current agent and chat route ----

    def add_document(self, document_id: str, document_data: dict, chunks: list[DocumentChunk]) -> None:
        """Compatibility alias for setting a document with its retrieval chunks."""
        self.set_document(document_id, document_data, chunks)

    def add_turn(self, document_id: str, question: str, answer: str) -> None:
        """Compatibility helper that stores a user/assistant interaction pair."""
        self.add_message(document_id, "user", question)
        self.add_message(document_id, "assistant", answer)

    def history(self, document_id: str) -> list[ConversationTurn]:
        """Return legacy question/answer turns for the existing agent prompt."""
        messages = self.get_history(document_id)
        turns: list[ConversationTurn] = []
        pending_question: str | None = None
        for message in messages:
            if message["role"] == "user":
                pending_question = message["content"]
            elif message["role"] == "assistant" and pending_question is not None:
                turns.append(ConversationTurn(pending_question, message["content"]))
                pending_question = None
        return turns[-10:]

    def reset(self, document_id: str | None = None) -> int:
        """Compatibility alias that clears conversation but retains the document."""
        return self.clear(document_id, keep_document=True)

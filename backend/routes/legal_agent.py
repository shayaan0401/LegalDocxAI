"""Standalone HTTP endpoint for the modular legal agent."""

from __future__ import annotations

import logging
from pathlib import Path

from fastapi import APIRouter
from pydantic import BaseModel, Field

try:
    from agent.agent import LegalDocumentAgent
    from agent.memory import DocumentStore
    from agent.retriever import chunk_document
    from utils.docx_reader import read_docx
    from utils.file_handler import find_uploaded_file
except ImportError:  # Supports package-style imports.
    from ..agent.agent import LegalDocumentAgent
    from ..agent.memory import DocumentStore
    from ..agent.retriever import chunk_document
    from ..utils.docx_reader import read_docx
    from ..utils.file_handler import find_uploaded_file


router = APIRouter(tags=["Legal Agent"])
_store = DocumentStore()
_agent = LegalDocumentAgent(_store)
logger = logging.getLogger(__name__)


class LegalAgentRequest(BaseModel):
    """JSON input accepted by the standalone legal-agent endpoint."""

    message: str = Field(min_length=1, max_length=5000)
    document_id: str | None = Field(default=None, min_length=1)
    conversation_id: str | None = Field(default=None, min_length=1)


def _load_document(document_id: str, conversation_id: str) -> dict | None:
    """Load a saved DOCX into this endpoint's independent agent memory."""
    current = _store.get_document(conversation_id)
    if current is not None and current.document_id == conversation_id:
        stored_id = current.document_data.get("document_id")
        if stored_id == document_id:
            return None

    path = find_uploaded_file(document_id)
    if path is None:
        return {"success": False, "error": "Document not found.", "result": None}
    if Path(path).suffix.lower() != ".docx":
        return {"success": False, "error": "Only DOCX documents are supported.", "result": None}

    try:
        document_data = read_docx(str(path))
        chunks = chunk_document(document_data.get("text", ""))
    except (OSError, ValueError) as exc:
        return {"success": False, "error": f"Unable to load document: {exc}", "result": None}

    if not chunks:
        return {"success": False, "error": "The document contains no readable text.", "result": None}

    # Keep the source document ID in the document data; the session is keyed
    # by conversation ID so separate conversations can use the same document.
    document_data = {**document_data, "document_id": document_id}
    _store.set_document(conversation_id, document_data, chunks)
    logger.info("Loaded document '%s' into Legal Agent conversation '%s'.", document_id, conversation_id)
    return None


@router.post("/legal-agent")
def legal_agent(payload: LegalAgentRequest) -> dict:
    """Run one independent Legal Agent turn and return JSON only."""
    conversation_id = payload.conversation_id or payload.document_id
    logger.info("Received Legal Agent request for conversation '%s'.", conversation_id)

    if payload.document_id and conversation_id:
        load_error = _load_document(payload.document_id, conversation_id)
        if load_error is not None:
            return {**load_error, "conversation_id": conversation_id}

    response = _agent.run(
        user_message=payload.message.strip(),
        document_id=conversation_id,
    )
    return {**response, "conversation_id": conversation_id}

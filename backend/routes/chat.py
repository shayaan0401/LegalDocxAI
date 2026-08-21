"""HTTP API for the retrieval-based legal-document assistant."""

from __future__ import annotations

from pydantic import BaseModel, Field
from fastapi import APIRouter, File, HTTPException, UploadFile

try:
    from agent.agent import LegalDocumentAgent
    from agent.memory import DocumentStore
    from agent.retriever import chunk_document
    from utils.docx_reader import read_docx
    from utils.file_handler import is_allowed_docx, save_upload
except ImportError:
    from ..agent.agent import LegalDocumentAgent
    from ..agent.memory import DocumentStore
    from ..agent.retriever import chunk_document
    from ..utils.docx_reader import read_docx
    from ..utils.file_handler import is_allowed_docx, save_upload

router = APIRouter(prefix="/chat", tags=["Legal Assistant"])
_store = DocumentStore()
_agent = LegalDocumentAgent(_store)


class ChatQuestion(BaseModel):
    """Request model for asking about one uploaded document."""

    document_id: str = Field(min_length=1)
    question: str = Field(min_length=1, max_length=5000)


class ResetRequest(BaseModel):
    """Optional document scope for clearing chat history."""

    document_id: str | None = None


@router.post("/upload")
async def upload_for_chat(file: UploadFile = File(...)) -> dict:
    """Upload a DOCX and prepare chunked in-memory context for chat."""
    if not is_allowed_docx(file.filename):
        raise HTTPException(status_code=400, detail="Only .docx files are supported.")
    saved = save_upload(file)
    try:
        document = read_docx(saved["saved_path"])
    except (FileNotFoundError, ValueError) as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    chunks = chunk_document(document.get("text", ""))
    if not chunks:
        raise HTTPException(status_code=400, detail="The DOCX contains no readable paragraph text.")
    _store.add_document(saved["document_id"], document, chunks)
    return {
        "document_id": saved["document_id"],
        "document_name": saved["original_filename"],
        "chunks_indexed": len(chunks),
    }


@router.post("/ask")
def ask_question(payload: ChatQuestion) -> dict:
    """Ask a grounded question and return its source chunks."""
    try:
        response = _agent.ask(payload.document_id, payload.question.strip())
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except Exception as exc:
        # Defensive boundary: unexpected agent failures never become server crashes.
        raise HTTPException(status_code=503, detail=f"Assistant is temporarily unavailable: {exc}") from exc
    return {"answer": response.answer, "sources": response.sources}


@router.post("/reset")
def reset_conversation(payload: ResetRequest | None = None) -> dict:
    """Clear memory for one document or all active chat sessions."""
    document_id = payload.document_id if payload else None
    cleared = _store.reset(document_id)
    if document_id and not cleared:
        raise HTTPException(status_code=404, detail="Document is not available for chat.")
    return {"message": "Conversation memory cleared.", "sessions_cleared": cleared}

"""Independent API endpoint for creating edited copies of uploaded DOCX files."""

from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

try:
    from services.document_editor import create_edited_docx_copy
    from utils.docx_reader import read_docx
    from utils.file_handler import find_uploaded_file
except ImportError:  # Supports package-style imports.
    from ..services.document_editor import create_edited_docx_copy
    from ..utils.docx_reader import read_docx
    from ..utils.file_handler import find_uploaded_file


router = APIRouter(prefix="/documents", tags=["Document Editor"])


class EditUploadedDocumentRequest(BaseModel):
    """Plain-language edit request for one previously uploaded document."""

    document_id: str = Field(min_length=1)
    command: str = Field(min_length=1, max_length=5000)


class SaveManualDocumentRequest(BaseModel):
    """Full text submitted by the browser-based manual document editor."""

    document_id: str = Field(min_length=1)
    content: str = Field(min_length=1, max_length=500_000)
    title: str | None = Field(default=None, max_length=200)


@router.post("/edit")
def edit_uploaded_document(payload: EditUploadedDocumentRequest) -> dict:
    """Create a downloadable edited copy while preserving the uploaded original."""
    source_path = find_uploaded_file(payload.document_id)
    if source_path is None:
        raise HTTPException(status_code=404, detail="Uploaded document was not found.")
    try:
        document = read_docx(str(source_path))
        result = create_edited_docx_copy(
            source_filename=source_path.name,
            content=str(document.get("text", "")),
            title=Path(source_path).stem,
            instruction=payload.command,
        )
        return {"success": True, "error": None, "result": result}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Could not create an edited DOCX copy.") from exc


@router.get("/{document_id}/content")
def get_editable_document_content(document_id: str) -> dict:
    """Return uploaded DOCX text for manual editing in the browser."""
    source_path = find_uploaded_file(document_id)
    if source_path is None:
        raise HTTPException(status_code=404, detail="Uploaded document was not found.")
    try:
        document = read_docx(str(source_path))
        return {
            "document_id": document_id,
            "title": Path(source_path).stem,
            "content": str(document.get("text", "")),
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Could not open the uploaded DOCX for editing.") from exc


@router.post("/save-edits")
def save_manual_document_edits(payload: SaveManualDocumentRequest) -> dict:
    """Export manually edited text as a new downloadable DOCX copy."""
    source_path = find_uploaded_file(payload.document_id)
    if source_path is None:
        raise HTTPException(status_code=404, detail="Uploaded document was not found.")
    try:
        result = create_edited_docx_copy(
            source_filename=source_path.name,
            content=payload.content,
            title=(payload.title or Path(source_path).stem).strip(),
        )
        return {"success": True, "error": None, "result": result}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Could not save the edited DOCX copy.") from exc

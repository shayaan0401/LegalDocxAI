"""
routes/documents.py

POST /upload-document

Accepts a .docx upload, saves it, runs it through the full pipeline
(document_pipeline.process_document()), saves the resulting report to
disk (so it can be fetched later via GET /download-report/{id}), and
returns the complete report.
"""

from fastapi import APIRouter, File, HTTPException, Query, UploadFile

try:
    from ..document_pipeline import process_document
    from ..utils.file_handler import is_allowed_docx, save_report, save_upload
except ImportError:
    import os
    import sys
    sys.path.append(os.path.join(os.path.dirname(__file__), ".."))
    from document_pipeline import process_document
    from utils.file_handler import is_allowed_docx, save_report, save_upload

router = APIRouter(tags=["Documents"])


@router.post("/upload-document")
async def upload_document(
    file: UploadFile = File(...),
    use_ai: bool = Query(
        default=True,
        description="If true, tries Groq AI first and falls back to "
                    "rule-based analysis if AI is unavailable. If "
                    "false, skips AI entirely.",
    ),
):
    """
    Upload a .docx file and receive the full analysis: classification,
    summary, and clause presence/absence report — all in one call.
    """
    if not is_allowed_docx(file.filename):
        raise HTTPException(status_code=400, detail="Only .docx files are supported.")

    saved = save_upload(file)

    try:
        result = process_document(saved["saved_path"], use_ai=use_ai)
    except (FileNotFoundError, ValueError) as e:
        raise HTTPException(status_code=400, detail=str(e))

    # Attach identity info and persist so /download-report/{id} works later.
    result["document_id"] = saved["document_id"]
    result["document_name"] = saved["original_filename"]

    save_report(saved["document_id"], result)

    return result
"""
routes/reports.py

POST /generate-report
    Re-runs the pipeline on a document that was already uploaded via
    POST /upload-document (referenced by document_id). Useful for
    regenerating the analysis with a different use_ai setting without
    re-uploading the file. Returns just the analysis portion and saves
    a new report under its own report_id.

GET /download-report/{report_id}
    Downloads a previously generated report (from either endpoint) as
    a JSON file.
"""

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

try:
    from ..document_pipeline import process_document
    from ..models.request import GenerateReportRequest
    from ..utils.file_handler import (
        find_uploaded_file,
        generate_id,
        load_report,
        report_file_path,
        save_report,
    )
except ImportError:
    import os
    import sys
    sys.path.append(os.path.join(os.path.dirname(__file__), ".."))
    from document_pipeline import process_document
    from models.request import GenerateReportRequest
    from utils.file_handler import (
        find_uploaded_file,
        generate_id,
        load_report,
        report_file_path,
        save_report,
    )

router = APIRouter(tags=["Reports"])


@router.post("/generate-report")
def generate_report(payload: GenerateReportRequest):
    """
    Regenerates the analysis for a previously uploaded document.

    Body: { "document_id": "...", "use_ai": true }
    """
    saved_path = find_uploaded_file(payload.document_id)

    if saved_path is None:
        raise HTTPException(
            status_code=404,
            detail=f"No uploaded document found for document_id '{payload.document_id}'. "
                   f"Upload it first via POST /upload-document.",
        )

    try:
        result = process_document(str(saved_path), use_ai=payload.use_ai)
    except (FileNotFoundError, ValueError) as e:
        raise HTTPException(status_code=400, detail=str(e))

    report_id = generate_id()
    save_report(report_id, result)

    return {
        "report_id": report_id,
        "classification": result["classification"],
        "summary": result["summary"],
        "clauses": result["clauses"],
    }


@router.get("/download-report/{report_id}")
def download_report(report_id: str):
    """
    Downloads a previously generated report as a JSON file.
    report_id comes from the response of /upload-document (document_id)
    or /generate-report (report_id) — both are saved under the same
    report store.
    """
    if load_report(report_id) is None:
        raise HTTPException(
            status_code=404,
            detail=f"No report found for id '{report_id}'.",
        )

    return FileResponse(
        path=report_file_path(report_id),
        filename=f"legal-docx-report-{report_id}.json",
        media_type="application/json",
    )
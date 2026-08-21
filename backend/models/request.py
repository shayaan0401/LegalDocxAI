"""
models/request.py

Pydantic schemas for request bodies. Note: /upload-document does NOT
use a model here since it's a multipart file upload (FastAPI's
UploadFile + Query params handle that directly) — Pydantic models are
only used for plain-JSON request bodies.
"""

from pydantic import BaseModel, Field


class GenerateReportRequest(BaseModel):
    """Body for POST /generate-report."""

    document_id: str = Field(
        ...,
        description="The document_id returned by a previous POST /upload-document call.",
    )
    use_ai: bool = Field(
        default=True,
        description="If true, tries Groq AI first and falls back to rule-based "
                    "analysis if AI is unavailable. If false, skips AI entirely.",
    )
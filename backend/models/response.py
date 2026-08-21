"""
models/response.py

Pydantic schemas describing what the API sends back. These mirror the
exact dict shapes returned by document_pipeline.process_document() and
the services it calls — kept in sync manually, since the pipeline
returns plain dicts (not these models) for flexibility.
"""

from typing import Optional

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str


class ClassificationResult(BaseModel):
    document_type: str
    confidence: float
    matched_keywords: list = []
    all_scores: dict = {}
    method: str
    fallback_used: bool = False
    fallback_reason: Optional[str] = None


class SummaryResult(BaseModel):
    document_name: Optional[str] = None
    document_type: Optional[str] = None
    summary: str
    important_headings: list = []
    summary_word_count: int
    word_count: int
    number_of_headings: int
    number_of_tables: int
    method: str
    fallback_used: bool = False
    fallback_reason: Optional[str] = None


class ClauseReportResult(BaseModel):
    document_name: Optional[str] = None
    document_type: Optional[str] = None
    number_of_found_clauses: int
    number_of_missing_clauses: int
    found_clauses: list
    missing_clauses: list
    clause_summary: dict
    matched_keywords: dict
    method: str
    fallback_used: bool = False
    fallback_reason: Optional[str] = None


class CompleteReport(BaseModel):
    """Returned by POST /upload-document."""

    document_id: str
    document_name: str
    word_count: int
    classification: ClassificationResult
    summary: SummaryResult
    clauses: ClauseReportResult
    used_ai: bool
    ai_fallback_triggered: bool
    pipeline_status: str


class GenerateReportResponse(BaseModel):
    """Returned by POST /generate-report."""

    report_id: str
    classification: ClassificationResult
    summary: SummaryResult
    clauses: ClauseReportResult
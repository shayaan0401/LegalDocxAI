"""Safe service wrappers and retrieval adapters for the legal-document agent.

The public ``*_tool`` functions deliberately contain no legal-document
business logic. They only call existing backend services and normalize the
result into a JSON-serializable response.
"""

from __future__ import annotations

import logging
from typing import Any, Callable, TypedDict

from .memory import DocumentSession
from .retriever import DocumentChunk, retrieve, retrieve_document

try:
    from document_pipeline import process_document
    from services.clause_extractor import generate_clause_report, generate_clause_report_smart
    from services.document_classifier import classify_document, classify_document_smart
    from services.summary_generator import generate_summary, generate_summary_smart
    from template_service import generate_agreement
    from services.document_editor import create_edited_docx_copy
    from services.legal_answer_generator import generate_general_chat_response, generate_grounded_answer
    from services.agent_response_formatter import format_agent_result
except ImportError:  # Supports package-style imports used by some deployments.
    from ..document_pipeline import process_document
    from ..services.clause_extractor import generate_clause_report, generate_clause_report_smart
    from ..services.document_classifier import classify_document, classify_document_smart
    from ..services.summary_generator import generate_summary, generate_summary_smart
    from ..template_service import generate_agreement
    from ..services.document_editor import create_edited_docx_copy
    from ..services.legal_answer_generator import generate_general_chat_response, generate_grounded_answer
    from ..services.agent_response_formatter import format_agent_result


logger = logging.getLogger(__name__)


class ToolResponse(TypedDict):
    """Common JSON response returned by every service tool."""

    success: bool
    error: str | None
    result: Any


def _success(result: Any) -> ToolResponse:
    """Return one standard successful tool response."""
    return {"success": True, "error": None, "result": result}


def _failure(error: Exception) -> ToolResponse:
    """Return a safe error response instead of raising from a tool."""
    logger.warning("Legal Agent tool failed: %s", error)
    return {"success": False, "error": str(error) or "Tool execution failed.", "result": None}


def classify_document_tool(document_data: dict, use_ai: bool = True) -> ToolResponse:
    """Call the existing document classification service."""
    try:
        result = classify_document_smart(document_data) if use_ai else classify_document(document_data)
        return _success(result)
    except Exception as exc:
        return _failure(exc)


def generate_summary_tool(
    document_data: dict,
    classification_data: dict | None = None,
    use_ai: bool = True,
) -> ToolResponse:
    """Call the existing document summary service."""
    try:
        result = (
            generate_summary_smart(document_data, classification_data)
            if use_ai
            else generate_summary(document_data, classification_data)
        )
        return _success(result)
    except Exception as exc:
        return _failure(exc)


def extract_clause_tool(
    document_data: dict,
    classification_data: dict | None = None,
    use_ai: bool = True,
) -> ToolResponse:
    """Call the existing clause extraction service."""
    try:
        result = (
            generate_clause_report_smart(document_data, classification_data)
            if use_ai
            else generate_clause_report(document_data, classification_data)
        )
        return _success(result)
    except Exception as exc:
        return _failure(exc)


def analyze_document_tool(file_path: str, use_ai: bool = True) -> ToolResponse:
    """Call the existing end-to-end document pipeline."""
    try:
        return _success(process_document(file_path, use_ai=use_ai))
    except Exception as exc:
        return _failure(exc)


def generate_template_tool(template_id: str, details: dict) -> ToolResponse:
    """Call the existing agreement template generation service."""
    try:
        result = generate_agreement(template_id, details)
        # Path is converted to text so the response remains JSON serializable.
        if isinstance(result, dict) and "path" in result:
            result = {**result, "path": str(result["path"])}
        return _success(result)
    except Exception as exc:
        return _failure(exc)


def edit_docx_tool(
    filename: str,
    content: str,
    title: str,
    command: str | None = None,
) -> ToolResponse:
    """Create a new edited DOCX with the existing editor, never overwriting source.

    ``command`` supports common plain-language edits. When it is omitted, the
    supplied content is exported unchanged as a new copy for compatibility.
    """
    try:
        return _success(create_edited_docx_copy(filename, content, title, command))
    except Exception as exc:
        return _failure(exc)


def retrieve_document_tool(question: str, document_data: dict) -> ToolResponse:
    """Call the simple document retriever and normalize its JSON result."""
    try:
        return _success(retrieve_document(question, document_data))
    except Exception as exc:
        return _failure(exc)


def answer_document_question_tool(
    question: str,
    context: list[dict[str, str | int]],
    history: list[dict[str, Any]],
    intent: str,
) -> ToolResponse:
    """Use the existing Groq client to write a grounded final answer."""
    try:
        return _success({"answer": generate_grounded_answer(question, context, history, intent)})
    except Exception as exc:
        return _failure(exc)


def general_chat_tool(message: str, history: list[dict[str, Any]]) -> ToolResponse:
    """Reply to a general message without loading or retrieving a document."""
    try:
        return _success({"answer": generate_general_chat_response(message, history)})
    except Exception as exc:
        return _failure(exc)


def format_result_tool(result: Any) -> ToolResponse:
    """Call the response-formatting service for a tool result."""
    try:
        return _success(format_agent_result(result))
    except Exception as exc:
        return _failure(exc)


def _context(chunks: list[DocumentChunk]) -> str:
    return "\n\n".join(f"[Chunk {chunk.index}]\n{chunk.text}" for chunk in chunks)


def read_document(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Return the first relevant document portions for a broad read request."""
    chunks = retrieve(session.chunks, question, limit=6)
    return _context(chunks), chunks


def search_document(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Retrieve document evidence relevant to a question."""
    chunks = retrieve(session.chunks, question)
    return _context(chunks), chunks


def find_clause(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Locate likely clause text using lexical retrieval."""
    return search_document(session, question)


def summarize_section(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Retrieve only the section most relevant to a requested summary."""
    return search_document(session, question)


def explain_clause(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Retrieve the clause evidence needed for a plain-language explanation."""
    return search_document(session, question)


def risk_analysis(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Compose legacy risk context from the clause-extraction tool result."""
    report_response = extract_clause_tool(session.document_data, use_ai=False)
    clause_report = report_response["result"] if report_response["success"] else {}
    chunks = retrieve(session.chunks, "liability indemnity termination payment confidentiality dispute notice", limit=6)
    report = (
        f"Detected clauses: {', '.join(clause_report.get('found_clauses', [])) or 'none'}.\n"
        f"Potentially missing clauses: {', '.join(clause_report.get('missing_clauses', [])) or 'none'}.\n\n"
    )
    return report + _context(chunks), chunks


def missing_clause_detector(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Compose legacy missing-clause context from the clause-extraction tool."""
    report_response = extract_clause_tool(session.document_data, use_ai=False)
    report = report_response["result"] if report_response["success"] else {}
    chunks = retrieve(session.chunks, question, limit=3)
    text = (
        f"Document type: {report.get('document_type', 'Unknown')}\n"
        f"Detected clauses: {', '.join(report.get('found_clauses', [])) or 'none'}\n"
        f"Missing from the standard checklist: {', '.join(report.get('missing_clauses', [])) or 'none'}\n\n"
        + _context(chunks)
    )
    return text, chunks


def document_metadata(session: DocumentSession, question: str) -> tuple[str, list[DocumentChunk]]:
    """Return legacy metadata by delegating classification and summary to tools."""
    document = session.document_data
    classification_response = classify_document_tool(document, use_ai=False)
    classification = classification_response["result"] if classification_response["success"] else {}
    summary_response = generate_summary_tool(document, classification, use_ai=False)
    summary = summary_response["result"] if summary_response["success"] else {}
    text = (
        f"Name: {document.get('document_name', 'Unknown')}\n"
        f"Word count: {document.get('word_count', 0)}\n"
        f"Headings: {', '.join(item['text'] for item in document.get('headings', [])) or 'None'}\n"
        f"Classification: {classification.get('document_type', 'Unknown')}\n"
        f"Summary: {summary.get('summary', '')}"
    )
    return text, []


TOOLS: dict[str, Callable[[DocumentSession, str], tuple[str, list[DocumentChunk]]]] = {
    "read_document": read_document,
    "search_document": search_document,
    "find_clause": find_clause,
    "summarize_section": summarize_section,
    "explain_clause": explain_clause,
    "risk_analysis": risk_analysis,
    "missing_clause_detector": missing_clause_detector,
    "document_metadata": document_metadata,
    "compare_clauses": search_document,
}

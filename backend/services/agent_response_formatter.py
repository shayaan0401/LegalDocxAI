"""Presentation service for converting existing tool results into chat text."""

from __future__ import annotations

import json
from typing import Any


def format_agent_result(result: Any) -> str:
    """Create readable text from a service result without changing its data."""
    if not isinstance(result, dict):
        return json.dumps(result, ensure_ascii=False, indent=2, default=str)

    summary = result.get("summary")
    if isinstance(summary, str) and summary.strip():
        return summary.strip()

    answer = result.get("answer")
    if isinstance(answer, str) and answer.strip():
        return answer.strip()

    if "found_clauses" in result or "missing_clauses" in result:
        found = result.get("found_clauses", [])
        missing = result.get("missing_clauses", [])
        found_text = ", ".join(str(item) for item in found) or "None detected"
        missing_text = ", ".join(str(item) for item in missing) or "None from the standard checklist"
        return f"Detected clauses: {found_text}.\n\nClauses requiring review: {missing_text}."

    document_type = result.get("document_type")
    if isinstance(document_type, str) and document_type.strip():
        return f"Document type: {document_type.strip()}."

    content = result.get("content")
    if isinstance(content, str) and content.strip():
        return content.strip()

    return json.dumps(result, ensure_ascii=False, indent=2, default=str)

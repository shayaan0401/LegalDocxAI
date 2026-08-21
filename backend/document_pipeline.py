"""
document_pipeline.py

Orchestrates the full Legal Docx analysis pipeline:

    DOCX Reader -> Document Classifier -> Summary Generator -> Clause Extractor

This is the ONLY place that wires the services together end-to-end.
main.py (the API layer) should ONLY ever call process_document() here —
it should never import individual services directly.

Each AI-capable step tries Groq first (classify_document_ai(),
generate_summary_ai(), generate_clause_report_ai()). If Groq fails for
any reason (missing key, network error, bad response), this pipeline
catches it right here and falls back to the matching rule-based
function — so the app never hard-fails just because AI is down.
"""

import logging
import sys

try:
    from utils.docx_reader import read_docx
    from services.clause_extractor import generate_clause_report, generate_clause_report_smart
    from services.document_classifier import classify_document, classify_document_smart
    from services.summary_generator import generate_summary, generate_summary_smart
except ImportError:  # Supports package-style imports.
    from .utils.docx_reader import read_docx
    from .services.clause_extractor import generate_clause_report, generate_clause_report_smart
    from .services.document_classifier import classify_document, classify_document_smart
    from .services.summary_generator import generate_summary, generate_summary_smart


logger = logging.getLogger(__name__)


def _classify(document_data: dict, use_ai: bool) -> dict:
    """use_ai=True -> classify_document_smart() (AI, auto-fallback to rule-based).
    use_ai=False -> classify_document() directly, no AI attempted at all."""
    if use_ai:
        return classify_document_smart(document_data)

    result = classify_document(document_data)
    result["fallback_used"] = False
    return result


def _summarize(document_data: dict, classification: dict, use_ai: bool) -> dict:
    """use_ai=True -> generate_summary_smart() (AI, auto-fallback to rule-based).
    use_ai=False -> generate_summary() directly, no AI attempted at all."""
    if use_ai:
        return generate_summary_smart(document_data, classification)

    result = generate_summary(document_data, classification)
    result["fallback_used"] = False
    return result


def _extract_clauses(document_data: dict, classification: dict, use_ai: bool) -> dict:
    """use_ai=True -> generate_clause_report_smart() (AI, auto-fallback to rule-based).
    use_ai=False -> generate_clause_report() directly, no AI attempted at all."""
    if use_ai:
        return generate_clause_report_smart(document_data, classification)

    result = generate_clause_report(document_data, classification)
    result["fallback_used"] = False
    return result


def process_document(file_path: str, use_ai: bool = True) -> dict:
    """
    Runs a .docx file through the full pipeline and returns one combined,
    JSON-serializable report.

    Parameters
    ----------
    file_path : str
        Path to a .docx file already saved on disk (e.g. in uploads/).
    use_ai : bool, default True
        If True, tries Groq for classification/summary/clauses, falling
        back to the rule-based version of each step independently if
        Groq fails. If False, skips AI entirely and uses the rule-based
        functions directly.

    Returns
    -------
    dict
        {
            "document_name": str,
            "word_count": int,
            "classification": {...},
            "summary": {...},
            "clauses": {...},
            "used_ai": bool,
            "ai_fallback_triggered": bool,   # True if ANY step fell back
            "pipeline_status": "success",
        }

    Raises
    ------
    FileNotFoundError / ValueError
        Propagated from docx_reader.read_docx() if the file is missing
        or isn't a valid .docx — main.py should catch these and turn
        them into a proper HTTP error response.
    """
    # Step 1: Extraction — always rule-based, no AI here by design.
    logger.info("Processing document '%s' (AI enabled: %s).", file_path, use_ai)
    document_data = read_docx(file_path)

    # Steps 2-4: classification feeds into summary + clauses, in order.
    classification = _classify(document_data, use_ai)
    summary = _summarize(document_data, classification, use_ai)
    clauses = _extract_clauses(document_data, classification, use_ai)

    ai_fallback_triggered = any(
        step_result.get("fallback_used", False)
        for step_result in (classification, summary, clauses)
    )

    result = {
        "document_name": document_data.get("document_name"),
        "word_count": document_data.get("word_count"),
        "classification": classification,
        "summary": summary,
        "clauses": clauses,
        "used_ai": use_ai,
        "ai_fallback_triggered": ai_fallback_triggered,
        "pipeline_status": "success",
    }
    logger.info("Finished processing document '%s'.", file_path)
    return result


# --------------------------------------------------------
# Manual Testing
# --------------------------------------------------------

if __name__ == "__main__":
    import json

    if len(sys.argv) < 2:
        print("Usage:\npython document_pipeline.py <path_to_docx> [--no-ai]")
        sys.exit(1)

    use_ai = "--no-ai" not in sys.argv

    result = process_document(sys.argv[1], use_ai=use_ai)
    print(json.dumps(result, indent=4, ensure_ascii=False))

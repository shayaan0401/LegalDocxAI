"""
services/clause_extractor.py

DOCUMENT INTELLIGENCE SERVICE — Step 4 of Phase 1.

Job:
Given a legal document, determine which standard legal clauses
are PRESENT vs MISSING and return a structured JSON report.

generate_clause_report()    -> rule-based (unchanged, always available offline)
generate_clause_report_ai() -> AI-based via Groq, SAME output shape
"""

import re


# --------------------------------------------------------
# Config
# --------------------------------------------------------

DEFAULT_DOCUMENT_TYPE = "Legal Document"


# --------------------------------------------------------
# Legal Clause Definitions
# --------------------------------------------------------

LEGAL_CLAUSES = {

    "Payment Clause": [
        "payment",
        "salary",
        "compensation",
        "remuneration",
        "consideration",
        "invoice",
        "payment terms",
        "fees",
    ],

    "Termination Clause": [
        "termination",
        "terminate",
        "termination of employment",
        "termination of agreement",
        "termination of contract",
    ],

    "Confidentiality Clause": [
        "confidential",
        "confidentiality",
        "non-disclosure",
        "proprietary information",
        "confidential information",
    ],

    "Arbitration Clause": [
        "arbitration",
        "arbitrator",
        "arbitral tribunal",
        "binding arbitration",
    ],

    "Notice Period Clause": [
        "notice period",
        "written notice",
        "days notice",
        "days' notice",
        "prior notice",
        "advance notice",
    ],

    "Liability Clause": [
        "liability",
        "limitation of liability",
        "liable for damages",
        "limited liability",
        "no liability",
    ],

    "Intellectual Property Rights Clause": [
        "intellectual property",
        "copyright",
        "patent",
        "trademark",
        "ip rights",
        "proprietary rights",
    ],

    "Indemnity Clause": [
        "indemnity",
        "indemnify",
        "indemnification",
        "hold harmless",
    ],

    "Jurisdiction Clause": [
        "jurisdiction",
        "governing law",
        "courts of",
        "exclusive jurisdiction",
        "subject to the laws of",
    ],

    "Force Majeure Clause": [
        "force majeure",
        "act of god",
        "beyond reasonable control",
        "beyond the control of",
    ],

    "Dispute Resolution Clause": [
        "dispute resolution",
        "settle disputes",
        "resolve disputes",
        "mediation",
        "amicably resolve",
    ],

}


# --------------------------------------------------------
# Helper Functions
# --------------------------------------------------------

def _normalize(text: str) -> str:
    """
    Lowercases text and removes extra spaces.
    """

    return re.sub(r"\s+", " ", text.lower()).strip()


def _keyword_exists(keyword: str, text: str) -> bool:
    """
    Performs word-boundary matching.

    Examples:
        liability       -> matches liability
        liability       -> does NOT match reliability

    Works with both single words and multi-word phrases.
    """

    pattern = r"\b" + re.escape(keyword.lower()) + r"\b"

    return bool(re.search(pattern, text))


def _score_clause_matches(document_data: dict) -> dict:
    """
    Searches the normalized document text for every
    clause keyword.

    Returns:

    {
        clause_name: [
            matched_keyword_1,
            matched_keyword_2,
            ...
        ]
    }
    """

    full_text = _normalize(
        document_data.get("text", "")
    )

    matches = {}

    for clause_name, keywords in LEGAL_CLAUSES.items():

        found_keywords = []

        for keyword in keywords:

            if _keyword_exists(keyword, full_text):
                found_keywords.append(keyword)

        matches[clause_name] = found_keywords

    return matches


def _extract_found_clauses(matches: dict) -> list:
    """
    Returns all clauses that were detected.
    """

    return [

        clause

        for clause, keywords in matches.items()

        if keywords

    ]


def _extract_missing_clauses(matches: dict) -> list:
    """
    Returns all clauses that were NOT detected.
    """

    return [

        clause

        for clause, keywords in matches.items()

        if not keywords

    ]


def _generate_clause_summary(matches: dict) -> dict:
    """
    Generates:

    {
        clause_name: "Present" or "Missing"
    }
    """

    return {

        clause: (
            "Present"
            if keywords
            else "Missing"
        )

        for clause, keywords in matches.items()

    }


# --------------------------------------------------------
# Public Function — Rule-Based
# --------------------------------------------------------

def generate_clause_report(
    document_data: dict,
    classification_data: dict = None,
) -> dict:
    """
    Generates a legal clause report.

    Parameters
    ----------
    document_data : dict

    classification_data : dict (optional)

    Returns
    -------
    dict

    Example:

    {
        "document_name": "...",

        "document_type": "...",

        "number_of_found_clauses": 7,

        "number_of_missing_clauses": 4,

        "found_clauses": [...],

        "missing_clauses": [...],

        "clause_summary": {...},

        "matched_keywords": {...},

        "method": "rule_based"
    }
    """

    matches = _score_clause_matches(
        document_data
    )

    found_clauses = _extract_found_clauses(
        matches
    )

    missing_clauses = _extract_missing_clauses(
        matches
    )

    clause_summary = _generate_clause_summary(
        matches
    )

    matched_keywords = {

        clause: keywords

        for clause, keywords in matches.items()

        if keywords

    }

    document_type = DEFAULT_DOCUMENT_TYPE

    if classification_data:

        document_type = classification_data.get(
            "document_type",
            DEFAULT_DOCUMENT_TYPE,
        )

    return {

        "document_name":
            document_data.get(
                "document_name"
            ),

        "document_type":
            document_type,

        "number_of_found_clauses":
            len(found_clauses),

        "number_of_missing_clauses":
            len(missing_clauses),

        "found_clauses":
            found_clauses,

        "missing_clauses":
            missing_clauses,

        "clause_summary":
            clause_summary,

        "matched_keywords":
            matched_keywords,

        "method":
            "rule_based",

    }


# --------------------------------------------------------
# Public Function — AI-Based (Groq)
# --------------------------------------------------------

try:
    from .ai_client import call_groq_json
except ImportError:
    from ai_client import call_groq_json

try:
    from ..utils.prompt_loader import load_prompt
except ImportError:
    import os
    import sys
    sys.path.append(os.path.join(os.path.dirname(__file__), "..", "utils"))
    from prompt_loader import load_prompt


_CLAUSE_TYPES = list(LEGAL_CLAUSES.keys())


def generate_clause_report_ai(
    document_data: dict,
    classification_data: dict = None,
) -> dict:
    """
    Generates a legal clause report using Groq (AI-based).

    Flow:
        Prompt
            ↓
        Document Text
            ↓
        Classification Result
            ↓
        Groq
            ↓
        JSON

    Parameters
    ----------
    document_data : dict
        Output of utils.docx_reader.read_docx()
    classification_data : dict, optional
        Output of services.document_classifier.classify_document()

    Returns
    -------
    dict — SAME shape as generate_clause_report(), with "method": "groq_llm".

    Raises
    ------
    RuntimeError
        If GROQ_API_KEY/MODEL_NAME is missing, or the Groq API call fails.
    """

    # Step 1: Prompt
    prompt_template = load_prompt("clause_extractor_prompt.txt")
    system_prompt = prompt_template.format(clause_types=", ".join(_CLAUSE_TYPES))

    # Step 2: Document Text
    text_excerpt = document_data.get("text", "")[:8000]

    # Step 3: Classification Result
    document_type = DEFAULT_DOCUMENT_TYPE
    if classification_data:
        document_type = classification_data.get("document_type", DEFAULT_DOCUMENT_TYPE)

    user_prompt = (
        f"Document type (from classifier, may be uncertain): {document_type}\n\n"
        f"Document text (may be truncated):\n{text_excerpt}"
    )

    # Step 4: Groq
    result = call_groq_json(system_prompt, user_prompt)

    if "clause_summary" not in result:
        raise RuntimeError(
            f"Invalid response from Groq: missing 'clause_summary'. Got: {result}"
        )

    found_clauses = result.get("found_clauses", [])
    missing_clauses = result.get("missing_clauses", [])

    # Step 5: JSON
    return {
        "document_name": document_data.get("document_name"),
        "document_type": document_type,
        "number_of_found_clauses": len(found_clauses),
        "number_of_missing_clauses": len(missing_clauses),
        "found_clauses": found_clauses,
        "missing_clauses": missing_clauses,
        "clause_summary": result.get("clause_summary", {}),
        "matched_keywords": result.get("matched_keywords", {}),
        "method": "groq_llm",
    }


# --------------------------------------------------------
# Public Function — Smart Wrapper (AI with automatic fallback)
# --------------------------------------------------------

def generate_clause_report_smart(document_data: dict, classification_data: dict = None) -> dict:
    """
    Tries generate_clause_report_ai() first.

    If it fails for ANY reason (missing API key, Groq down, rate
    limit, bad JSON, network error, etc.), falls back to the
    rule-based generate_clause_report() so the app never hard-fails.

    Returns the same shape as generate_clause_report(), plus:
        "fallback_used": bool
        "fallback_reason": str  (only present when fallback_used is True)
    """

    try:
        result = generate_clause_report_ai(document_data, classification_data)
        result["fallback_used"] = False
        return result

    except Exception as e:
        result = generate_clause_report(document_data, classification_data)
        result["fallback_used"] = True
        result["fallback_reason"] = str(e)
        return result


# --------------------------------------------------------
# Manual Testing
# --------------------------------------------------------

if __name__ == "__main__":

    import sys
    import os
    import json

    sys.path.append(

        os.path.join(
            os.path.dirname(__file__),
            "..",
            "utils",
        )

    )

    if len(sys.argv) < 2:

        print(
            "Usage:\n"
            "python clause_extractor.py <path_to_docx> [--ai|--smart]"
        )

        sys.exit(1)

    from docx_reader import read_docx
    from document_classifier import classify_document

    document_data = read_docx(
        sys.argv[1]
    )

    classification_result = classify_document(
        document_data
    )

    if "--smart" in sys.argv:
        clause_report = generate_clause_report_smart(document_data, classification_result)
    elif "--ai" in sys.argv:
        clause_report = generate_clause_report_ai(document_data, classification_result)
    else:
        clause_report = generate_clause_report(document_data, classification_result)

    print(

        json.dumps(
            clause_report,
            indent=4,
            ensure_ascii=False,
        )

    )
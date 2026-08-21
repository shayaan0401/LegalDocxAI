"""
services/summary_generator.py

DOCUMENT INTELLIGENCE SERVICE — Step 3 of Phase 1.

Job of this module: EXACTLY ONE THING.

Input
-----
document_data :
    Output of utils.docx_reader.read_docx()

classification_data :
    Output of services.document_classifier.classify_document()

Output
------
A concise, human-readable legal summary in JSON format.

generate_summary()    -> rule-based (unchanged, always available offline)
generate_summary_ai() -> AI-based via Groq, SAME output shape
"""

import re


# --------------------------------------------------------
# Config
# --------------------------------------------------------

MAX_IMPORTANT_HEADINGS = 6
DEFAULT_DOCUMENT_TYPE = "Legal Document"


# --------------------------------------------------------
# Helper Functions
# --------------------------------------------------------

def _extract_first_heading(document_data: dict):
    """
    Returns the first heading in the document.

    Usually this is the document title.
    """

    headings = document_data.get("headings", [])

    if not headings:
        return None

    return headings[0]["text"]


def _extract_document_type(classification_data: dict) -> str:
    """
    Extracts the classified document type.

    Falls back to "Legal Document" if:
    - Classification data is missing.
    - Document is unknown.
    - Document is ambiguous.
    """

    if not classification_data:
        return DEFAULT_DOCUMENT_TYPE

    doc_type = classification_data.get(
        "document_type",
        DEFAULT_DOCUMENT_TYPE,
    )

    if (
        doc_type.lower().startswith("unknown")
        or doc_type.lower().startswith("ambiguous")
    ):
        return DEFAULT_DOCUMENT_TYPE

    return doc_type


def _clean_heading_text(text: str) -> str:
    """
    Removes heading numbering.

    Examples:
        1. Parties
            -> Parties

        2.3 Compensation
            -> Compensation

        Section 4: Notice
            -> Notice
    """

    cleaned = re.sub(
        r"^\s*(section\s+)?\d+(\.\d+)*[\.\:\)]?\s*",
        "",
        text,
        flags=re.IGNORECASE,
    )

    return cleaned.strip().rstrip(":").strip()


def _extract_important_headings(
    document_data: dict,
    max_headings: int = MAX_IMPORTANT_HEADINGS,
):
    """
    Extracts clean and unique section headings.

    Rules:
    - Ignore document title.
    - Remove numbering.
    - Remove duplicates.
    - Limit number of headings.
    """

    headings = document_data.get("headings", [])

    # Ignore Title (level 0)
    body_headings = [

        heading

        for heading in headings

        if heading.get("level") not in (0, None)

    ]

    # Fallback if heading levels don't exist.
    if not body_headings and len(headings) > 1:
        body_headings = headings[1:]

    cleaned_headings = [

        _clean_heading_text(
            heading["text"]
        )

        for heading in body_headings

    ]

    seen = set()
    important_headings = []

    for heading in cleaned_headings:

        key = heading.lower()

        if heading and key not in seen:

            seen.add(key)
            important_headings.append(heading)

    return important_headings[:max_headings]


def _article_for(word: str) -> str:
    """
    Picks 'a' or 'an'.
    """

    return "an" if word[:1].lower() in "aeiou" else "a"


def _create_summary(
    document_type: str,
    important_headings: list,
) -> str:
    """
    Builds the final summary.
    """

    article = _article_for(document_type)

    # No headings found.
    if not important_headings:

        return (

            f"This document appears to be {article} "
            f"{document_type}. "

            f"No distinct section headings were found "
            f"to summarize further."

        )

    # Single heading.
    if len(important_headings) == 1:

        headings_phrase = important_headings[0]

    # Two headings.
    elif len(important_headings) == 2:

        headings_phrase = (

            f"{important_headings[0]} and "
            f"{important_headings[1]}"

        )

    # Three or more headings.
    else:

        headings_phrase = (

            ", ".join(
                important_headings[:-1]
            )

            + f", and {important_headings[-1]}"

        )

    return (

        f"This document appears to be {article} "
        f"{document_type}. "

        f"It contains clauses relating to "
        f"{headings_phrase}."

    )


# --------------------------------------------------------
# Public Function — Rule-Based
# --------------------------------------------------------

def generate_summary(
    document_data: dict,
    classification_data: dict = None,
) -> dict:
    """
    Generates a concise legal document summary.

    Parameters
    ----------
    document_data : dict

    classification_data : dict, optional


    Returns
    -------
    dict

    Example:

    {
        "document_name": "...",

        "document_type": "...",

        "summary": "...",

        "important_headings": [...],

        "summary_word_count": 25,

        "word_count": 1023,

        "number_of_headings": 5,

        "number_of_tables": 1,

        "method": "rule_based"
    }
    """

    document_type = _extract_document_type(
        classification_data
    )

    important_headings = _extract_important_headings(
        document_data
    )

    summary = _create_summary(
        document_type,
        important_headings,
    )

    metadata = document_data.get(
        "metadata",
        {},
    )

    number_of_headings = metadata.get(
        "number_of_headings",
        len(
            document_data.get(
                "headings",
                [],
            )
        ),
    )

    number_of_tables = metadata.get(
        "number_of_tables",
        len(
            document_data.get(
                "tables",
                [],
            )
        ),
    )

    return {

        "document_name":
            document_data.get(
                "document_name"
            ),

        "document_type":
            document_type,

        "summary":
            summary,

        "important_headings":
            important_headings,

        "summary_word_count":
            len(summary.split()),

        "word_count":
            document_data.get(
                "word_count",
                0,
            ),

        "number_of_headings":
            number_of_headings,

        "number_of_tables":
            number_of_tables,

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


def generate_summary_ai(document_data: dict, classification_data: dict = None) -> dict:
    """
    Generates a concise legal document summary using Groq (AI-based).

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
    dict — SAME shape as generate_summary(), with "method": "groq_llm".

    Raises
    ------
    RuntimeError
        If GROQ_API_KEY/MODEL_NAME is missing, or the Groq API call fails.
    """

    # Step 1: Prompt
    system_prompt = load_prompt("summary_prompt.txt")

    # Step 2: Document Text
    text_excerpt = document_data.get("text", "")[:6000]

    # Step 3: Classification Result
    document_type = _extract_document_type(classification_data)

    user_prompt = (
        f"Document type (from classifier, may be uncertain): {document_type}\n\n"
        f"Document text (may be truncated):\n{text_excerpt}"
    )

    # Step 4: Groq
    result = call_groq_json(system_prompt, user_prompt)

    if "summary" not in result:
        raise RuntimeError(
            f"Invalid response from Groq: missing 'summary'. Got: {result}"
        )

    summary = result.get("summary", "")
    important_headings = result.get("important_headings", [])

    metadata = document_data.get("metadata", {})
    number_of_headings = metadata.get("number_of_headings", len(document_data.get("headings", [])))
    number_of_tables = metadata.get("number_of_tables", len(document_data.get("tables", [])))

    # Step 5: JSON
    return {
        "document_name": document_data.get("document_name"),
        "document_type": document_type,
        "summary": summary,
        "important_headings": important_headings,
        "summary_word_count": len(summary.split()),
        "word_count": document_data.get("word_count", 0),
        "number_of_headings": number_of_headings,
        "number_of_tables": number_of_tables,
        "method": "groq_llm",
    }


# --------------------------------------------------------
# Public Function — Smart Wrapper (AI with automatic fallback)
# --------------------------------------------------------

def generate_summary_smart(document_data: dict, classification_data: dict = None) -> dict:
    """
    Tries generate_summary_ai() first.

    If it fails for ANY reason (missing API key, Groq down, rate
    limit, bad JSON, network error, etc.), falls back to the
    rule-based generate_summary() so the app never hard-fails.

    Returns the same shape as generate_summary(), plus:
        "fallback_used": bool
        "fallback_reason": str  (only present when fallback_used is True)
    """

    try:
        result = generate_summary_ai(document_data, classification_data)
        result["fallback_used"] = False
        return result

    except Exception as e:
        result = generate_summary(document_data, classification_data)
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
            "python summary_generator.py <path_to_docx> [--ai|--smart]"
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
        summary_result = generate_summary_smart(document_data, classification_result)
    elif "--ai" in sys.argv:
        summary_result = generate_summary_ai(document_data, classification_result)
    else:
        summary_result = generate_summary(document_data, classification_result)

    print(

        json.dumps(
            summary_result,
            indent=4,
            ensure_ascii=False,
        )

    )
"""
services/document_classifier.py

DOCUMENT INTELLIGENCE SERVICE — Step 2 of Phase 1.

This service performs AI-style reasoning. Raw extraction happens in
utils/docx_reader.py.

Input:
    Structured dictionary returned by utils.docx_reader.read_docx()

Output:
    Classification result of the legal document.

The public function `classify_document()` (rule-based) will remain
unchanged even after Groq integration — `classify_document_ai()` below
returns the SAME shape, just powered by Groq instead of keywords.
"""

import re
from collections import defaultdict


# --------------------------------------------------------
# Classification Constants
# --------------------------------------------------------

HEADING_WEIGHT = 3
BODY_WEIGHT = 1

# Minimum score required before assigning a document type.
MINIMUM_SCORE = 3


# --------------------------------------------------------
# Legal Document Categories
# --------------------------------------------------------

DOCUMENT_CATEGORIES = {

    "Employment Agreement": [
        "employment agreement",
        "employee",
        "employer",
        "job title",
        "annual salary",
        "compensation",
        "probation period",
        "termination of employment",
        "notice period",
        "job description",
    ],

    "Non-Disclosure Agreement (NDA)": [
        "non-disclosure",
        "nda",
        "confidential information",
        "confidentiality agreement",
        "disclosing party",
        "receiving party",
        "trade secret",
        "proprietary information",
    ],

    "Lease / Rental Agreement": [
        "lease agreement",
        "landlord",
        "tenant",
        "rental agreement",
        "monthly rent",
        "security deposit",
        "leased premises",
        "lease term",
        "eviction",
    ],

    "Service Agreement": [
        "service agreement",
        "service provider",
        "scope of work",
        "deliverables",
        "statement of work",
        "service fees",
        "client agrees",
        "contractor agrees",
    ],

    "Partnership Agreement": [
        "partnership agreement",
        "partners agree",
        "capital contribution",
        "profit sharing",
        "partnership dissolution",
        "general partner",
    ],

    "Sales / Purchase Agreement": [
        "purchase agreement",
        "sale of goods",
        "buyer",
        "seller",
        "purchase price",
        "delivery of goods",
        "bill of sale",
    ],

    "Loan Agreement": [
        "loan agreement",
        "principal amount",
        "interest rate",
        "borrower",
        "lender",
        "repayment schedule",
        "default on payment",
    ],

    "Power of Attorney": [
        "power of attorney",
        "attorney-in-fact",
        "grantor",
        "principal hereby appoints",
        "revocation of power",
    ],

    "Terms and Conditions": [
        "terms and conditions",
        "terms of service",
        "user agrees",
        "governing law",
        "limitation of liability",
        "acceptable use",
    ],

}


# --------------------------------------------------------
# Internal Helper Functions
# --------------------------------------------------------

def _normalize(text: str) -> str:
    """
    Lowercases text and removes extra spaces.
    """
    return re.sub(r"\s+", " ", text.lower()).strip()


def _score_categories(document_data: dict) -> dict:
    """
    Scores each document category based on keyword occurrences.

    Heading matches are weighted more heavily than body matches.

    Returns:
        {
            category_name: {
                "score": int,
                "matched_keywords": []
            }
        }
    """

    full_text = _normalize(
        document_data.get("text", "")
    )

    heading_text = _normalize(
        " ".join(
            heading["text"]
            for heading in document_data.get("headings", [])
        )
    )

    scores = defaultdict(
        lambda: {
            "score": 0,
            "matched_keywords": [],
        }
    )

    for category, keywords in DOCUMENT_CATEGORIES.items():

        for keyword in keywords:

            heading_hits = heading_text.count(keyword)

            body_hits = (
                full_text.count(keyword)
                - heading_hits
            )

            body_hits = max(body_hits, 0)

            weighted_score = (
                (heading_hits * HEADING_WEIGHT)
                + (body_hits * BODY_WEIGHT)
            )

            if weighted_score > 0:

                scores[category]["score"] += weighted_score
                scores[category]["matched_keywords"].append(keyword)

    return scores


def _confidence_from_scores(
    scores: dict,
    top_category: str
) -> float:
    """
    Calculates confidence score.

    Formula:
        top_score / total_score
    """

    total_score = sum(
        data["score"]
        for data in scores.values()
    )

    if total_score == 0:
        return 0.0

    confidence = (
        scores[top_category]["score"]
        / total_score
    )

    return round(confidence, 2)


def _sorted_scores(scores: dict) -> dict:
    """
    Returns category scores sorted from highest to lowest.
    """

    return dict(

        sorted(

            (
                (category, data["score"])
                for category, data in scores.items()
            ),

            key=lambda item: item[1],
            reverse=True,

        )

    )


# --------------------------------------------------------
# Public Function — Rule-Based
# --------------------------------------------------------

def classify_document(document_data: dict) -> dict:
    """
    Classifies the legal document.

    Parameters
    ----------
    document_data : dict

    Returns
    -------
    dict

    Example:

    {
        "document_type": "...",
        "confidence": 0.87,
        "matched_keywords": [...],
        "all_scores": {...},
        "method": "rule_based"
    }
    """

    scores = _score_categories(document_data)

    # No keyword matches at all.
    if not scores:

        return {
            "document_type": "Unknown / Unclassified",
            "confidence": 0.0,
            "matched_keywords": [],
            "all_scores": {},
            "method": "rule_based",
        }

    # Highest scoring category.
    top_category = max(
        scores,
        key=lambda category: scores[category]["score"],
    )

    top_score = scores[top_category]["score"]

    # Weak classification.
    if top_score < MINIMUM_SCORE:

        return {
            "document_type": "Unknown / Low Confidence",
            "confidence": 0.0,
            "matched_keywords": [],
            "all_scores": _sorted_scores(scores),
            "method": "rule_based",
        }

    # Detect ties.
    tied_categories = [

        category

        for category, data in scores.items()

        if data["score"] == top_score

    ]

    if len(tied_categories) > 1:

        return {
            "document_type": "Ambiguous / Needs Review",
            "confidence": 0.0,
            "matched_keywords": [],
            "all_scores": _sorted_scores(scores),
            "method": "rule_based",
        }

    confidence = _confidence_from_scores(
        scores,
        top_category,
    )

    return {

        "document_type":
            top_category,

        "confidence":
            confidence,

        "matched_keywords":
            scores[top_category]["matched_keywords"],

        "all_scores":
            _sorted_scores(scores),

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


def classify_document_ai(document_data: dict) -> dict:
    """
    Classifies the legal document using Groq (AI-based).

    Flow:
        load prompt
            ↓
        prepare user document text
            ↓
        send to Groq
            ↓
        receive JSON
            ↓
        return JSON

    Parameters
    ----------
    document_data : dict
        Output of utils.docx_reader.read_docx()

    Returns
    -------
    dict — SAME shape as classify_document(), with "method": "groq_llm":

    {
        "document_type": "...",
        "confidence": 0.87,
        "matched_keywords": [...],
        "all_scores": {},
        "method": "groq_llm"
    }

    Raises
    ------
    RuntimeError
        If GROQ_API_KEY/MODEL_NAME is missing, or the Groq API call fails.
    """

    # Step 1: load prompt
    system_prompt = load_prompt("document_classifier.txt")

    # Step 2: prepare user document text
    headings = ", ".join(
        heading["text"]
        for heading in document_data.get("headings", [])
    )
    text_excerpt = document_data.get("text", "")[:6000]

    user_prompt = (
        f"Document headings: {headings if headings else '(none found)'}\n\n"
        f"Document text (may be truncated):\n{text_excerpt}"
    )

    # Step 3: send to Groq  /  Step 4: receive JSON
    result = call_groq_json(system_prompt, user_prompt)

    # Step 5: return JSON (in the same shape as classify_document())
    return {
        "document_type": result.get("document_type", "Unknown / Unclassified"),
        "confidence": float(result.get("confidence", 0.0)),
        "matched_keywords": result.get("matched_keywords", []),
        "all_scores": {},
        "method": "groq_llm",
    }


# --------------------------------------------------------
# Public Function — Smart Wrapper (AI with automatic fallback)
# --------------------------------------------------------

def classify_document_smart(document_data: dict) -> dict:
    """
    Tries classify_document_ai() first.

    If it fails for ANY reason (missing API key, Groq down, rate
    limit, bad JSON, network error, etc.), falls back to the
    rule-based classify_document() so the app never hard-fails.

    Returns the same shape as classify_document(), plus:
        "fallback_used": bool
        "fallback_reason": str  (only present when fallback_used is True)
    """

    try:
        result = classify_document_ai(document_data)
        result["fallback_used"] = False
        return result

    except Exception as e:
        result = classify_document(document_data)
        result["fallback_used"] = True
        result["fallback_reason"] = str(e)
        return result


# --------------------------------------------------------
# Manual Testing
# --------------------------------------------------------

if __name__ == "__main__":

    import json
    import os
    import sys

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
            "python document_classifier.py <path_to_docx> [--ai|--smart]"
        )

        sys.exit(1)

    from docx_reader import read_docx

    document_data = read_docx(
        sys.argv[1]
    )

    if "--smart" in sys.argv:
        result = classify_document_smart(document_data)
    elif "--ai" in sys.argv:
        result = classify_document_ai(document_data)
    else:
        result = classify_document(document_data)

    print(
        json.dumps(
            result,
            indent=4,
            ensure_ascii=False,
        )
    )
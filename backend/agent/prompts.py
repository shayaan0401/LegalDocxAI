"""Compatibility exports for prompts now owned by the service layer.

New business services should import from ``services.legal_agent_prompts``.
This module preserves older imports without duplicating prompt text.
"""

try:
    from services.legal_agent_prompts import (
        BASE_GUARDRAILS,
        CLAUSE_EXPLANATION_PROMPT,
        COMPARISON_PROMPT,
        GENERAL_QA_PROMPT,
        RISK_ANALYSIS_PROMPT,
        SUMMARIZATION_PROMPT,
    )
except ImportError:  # Supports package-style imports.
    from ..services.legal_agent_prompts import (
        BASE_GUARDRAILS,
        CLAUSE_EXPLANATION_PROMPT,
        COMPARISON_PROMPT,
        GENERAL_QA_PROMPT,
        RISK_ANALYSIS_PROMPT,
        SUMMARIZATION_PROMPT,
    )

__all__ = [
    "BASE_GUARDRAILS",
    "CLAUSE_EXPLANATION_PROMPT",
    "COMPARISON_PROMPT",
    "GENERAL_QA_PROMPT",
    "RISK_ANALYSIS_PROMPT",
    "SUMMARIZATION_PROMPT",
]

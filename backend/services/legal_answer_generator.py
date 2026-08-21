"""Grounded final-answer generation for the Legal Agent."""

from __future__ import annotations

import logging
from typing import Any

try:
    from ai_client import call_groq_json
    from services.legal_agent_prompts import GENERAL_QA_PROMPT
except ImportError:  # Supports package-style imports.
    from ..ai_client import call_groq_json
    from .legal_agent_prompts import GENERAL_QA_PROMPT


logger = logging.getLogger(__name__)

_GENERAL_CHAT_PROMPT = """You are LexAI, a helpful legal-document assistant.
Reply naturally and briefly to greetings and general product questions. Do not
claim to have found information in a document unless document evidence was
provided. You are not a substitute for a qualified lawyer. Return JSON with
one key: answer."""


def generate_general_chat_response(message: str, history: list[dict[str, Any]]) -> str:
    """Generate a non-document response without retrieval or document claims."""
    try:
        result = call_groq_json(
            _GENERAL_CHAT_PROMPT,
            f"Conversation history: {history[-6:]}\n\nUser message: {message}",
        )
        answer = str(result.get("answer", "")).strip()
        if answer:
            return answer
    except Exception as exc:
        logger.info("General chat Groq request failed; using local greeting: %s", exc)
    return "Hello! I can help you analyse, summarise, edit, or review a legal document."

def generate_grounded_answer(
    question: str,
    context: list[dict[str, str | int]],
    history: list[dict[str, Any]],
    intent: str,
) -> str:
    """Generate one grounded answer from already-retrieved document evidence."""
    user_prompt = (
        f"Intent: {intent}\nQuestion: {question}\n\n"
        f"Conversation history: {history}\n\n"
        f"Document evidence: {context}"
    )
    result = call_groq_json(GENERAL_QA_PROMPT, user_prompt)
    answer = str(result.get("answer", "")).strip()
    if not answer:
        raise RuntimeError("Groq response did not contain an answer.")
    logger.info("Generated grounded answer for intent '%s'.", intent)
    return answer

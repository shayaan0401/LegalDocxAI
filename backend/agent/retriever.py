"""Simple lexical retrieval for the currently uploaded document.

This module uses chunk and keyword matching only. It intentionally has no
embeddings, vector database, FAISS, or external retrieval dependency.
"""

from __future__ import annotations

import re
import logging
from dataclasses import dataclass

CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
_TOKEN_RE = re.compile(r"[a-zA-Z0-9_'-]+")
_STOP_WORDS = {
    "about", "are", "can", "could", "does", "for", "from", "has",
    "have", "how", "into", "is", "its", "may", "not", "that", "the",
    "their", "this", "was", "what", "when", "where", "which", "who",
    "will", "with", "would", "your",
}
logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class DocumentChunk:
    """A source-addressable portion of an uploaded document."""

    index: int
    text: str
    page: int = 1  # DOCX does not expose reliable rendered page numbers.

    def source(self) -> dict[str, int]:
        """Return the API's stable source representation."""
        return {"page": self.page, "chunk": self.index}


def chunk_document(text: str, chunk_size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> list[DocumentChunk]:
    """Split text into overlapping character chunks, preferring word boundaries."""
    if not text.strip():
        return []
    if chunk_size <= overlap:
        raise ValueError("chunk_size must be greater than overlap")

    chunks: list[DocumentChunk] = []
    start = 0
    index = 1
    while start < len(text):
        end = min(start + chunk_size, len(text))
        if end < len(text):
            boundary = text.rfind(" ", start, end)
            if boundary > start + (chunk_size // 2):
                end = boundary
        piece = text[start:end].strip()
        if piece:
            chunks.append(DocumentChunk(index=index, text=piece))
            index += 1
        if end >= len(text):
            break
        start = max(end - overlap, start + 1)
    return chunks


def _terms(text: str) -> set[str]:
    """Return meaningful lexical terms for transparent chunk matching."""
    return {
        token.lower()
        for token in _TOKEN_RE.findall(text)
        if len(token) > 2 and token.lower() not in _STOP_WORDS
    }


def _score_chunk(chunk: DocumentChunk, question: str) -> int:
    """Calculate a transparent lexical relevance score for one chunk."""
    question_terms = _terms(question)
    if not question_terms:
        return 0
    chunk_text = chunk.text.lower()
    score = len(question_terms & _terms(chunk.text))
    # Exact question and phrase matches receive a small, deterministic boost.
    if question.lower().strip() and question.lower().strip() in chunk_text:
        score += len(question_terms) + 2
    for term in question_terms:
        if term in chunk_text:
            score += 1
    return score


def retrieve(chunks: list[DocumentChunk], query: str, limit: int = 4) -> list[DocumentChunk]:
    """Return the best lexical matches, preserving document order for context."""
    if not chunks:
        return []
    if not _terms(query):
        return chunks[:limit]

    scored: list[tuple[int, DocumentChunk]] = []
    for chunk in chunks:
        scored.append((_score_chunk(chunk, query), chunk))

    scored.sort(key=lambda item: (-item[0], item[1].index))
    selected = [chunk for score, chunk in scored[:limit] if score > 0]
    return sorted(selected or [chunk for _, chunk in scored[:limit]], key=lambda chunk: chunk.index)


def retrieve_document(
    question: str,
    document_data: dict,
    limit: int = 4,
) -> list[dict[str, str | int]]:
    """Return the best matching text chunks from an uploaded document.

    Parameters
    ----------
    question:
        The user's question.
    document_data:
        The structured output from the existing DOCX reader. Its ``text`` field
        is chunked locally; no external retrieval service is involved.
    limit:
        Maximum number of matching chunks to return.

    Returns
    -------
    list[dict]
        Each item contains only JSON-safe ``text`` and ``score`` values.
    """
    if not isinstance(question, str) or not isinstance(document_data, dict):
        return []
    text = document_data.get("text", "")
    if not isinstance(text, str) or not text.strip() or limit <= 0:
        return []

    chunks = chunk_document(text)
    ranked = [(_score_chunk(chunk, question), chunk) for chunk in chunks]
    ranked.sort(key=lambda item: (-item[0], item[1].index))

    # For a non-empty question with no lexical overlap, report no evidence
    # rather than returning unrelated document text as a match.
    matches = [(score, chunk) for score, chunk in ranked if score > 0][:limit]
    logger.debug("Retrieved %d lexical chunk(s) for a document question.", len(matches))
    return [{"text": chunk.text, "score": score} for score, chunk in matches]


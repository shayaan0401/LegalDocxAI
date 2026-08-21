"""Agentic legal-document assistant package."""

from .agent import LegalDocumentAgent
from .memory import DocumentStore

__all__ = ["DocumentStore", "LegalDocumentAgent"]



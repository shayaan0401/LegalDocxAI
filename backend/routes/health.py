"""
routes/health.py

Simple health check endpoints — used by monitoring, load balancers,
or just to confirm the API is up.
"""

from fastapi import APIRouter

try:
    from ..models.response import HealthResponse
except ImportError:
    import os
    import sys
    sys.path.append(os.path.join(os.path.dirname(__file__), ".."))
    from models.response import HealthResponse

router = APIRouter(tags=["Health"])


@router.get("/", response_model=HealthResponse)
def root():
    """Root health check."""
    return {"status": "ok", "service": "Legal Docx API"}


@router.get("/health", response_model=HealthResponse)
def health():
    """Dedicated health check endpoint."""
    return {"status": "ok", "service": "Legal Docx API"}
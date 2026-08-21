"""
utils/file_handler.py

Handles everything about touching the filesystem for uploaded documents
and generated reports:
    - saving an uploaded .docx under a generated document_id
    - finding a previously uploaded file by document_id
    - saving / loading a generated report as JSON, keyed by an id

No AI or document-analysis logic here — this is I/O only.
"""

import json
import shutil
import uuid
from pathlib import Path
from typing import Optional

from fastapi import UploadFile

try:
    from ..config import ALLOWED_EXTENSIONS, UPLOADS_DIR, REPORTS_DIR
except ImportError:
    import os
    import sys
    sys.path.append(os.path.join(os.path.dirname(__file__), ".."))
    from config import ALLOWED_EXTENSIONS, UPLOADS_DIR, REPORTS_DIR


# --------------------------------------------------------
# IDs
# --------------------------------------------------------

def generate_id() -> str:
    """Returns a new random hex id, used for both document_id and report_id."""
    return uuid.uuid4().hex


# --------------------------------------------------------
# Upload validation
# --------------------------------------------------------

def is_allowed_docx(filename: Optional[str]) -> bool:
    """True if filename is non-empty and ends with an allowed extension."""
    if not filename:
        return False
    return filename.lower().endswith(ALLOWED_EXTENSIONS)


# --------------------------------------------------------
# Saving / finding uploaded files
# --------------------------------------------------------

def save_upload(file: UploadFile) -> dict:
    """
    Saves an uploaded file to UPLOADS_DIR under a generated document_id,
    keeping the original extension. The original filename is NOT reused
    as the on-disk filename (avoids collisions/overwrites between users).

    Returns
    -------
    {
        "document_id": "a1b2c3...",
        "saved_path": "/.../uploads/a1b2c3....docx",
        "original_filename": "Employment_Agreement.docx",
    }
    """
    document_id = generate_id()
    extension = Path(file.filename).suffix.lower()
    saved_path = UPLOADS_DIR / f"{document_id}{extension}"

    try:
        with open(saved_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    finally:
        file.file.close()

    return {
        "document_id": document_id,
        "saved_path": str(saved_path),
        "original_filename": file.filename,
    }


def find_uploaded_file(document_id: str) -> Optional[Path]:
    """
    Looks up a previously uploaded file by document_id.
    Returns the Path if found, else None.
    """
    matches = list(UPLOADS_DIR.glob(f"{document_id}.*"))
    return matches[0] if matches else None


# --------------------------------------------------------
# Saving / loading generated reports
# --------------------------------------------------------

def report_file_path(report_id: str) -> Path:
    """Path where a report with this id would be stored, whether or not it exists yet."""
    return REPORTS_DIR / f"{report_id}.json"


def save_report(report_id: str, report: dict) -> Path:
    """Saves a report dict as JSON under REPORTS_DIR. Returns the saved path."""
    path = report_file_path(report_id)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)
    return path


def load_report(report_id: str) -> Optional[dict]:
    """Loads a previously saved report by id. Returns None if it doesn't exist."""
    path = report_file_path(report_id)
    if not path.exists():
        return None
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)
"""
config.py

Single place for paths and app-level settings. Nothing else in the
backend should hardcode a path — import it from here instead.
"""

from pathlib import Path

# --------------------------------------------------------
# Paths
# --------------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent          # backend/
PROJECT_ROOT = BASE_DIR.parent                        # Legal Docx/

UPLOADS_DIR = PROJECT_ROOT / "uploads"
REPORTS_DIR = PROJECT_ROOT / "generated_reports"

UPLOADS_DIR.mkdir(exist_ok=True)
REPORTS_DIR.mkdir(exist_ok=True)

# --------------------------------------------------------
# Upload rules
# --------------------------------------------------------

ALLOWED_EXTENSIONS = (".docx",)

# --------------------------------------------------------
# App metadata
# --------------------------------------------------------

APP_TITLE = "Legal Docx API"
APP_DESCRIPTION = (
    "Upload a .docx legal document and get classification, summary, "
    "and clause analysis back as JSON."
)
APP_VERSION = "0.2.0"

# Tighten this before deploying to production.
CORS_ALLOW_ORIGINS = ["*"]
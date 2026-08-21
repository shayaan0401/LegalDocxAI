"""Generation of downloadable, fill-in legal agreement templates."""

from __future__ import annotations

import json
import re
from io import BytesIO
from datetime import date
from pathlib import Path
from uuid import uuid4
from zipfile import is_zipfile

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt

try:
    from config import PROJECT_ROOT
except ImportError:
    from .config import PROJECT_ROOT

try:
    from ai_client import call_groq_json
except ImportError:
    from .ai_client import call_groq_json

AGREEMENTS_DIR = PROJECT_ROOT / "generated_agreements"
AGREEMENTS_DIR.mkdir(exist_ok=True)
CUSTOM_TEMPLATES_DIR = PROJECT_ROOT / "templates" / "custom"
CUSTOM_TEMPLATES_DIR.mkdir(parents=True, exist_ok=True)
CUSTOM_TEMPLATE_FILES_DIR = PROJECT_ROOT / "test_documents"
CUSTOM_TEMPLATE_FILES_DIR.mkdir(parents=True, exist_ok=True)
CUSTOM_TEMPLATES_METADATA_FILE = CUSTOM_TEMPLATES_DIR / "metadata.json"
TEMPLATE_CATALOG_FILE = CUSTOM_TEMPLATES_DIR / "catalog.json"
MAX_TEMPLATE_UPLOAD_BYTES = 25 * 1024 * 1024

TEMPLATES = [
    {"id": "rental", "name": "Rental Agreement", "category": "Property", "description": "Residential lease with rent, deposit, maintenance, and termination terms.", "clauses": 18, "pages": "6-8"},
    {"id": "nda", "name": "Non-Disclosure Agreement", "category": "Corporate", "description": "Protect confidential business information, trade secrets, and proprietary data.", "clauses": 12, "pages": "3-5"},
    {"id": "employment", "name": "Employment Contract", "category": "Employment", "description": "Employment terms covering duties, compensation, IP, and termination.", "clauses": 22, "pages": "8-12"},
    {"id": "service", "name": "Service Agreement", "category": "Commercial", "description": "Services, deliverables, fees, milestones, and ownership terms.", "clauses": 20, "pages": "7-10"},
    {"id": "partnership", "name": "Partnership Deed", "category": "Corporate", "description": "Capital, profit sharing, partner duties, and dissolution provisions.", "clauses": 25, "pages": "10-14"},
    {"id": "loan", "name": "Loan Agreement", "category": "Finance", "description": "Loan amount, repayment, interest, and security provisions.", "clauses": 16, "pages": "5-7"},
]


def _load_custom_templates() -> list[dict]:
    """Load persisted custom-template metadata without failing template listing."""
    if not CUSTOM_TEMPLATES_METADATA_FILE.is_file():
        return []
    try:
        data = json.loads(CUSTOM_TEMPLATES_METADATA_FILE.read_text(encoding="utf-8"))
        return [item for item in data if isinstance(item, dict) and item.get("id") and item.get("filename")]
    except (OSError, json.JSONDecodeError):
        return []


def _save_custom_templates(templates: list[dict]) -> None:
    """Persist custom-template metadata atomically."""
    temporary = CUSTOM_TEMPLATES_METADATA_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(templates, indent=2, ensure_ascii=False), encoding="utf-8")
    temporary.replace(CUSTOM_TEMPLATES_METADATA_FILE)


def _load_catalog() -> dict:
    """Load persistent built-in visibility and metadata overrides."""
    default = {"hidden_template_ids": [], "overrides": {}}
    if not TEMPLATE_CATALOG_FILE.is_file():
        return default
    try:
        stored = json.loads(TEMPLATE_CATALOG_FILE.read_text(encoding="utf-8"))
        return {
            "hidden_template_ids": list(stored.get("hidden_template_ids", [])),
            "overrides": dict(stored.get("overrides", {})),
        }
    except (OSError, json.JSONDecodeError, AttributeError):
        return default


def _save_catalog(catalog: dict) -> None:
    """Persist template visibility and display-metadata changes atomically."""
    temporary = TEMPLATE_CATALOG_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")
    temporary.replace(TEMPLATE_CATALOG_FILE)


def list_templates() -> list[dict]:
    """Return built-in templates plus all custom templates stored on disk."""
    catalog = _load_catalog()
    hidden = set(catalog["hidden_template_ids"])
    overrides = catalog["overrides"]
    templates = [*TEMPLATES, *_load_custom_templates()]
    return [
        {**template, **overrides.get(str(template["id"]), {})}
        for template in templates
        if template["id"] not in hidden
    ]


def create_custom_template(
    name: str,
    category: str,
    description: str,
    clauses: int,
    pages: str,
    original_filename: str,
    content: bytes,
) -> dict:
    """Validate and persist one uploaded DOCX template and its metadata."""
    clean_name = name.strip()
    clean_category = category.strip()
    clean_description = description.strip()
    clean_pages = pages.strip().lower().replace("pages", "").strip()
    if not clean_name or not clean_category or not clean_description:
        raise ValueError("Template name, category, and description are required.")
    if not re.fullmatch(r"[\w .,&()'/-]{2,120}", clean_name):
        raise ValueError("Template name contains unsupported characters.")
    if clauses < 0:
        raise ValueError("Number of clauses cannot be negative.")
    if not clean_pages:
        raise ValueError("Page range is required.")
    if Path(original_filename).suffix.lower() != ".docx":
        raise ValueError("Only DOCX template files are accepted.")
    if not content:
        raise ValueError("Select a DOCX template file to upload.")
    if len(content) > MAX_TEMPLATE_UPLOAD_BYTES:
        raise ValueError("Template DOCX must be 25 MB or smaller.")
    if not is_zipfile(BytesIO(content)):
        raise ValueError("The uploaded file is not a valid DOCX document.")

    existing = list_templates()
    if any(str(template.get("name", "")).casefold() == clean_name.casefold() for template in existing):
        raise ValueError("A template with this name already exists.")

    template_id = f"custom-{uuid4().hex}"
    filename = f"{template_id}.docx"
    destination = CUSTOM_TEMPLATE_FILES_DIR / filename
    destination.write_bytes(content)
    metadata = {
        "id": template_id,
        "name": clean_name,
        "category": clean_category,
        "description": clean_description,
        "clauses": clauses,
        "pages": clean_pages,
        "filename": filename,
        "type": "custom",
    }
    try:
        custom_templates = _load_custom_templates()
        custom_templates.append(metadata)
        _save_custom_templates(custom_templates)
    except Exception:
        destination.unlink(missing_ok=True)
        raise
    return metadata


def get_template(template_id: str) -> dict:
    """Return template metadata or raise a clear validation error."""
    for template in list_templates():
        if template["id"] == template_id:
            return template
    raise ValueError("Unknown agreement template.")


def update_template_metadata(template_id: str, updates: dict) -> dict:
    """Persist safe display-metadata changes for a built-in or custom template."""
    template = get_template(template_id)
    allowed = {"name", "category", "description", "clauses", "pages"}
    clean = {key: value for key, value in updates.items() if key in allowed and value is not None}
    if not clean:
        raise ValueError("Provide at least one template field to update.")
    if "name" in clean:
        clean["name"] = str(clean["name"]).strip()
        if not clean["name"]:
            raise ValueError("Template name cannot be empty.")
        if any(item["id"] != template_id and item["name"].casefold() == clean["name"].casefold() for item in list_templates()):
            raise ValueError("A template with this name already exists.")
    for key in ("category", "description", "pages"):
        if key in clean:
            clean[key] = str(clean[key]).strip()
            if not clean[key]:
                raise ValueError(f"Template {key.replace('_', ' ')} cannot be empty.")
    if "clauses" in clean:
        try:
            clean["clauses"] = int(clean["clauses"])
        except (TypeError, ValueError) as exc:
            raise ValueError("Number of clauses must be a whole number.") from exc
        if clean["clauses"] < 0 or clean["clauses"] > 500:
            raise ValueError("Number of clauses must be between 0 and 500.")

    if template.get("type") == "custom":
        custom_templates = _load_custom_templates()
        for item in custom_templates:
            if item["id"] == template_id:
                item.update(clean)
                _save_custom_templates(custom_templates)
                return item
    catalog = _load_catalog()
    catalog["overrides"][template_id] = {**catalog["overrides"].get(template_id, {}), **clean}
    _save_catalog(catalog)
    return {**template, **clean}


def delete_template(template_id: str) -> None:
    """Remove a custom template or persistently hide a built-in template."""
    template = get_template(template_id)
    if template.get("type") == "custom":
        custom_templates = [item for item in _load_custom_templates() if item["id"] != template_id]
        filename = str(template["filename"])
        for source in (CUSTOM_TEMPLATE_FILES_DIR / filename, CUSTOM_TEMPLATES_DIR / filename):
            if source.is_file() and source.parent in {CUSTOM_TEMPLATE_FILES_DIR, CUSTOM_TEMPLATES_DIR}:
                source.unlink()
        _save_custom_templates(custom_templates)
        return
    catalog = _load_catalog()
    if template_id not in catalog["hidden_template_ids"]:
        catalog["hidden_template_ids"].append(template_id)
    catalog["overrides"].pop(template_id, None)
    _save_catalog(catalog)


def _value(details: dict, key: str, default: str = "Not specified") -> str:
    return str(details.get(key, "")).strip() or default


def _paragraph(document: Document, text: str, bold_prefix: str | None = None) -> None:
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(8)
    if bold_prefix and text.startswith(bold_prefix):
        paragraph.add_run(bold_prefix).bold = True
        paragraph.add_run(text[len(bold_prefix):])
    else:
        paragraph.add_run(text)


def _rental_terms(details: dict) -> list[tuple[str, str]]:
    landlord = _value(details, "party_one", "Landlord")
    tenant = _value(details, "party_two", "Tenant")
    property_address = _value(details, "subject", "the premises")
    rent = _value(details, "amount", "the agreed monthly rent")
    deposit = _value(details, "deposit", "the agreed security deposit")
    duration = _value(details, "duration", "the agreed lease term")
    return [
        ("1. Premises", f"The Landlord leases to the Tenant the property located at {property_address} for residential use only."),
        ("2. Term", f"The lease begins on {_value(details, 'start_date')} and continues for {duration}, unless ended earlier under this Agreement."),
        ("3. Rent", f"The Tenant shall pay monthly rent of INR {rent} on or before the agreed due date."),
        ("4. Security Deposit", f"The Tenant shall provide a refundable security deposit of INR {deposit}, subject to lawful deductions for unpaid amounts or damage beyond normal wear and tear."),
        ("5. Maintenance", "The Tenant shall keep the premises reasonably clean and promptly notify the Landlord of repairs needed. The Landlord remains responsible for structural repairs except where damage is caused by the Tenant."),
        ("6. Termination", f"Either party may terminate this Agreement by providing {_value(details, 'notice_period', '30 days')} written notice, subject to applicable law."),
    ]


def _standard_terms(template: dict, details: dict) -> list[tuple[str, str]]:
    first = _value(details, "party_one", "First Party")
    second = _value(details, "party_two", "Second Party")
    subject = _value(details, "subject", template["name"].lower())
    amount = _value(details, "amount", "the agreed consideration")
    return [
        ("1. Purpose", f"This Agreement records the terms on which {first} and {second} will proceed with {subject}."),
        ("2. Obligations", f"Each party shall perform its responsibilities in good faith and provide information reasonably required to carry out this Agreement."),
        ("3. Consideration", f"The commercial consideration under this Agreement is INR {amount}, subject to the payment terms agreed by the parties."),
        ("4. Confidentiality", "Each party shall protect non-public information received from the other party and use it only for the purpose of this Agreement."),
        ("5. Term and Termination", f"This Agreement starts on {_value(details, 'start_date')} and may be terminated by either party with {_value(details, 'notice_period', '30 days')} written notice, unless a material breach requires earlier action."),
        ("6. Governing Law", f"This Agreement shall be governed by the laws of {_value(details, 'governing_state', 'India')}. Disputes shall be resolved by courts having competent jurisdiction."),
    ]


def _create_docx(title_text: str, content: str, filename: str) -> Path:
    """Create an editable DOCX from reviewed agreement text."""
    document = Document()
    section = document.sections[0]
    section.top_margin = section.bottom_margin = Inches(0.9)
    section.left_margin = section.right_margin = Inches(1)
    normal = document.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(10.5)
    normal.paragraph_format.line_spacing = 1.15

    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.paragraph_format.space_after = Pt(18)
    run = title.add_run(title_text.upper())
    run.bold = True
    run.font.name = "Arial"
    run.font.size = Pt(16)

    path = AGREEMENTS_DIR / filename
    for paragraph_text in content.split("\n"):
        text = paragraph_text.strip()
        if not text:
            document.add_paragraph()
        elif text.upper() == text and len(text) < 80:
            paragraph = document.add_paragraph()
            paragraph.add_run(text).bold = True
            paragraph.paragraph_format.space_before = Pt(9)
        else:
            _paragraph(document, text)
    document.save(path)
    return path


def _fallback_content(template: dict, details: dict) -> str:
    """Create a reliable draft when Groq is unavailable."""
    first, second = _value(details, "party_one", "First Party"), _value(details, "party_two", "Second Party")
    intro = f"This {template['name']} (the \"Agreement\") is made on {_value(details, 'start_date', str(date.today()))} between {first} (the \"First Party\") and {second} (the \"Second Party\")."
    clauses = _rental_terms(details) if template["id"] == "rental" else _standard_terms(template, details)
    parts = [intro, "RECITALS", f"The parties wish to set out the terms governing {_value(details, 'subject', template['name'].lower())}.", "NOW, THEREFORE, the parties agree as follows:"]
    for heading, text in clauses:
        parts.extend([heading, text])
    parts.extend(["IN WITNESS WHEREOF, the parties have executed this Agreement on the date stated above.", f"First Party: {first}\nSignature: __________________________\n\nSecond Party: {second}\nSignature: __________________________"])
    return "\n\n".join(parts)


def _generate_with_groq(template: dict, details: dict) -> str:
    """Ask Groq for a complete draft grounded in the selected template and form data."""
    prompt = (
        "Draft a complete, internally consistent legal agreement in plain text. "
        "Use clear numbered clauses, include signature blocks, and do not invent party facts. "
        "This is a drafting aid, not legal advice. Return JSON with one key: agreement_text.\n\n"
        f"Template: {template['name']}\nTemplate purpose: {template['description']}\n"
        f"Form details: {details}"
    )
    result = call_groq_json("You are a careful legal drafting assistant for Indian legal documents.", prompt, temperature=0.2)
    content = str(result.get("agreement_text", "")).strip()
    if len(content) < 250:
        raise RuntimeError("Groq did not return a complete agreement draft.")
    return content


def _replace_template_tokens(document: Document, details: dict) -> bool:
    """Replace ``{{field_name}}`` tokens in paragraphs and table cells."""
    replacements = {f"{{{{{key}}}}}": _value(details, key) for key in details}
    changed = False

    def replace_in_paragraph(paragraph: object) -> None:
        nonlocal changed
        runs = getattr(paragraph, "runs", [])
        for run in runs:
            text = run.text
            for token, value in replacements.items():
                if token in text:
                    run.text = run.text.replace(token, value)
                    changed = True

    for paragraph in document.paragraphs:
        replace_in_paragraph(paragraph)
    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                for paragraph in cell.paragraphs:
                    replace_in_paragraph(paragraph)
    return changed


def _custom_template_content(document: Document) -> str:
    """Create the existing preview text from a rendered custom DOCX."""
    return "\n".join(paragraph.text for paragraph in document.paragraphs if paragraph.text.strip())


def _generate_custom_agreement(template: dict, details: dict) -> dict:
    """Render a persisted DOCX template into a new downloadable DOCX copy."""
    filename = str(template.get("filename", ""))
    source = CUSTOM_TEMPLATE_FILES_DIR / filename
    # Preserve access to templates uploaded before the storage-location update.
    if not source.is_file():
        source = CUSTOM_TEMPLATES_DIR / filename
    if not source.is_file() or source.parent not in {CUSTOM_TEMPLATE_FILES_DIR, CUSTOM_TEMPLATES_DIR}:
        raise ValueError("The source file for this custom template is missing.")

    try:
        document = Document(source)
    except Exception as exc:
        raise ValueError("The custom template DOCX could not be opened.") from exc

    replaced = _replace_template_tokens(document, details)
    if not replaced:
        document.add_page_break()
        try:
            document.add_heading("Agreement Details", level=1)
        except KeyError:
            p = document.add_paragraph()
            p.add_run("Agreement Details").bold = True
        for key, value in details.items():
            clean_value = str(value).strip()
            if clean_value:
                document.add_paragraph(f"{key.replace('_', ' ').title()}: {clean_value}")

    agreement_id = uuid4().hex
    filename = f"{template['id']}-agreement-{agreement_id[:8]}.docx"
    path = AGREEMENTS_DIR / filename
    document.save(path)
    return {
        "agreement_id": agreement_id,
        "filename": filename,
        "path": path,
        "content": _custom_template_content(document),
        "template": template,
        "used_ai": False,
        "fallback_reason": "Rendered from the uploaded custom DOCX template.",
    }


def generate_agreement(template_id: str, details: dict) -> dict:
    """Generate with Groq where available, then export the reviewed text to DOCX."""
    template = get_template(template_id)
    if template.get("type") == "custom":
        return _generate_custom_agreement(template, details)
    try:
        content = _generate_with_groq(template, details)
        used_ai = True
        fallback_reason = None
    except Exception as exc:
        content = _fallback_content(template, details)
        used_ai = False
        fallback_reason = str(exc)
    agreement_id = uuid4().hex
    filename = f"{template_id}-agreement-{agreement_id[:8]}.docx"
    path = _create_docx(template["name"], content, filename)
    return {"agreement_id": agreement_id, "filename": filename, "path": path, "content": content, "template": template, "used_ai": used_ai, "fallback_reason": fallback_reason}


def save_edited_agreement(filename: str, content: str, title: str) -> Path:
    """Replace a generated agreement's DOCX with user-edited text."""
    if not filename.endswith(".docx") or Path(filename).name != filename:
        raise ValueError("Invalid agreement filename.")
    if not content.strip():
        raise ValueError("Agreement text cannot be empty.")
    return _create_docx(title, content, filename)

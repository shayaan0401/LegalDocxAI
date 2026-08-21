"""Business service for creating safe, edited DOCX copies.

This service owns supported plain-language editing operations. It delegates the
actual DOCX export to the existing template editor and never writes to the
source document path.
"""

from __future__ import annotations

import logging
import re
from pathlib import Path
from typing import TypedDict
from uuid import uuid4

try:
    from template_service import save_edited_agreement
except ImportError:  # Supports package-style imports.
    from ..template_service import save_edited_agreement


logger = logging.getLogger(__name__)


class EditedDocumentResult(TypedDict):
    """JSON-safe result returned after creating an edited DOCX copy."""

    updated_docx: dict[str, str]
    preview_text: str
    download_path: str
    applied_command: str


def _replace_rent_amount(content: str, amount: str) -> str:
    """Update the first rent, payment, or consideration line with an amount."""
    lines = content.splitlines()
    money_pattern = re.compile(r"(?:INR|Rs\.?|₹)?\s*[0-9][0-9,]*(?:\.\d{1,2})?", re.IGNORECASE)
    for index, line in enumerate(lines):
        if re.search(r"\b(rent|payment|consideration)\b", line, re.IGNORECASE) and money_pattern.search(line):
            lines[index] = money_pattern.sub(f"INR {amount}", line, count=1)
            return "\n".join(lines)
    return content.rstrip() + f"\n\nPayment Terms\nThe agreed payment amount is INR {amount}."


def _apply_instruction(content: str, instruction: str) -> str:
    """Apply one supported edit instruction without changing the source file."""
    command = instruction.strip()
    lowered = command.lower()
    if not command:
        raise ValueError("An edit instruction is required.")

    if "landlord" in lowered and "replace" in lowered:
        match = re.search(
            r"replace\s+(?:the\s+)?landlord(?:\s+name)?\s+(?:from\s+)?['\"]?(.+?)['\"]?\s+(?:with|to)\s+['\"]?(.+?)['\"]?\s*$",
            command,
            re.IGNORECASE,
        )
        if not match:
            raise ValueError("Specify both the current and replacement landlord names.")
        old_name, new_name = (value.strip(" '\"") for value in match.groups())
        if not old_name or not new_name or old_name.lower() == new_name.lower():
            raise ValueError("Provide two different landlord names.")
        if old_name.lower() not in content.lower():
            raise ValueError("The current landlord name was not found in the document.")
        return re.sub(re.escape(old_name), new_name, content, flags=re.IGNORECASE)

    if "rent" in lowered and any(word in lowered for word in ("update", "change", "replace", "modify")):
        amounts = re.findall(r"(?:INR|Rs\.?|₹)?\s*([0-9][0-9,]*(?:\.\d{1,2})?)", command, flags=re.IGNORECASE)
        if not amounts:
            raise ValueError("Specify the new rent amount, for example: 'Update rent amount to INR 25000'.")
        return _replace_rent_amount(content, amounts[-1].replace(",", ""))

    if "confidentiality" in lowered and any(word in lowered for word in ("add", "include", "insert")):
        if "confidential" in content.lower():
            raise ValueError("A confidentiality clause already appears in the document.")
        clause = (
            "CONFIDENTIALITY\n"
            "Each party shall keep confidential all non-public information received in connection "
            "with this Agreement and shall use it only to perform this Agreement, except where "
            "disclosure is required by law."
        )
        return content.rstrip() + "\n\n" + clause

    if "arbitration" in lowered and any(word in lowered for word in ("remove", "delete")):
        lines = content.splitlines()
        retained = [line for line in lines if "arbitration" not in line.lower()]
        if len(retained) == len(lines):
            raise ValueError("No arbitration clause was found in the document.")
        return "\n".join(retained).strip()

    if "payment" in lowered and any(word in lowered for word in ("modify", "update", "change", "replace")):
        match = re.search(r"(?:to|with)\s+(.+?)\s*$", command, re.IGNORECASE)
        if not match:
            raise ValueError("Specify the new payment terms after 'to' or 'with'.")
        replacement = match.group(1).strip(" .")
        lines = content.splitlines()
        for index, line in enumerate(lines):
            if re.search(r"\b(payment|consideration)\b", line, re.IGNORECASE):
                lines[index] = f"Payment Terms: {replacement}."
                return "\n".join(lines)
        return content.rstrip() + f"\n\nPayment Terms\n{replacement}."

    raise ValueError(
        "Supported edits: replace landlord name, update rent amount, add confidentiality clause, "
        "remove arbitration clause, or modify payment terms."
    )


def create_edited_docx_copy(
    source_filename: str,
    content: str,
    title: str,
    instruction: str | None = None,
) -> EditedDocumentResult:
    """Apply an instruction and export a uniquely named DOCX copy.

    The original file is only used for naming; it is never opened for writing.
    """
    if not content.strip():
        raise ValueError("Document text cannot be empty.")

    updated_content = _apply_instruction(content, instruction) if instruction else content
    source_stem = Path(source_filename).stem or "legal-document"
    copy_filename = f"{source_stem}-edited-{uuid4().hex[:8]}.docx"
    path = save_edited_agreement(copy_filename, updated_content, title)
    logger.info("Created edited DOCX copy '%s' from '%s'.", copy_filename, source_filename)
    return {
        "updated_docx": {"filename": copy_filename, "path": str(path)},
        "preview_text": updated_content[:6000],
        "download_path": f"/templates/download/{copy_filename}",
        "applied_command": instruction or "Exported an editable copy.",
    }

"""
utils/docx_reader.py

Pure extraction module — NO AI logic here.
Reads a .docx file and returns structured "Document Intelligence Data":
document name, full text, paragraphs, headings, tables, and word count.

This raw structured output is what services/ (document_classifier,
summary_generator, clause_extractor) will consume later.
"""

import os
from docx import Document


def _is_heading(paragraph) -> bool:
    """A paragraph counts as a heading if its style name starts with 'Heading'
    (covers 'Heading 1', 'Heading 2', ... and 'Title')."""
    style_name = paragraph.style.name if paragraph.style else ""
    return style_name.startswith("Heading") or style_name == "Title"


def _extract_paragraphs(document):
    """Returns a list of non-empty paragraph texts, in order, with basic metadata."""
    paragraphs = []
    for para in document.paragraphs:
        text = para.text.strip()
        if not text:
            continue
        paragraphs.append({
            "text": text,
            "style": para.style.name if para.style else "Normal",
            "is_heading": _is_heading(para),
        })
    return paragraphs


def _extract_headings(document):
    """Returns only the heading paragraphs, with their heading level."""
    headings = []
    for para in document.paragraphs:
        text = para.text.strip()
        if not text or not _is_heading(para):
            continue

        style_name = para.style.name if para.style else ""
        level = None
        if style_name.startswith("Heading"):
            # "Heading 1" -> 1, "Heading 2" -> 2, etc.
            parts = style_name.split(" ")
            if len(parts) > 1 and parts[1].isdigit():
                level = int(parts[1])
        elif style_name == "Title":
            level = 0

        headings.append({
            "text": text,
            "level": level,
            "style": style_name,
        })
    return headings


def _extract_tables(document):
    """Returns each table as a list of rows, each row a list of cell strings."""
    tables = []
    for table_index, table in enumerate(document.tables):
        rows = []
        for row in table.rows:
            cells = [cell.text.strip() for cell in row.cells]
            rows.append(cells)
        tables.append({
            "table_index": table_index,
            "num_rows": len(rows),
            "num_columns": len(rows[0]) if rows else 0,
            "rows": rows,
        })
    return tables


def _extract_full_text(document) -> str:
    """Joins all paragraph text (including empty lines) to preserve document flow."""
    return "\n".join(para.text for para in document.paragraphs)


def read_docx(file_path: str) -> dict:
    """
    Main entry point.

    Args:
        file_path: path to a .docx file on disk.

    Returns:
        dict — "Document Intelligence Data":
            {
                "document_name": str,
                "word_count": int,
                "paragraphs": [ {text, style, is_heading}, ... ],
                "headings": [ {text, level, style}, ... ],
                "tables": [ {table_index, num_rows, num_columns, rows}, ... ],
                "text": str   # full raw text
            }

    Raises:
        FileNotFoundError: if file_path doesn't exist.
        ValueError: if the file isn't a valid .docx.
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")

    if not file_path.lower().endswith(".docx"):
        raise ValueError(f"Not a .docx file: {file_path}")

    try:
        document = Document(file_path)
    except Exception as e:
        raise ValueError(f"Could not open '{file_path}' as a valid .docx: {e}")

    document_name = os.path.basename(file_path)
    full_text = _extract_full_text(document)
    paragraphs = _extract_paragraphs(document)
    headings = _extract_headings(document)
    tables = _extract_tables(document)
    word_count = len(full_text.split())

    return {
        "document_name": document_name,
        "word_count": word_count,
        "paragraphs": paragraphs,
        "headings": headings,
        "tables": tables,
        "text": full_text,
    }


if __name__ == "__main__":
    # Quick manual test:
    # python docx_reader.py path/to/file.docx
    import sys
    import json

    if len(sys.argv) < 2:
        print("Usage: python docx_reader.py <path_to_docx>")
        sys.exit(1)

    result = read_docx(sys.argv[1])
    print(json.dumps(result, indent=2, ensure_ascii=False))
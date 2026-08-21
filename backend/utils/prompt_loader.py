"""
prompt_loader.py

Loads prompt templates stored inside:

    backend/prompts/

This keeps all LLM prompts separate from Python code and makes
them easy to update without touching the services themselves.

Example
-------
    prompt = load_prompt("document_classifier.txt")
"""

from pathlib import Path


# Path to:
# backend/prompts/
PROMPTS_DIR = Path(__file__).resolve().parent.parent / "prompts"


def load_prompt(filename: str) -> str:
    """
    Loads and returns the contents of a prompt file.

    Parameters
    ----------
    filename : str
        Name of the prompt file.

    Returns
    -------
    str
        The complete prompt text.

    Raises
    ------
    FileNotFoundError
        If the requested prompt file does not exist.
    """

    path = PROMPTS_DIR / filename

    if not path.exists():
        raise FileNotFoundError(
            f"Prompt file not found:\n{path}"
        )

    with open(path, "r", encoding="utf-8") as file:
        return file.read()


# --------------------------------------------------------
# Manual Testing
# --------------------------------------------------------

if __name__ == "__main__":

    try:
        print(load_prompt("document_classifier.txt"))

    except Exception as e:
        print(e)
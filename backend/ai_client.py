"""
ai_client.py

Shared Groq API client used by all AI services.

Responsible for:
- Loading GROQ_API_KEY
- Creating the Groq client
- Calling the Groq API
- Returning JSON responses

Every AI service should use this file instead of directly
talking to the Groq API.
"""

import os
import json
import logging
from typing import Any

from groq import Groq
from dotenv import load_dotenv

load_dotenv()

# Central model configuration.
GROQ_MODEL = "llama-3.3-70b-versatile"
logger = logging.getLogger(__name__)


def get_client() -> Groq:
    """
    Returns an initialized Groq client.
    """

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise RuntimeError(
            "GROQ_API_KEY not found in .env file."
        )

    return Groq(api_key=api_key)


def call_groq_json(
    system_prompt: str,
    user_prompt: str,
    temperature: float = 0.2,
) -> dict[str, Any]:

    system_prompt += """

IMPORTANT:
Return ONLY valid JSON.
Do not return markdown.
"""

    user_prompt += """

Return ONLY a valid JSON object.
"""

    client = get_client()

    try:

        response = client.chat.completions.create(

            model=GROQ_MODEL,

            temperature=temperature,

            response_format={
                "type": "json_object"
            },

            messages=[

                {
                    "role": "system",
                    "content": system_prompt
                },

                {
                    "role": "user",
                    "content": user_prompt
                },

            ],
        )

    except Exception as e:
        logger.warning("Groq JSON request failed: %s", e)

        raise RuntimeError(
            f"Groq API call failed:\n{e}"
        )

    raw_response = response.choices[0].message.content

    try:

        return json.loads(raw_response)

    except json.JSONDecodeError as e:

        raise RuntimeError(

            f"Groq returned invalid JSON.\n\n"
            f"Error:\n{e}\n\n"
            f"Raw Response:\n{raw_response}"

        )


# --------------------------------------------------------
# Manual Testing
# --------------------------------------------------------

if __name__ == "__main__":

    print("Groq AI Client Loaded Successfully.")

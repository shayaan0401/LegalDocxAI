"""
main.py

FastAPI entrypoint for Legal Docx.

This file's ONLY job is to create the app, configure it, and wire up
the routers. All actual HTTP logic lives in routes/, and all document
analysis logic lives in document_pipeline.py + services/.

Run locally:
    uvicorn main:app --reload

Then open http://127.0.0.1:8000/docs for the interactive API docs.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import APP_DESCRIPTION, APP_TITLE, APP_VERSION, CORS_ALLOW_ORIGINS
from routes import chat, document_edit, documents, health, legal_agent, reports, templates

app = FastAPI(
    title=APP_TITLE,
    description=APP_DESCRIPTION,
    version=APP_VERSION,
)

# Allow the frontend (running on a different port/origin during dev) to
# call this API. Tighten allow_origins before deploying to production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ALLOW_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(documents.router)
app.include_router(document_edit.router)
app.include_router(reports.router)
app.include_router(chat.router)
app.include_router(templates.router)
app.include_router(legal_agent.router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

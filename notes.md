Document_Classifer = python backend/services/document_classifier.py test_documents/NDA.docx

Summary_Generator =  python backend/services/summary_generator.py test_documents/NDA.docx

Clause_Extractor = python backend/services/clause_extractor.py test_documents/NDA.docx



command for running program:
Command for activating the vitual enviorement: py -m venv .venv 
.\.venv\Scripts\Activate.ps1

Command for backend py -m uvicorn main:app --reload

Command for frontend: npm run dev


for frontend theme page refer  getlayers website 

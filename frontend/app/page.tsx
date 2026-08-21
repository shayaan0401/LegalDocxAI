"use client";

import { ChangeEvent, FormEvent, ReactNode, useEffect, useState } from "react";
import "./template-cards.css";

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";
const DEFAULT_PROMPTS = ["What is the notice period?", "Summarize payment terms.", "What clauses are missing?", "What risks exist?"];

type Template = { id: string; name: string; category: string; description: string; clauses: number; pages: string; type?: "custom" };
type Analysis = { document_id?: string; document_name: string; word_count: number; classification?: { document_type?: string }; summary?: { summary?: string }; clauses?: { found_clauses?: string[]; missing_clauses?: string[] } };
type Message = { role: "user" | "assistant"; content: string; sources?: { page?: number; chunk: number }[] };
type Activity = { label: string; detail: string; at: string };
type AgentResponse = { success: boolean; error?: string | null; conversation_id?: string | null; result?: { answer?: string; sources?: { page?: number; chunk: number }[] } };

function loadConversation(documentId: string): Message[] {
  try {
    const saved = JSON.parse(localStorage.getItem(`lexai-chat-${documentId}`) ?? "[]");
    return Array.isArray(saved) ? saved.filter((item): item is Message => item?.role && typeof item.content === "string") : [];
  } catch {
    return [];
  }
}

function loadActivities(): Activity[] {
  try {
    const saved = JSON.parse(localStorage.getItem("lexai-activities") ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const [view, setView] = useState<"templates" | "analysis" | "history">("templates");
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selected, setSelected] = useState<Template | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [chatId, setChatId] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [generated, setGenerated] = useState<{ content: string; download_url: string; filename: string; template: Template; used_ai: boolean } | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    fetch(`${API}/templates`).then((response) => response.json()).then(setTemplates).catch(() => setError("Start the FastAPI backend on port 8000."));
    const timer = window.setTimeout(() => setActivities(loadActivities()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!chatId || !messages.length) return;
    localStorage.setItem(`lexai-chat-${chatId}`, JSON.stringify(messages));
  }, [chatId, messages]);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminFeedback, setAdminFeedback] = useState("");
  const [adminSaving, setAdminSaving] = useState(false);
  const [templateMenu, setTemplateMenu] = useState<string | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [templateActionFeedback, setTemplateActionFeedback] = useState("");
  const [templateActionSaving, setTemplateActionSaving] = useState(false);
  const [manualEditor, setManualEditor] = useState<{ documentId: string; title: string; content: string } | null>(null);
  const [openingEditor, setOpeningEditor] = useState(false);

  async function refreshTemplates() {
    const response = await fetch(`${API}/templates`);
    if (!response.ok) throw new Error("Could not refresh the template list.");
    setTemplates(await response.json());
  }

  async function handleDeleteTemplate(template: Template) {
    setTemplateMenu(null);
    if (!window.confirm(`Delete ${template.name}? This cannot be undone.`)) return;
    setError("");
    try {
      const response = await fetch(`${API}/templates/${template.id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.detail ?? "Could not delete the template.");
      if (selected?.id === template.id) setSelected(null);
      await refreshTemplates();
      record("Deleted template", template.name);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the template.");
    }
  }

  async function handleEditTemplate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingTemplate) return;
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries()) as Record<string, string | number>;
    payload.clauses = Number(payload.clauses);
    setTemplateActionSaving(true);
    setTemplateActionFeedback("Saving template changes...");
    try {
      const response = await fetch(`${API}/templates/${editingTemplate.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.detail ?? "Could not update the template.");
      await refreshTemplates();
      setTemplateActionFeedback("Template updated successfully.");
      record("Edited template", String(payload.name));
      window.setTimeout(() => {
        setEditingTemplate(null);
        setTemplateActionFeedback("");
      }, 600);
    } catch (caught) {
      setTemplateActionFeedback(caught instanceof Error ? caught.message : "Could not update the template.");
    } finally {
      setTemplateActionSaving(false);
    }
  }

  async function openManualEditor(documentId: string) {
    setOpeningEditor(true);
    setError("");
    try {
      const response = await fetch(`${API}/documents/${documentId}/content`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail ?? "Could not open the document editor.");
      setManualEditor({ documentId, title: data.title || "Legal Document", content: data.content || "" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not open the document editor.");
    } finally {
      setOpeningEditor(false);
    }
  }

  async function saveManualEditor(content: string, title: string) {
    if (!manualEditor) return;
    const response = await fetch(`${API}/documents/save-edits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ document_id: manualEditor.documentId, content, title }),
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.detail ?? data.error ?? "Could not save the edited DOCX.");
    const path = data.result?.download_path;
    if (!path) throw new Error("The edited DOCX download link was not returned.");
    const link = document.createElement("a");
    link.href = `${API}${path}`;
    link.download = data.result?.updated_docx?.filename ?? "edited-document.docx";
    document.body.appendChild(link);
    link.click();
    link.remove();
    record("Saved edited DOCX", title);
  }

  async function handleSaveTemplate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("file") as File;
    if (!file || file.size === 0) {
      setAdminFeedback("Choose a DOCX template file.");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".docx")) {
      setAdminFeedback("Only DOCX template files are accepted.");
      return;
    }
    setAdminSaving(true);
    setAdminFeedback("Uploading template...");
    try {
      const response = await fetch(`${API}/templates`, { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.detail ?? "Could not save the template.");
      const templatesResponse = await fetch(`${API}/templates`);
      if (!templatesResponse.ok) throw new Error("Template was saved, but the updated list could not be loaded.");
      setTemplates(await templatesResponse.json());
      setAdminFeedback("Template saved successfully.");
      window.setTimeout(() => {
        setShowAdminModal(false);
        setAdminFeedback("");
      }, 650);
    } catch (caught) {
      setAdminFeedback(caught instanceof Error ? caught.message : "Could not save the template.");
    } finally {
      setAdminSaving(false);
    }
  }

  function record(label: string, detail: string) {
    setActivities((current) => {
      const next = [{ label, detail, at: new Date().toLocaleString() }, ...current].slice(0, 50);
      localStorage.setItem("lexai-activities", JSON.stringify(next));
      return next;
    });
  }

  function clearHistory() {
    if (!window.confirm("Clear all saved activity and chat history from this browser? This cannot be undone.")) return;

    const keysToRemove: string[] = [];
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key === "lexai-activities" || key?.startsWith("lexai-chat-")) keysToRemove.push(key);
    }

    keysToRemove.forEach((key) => localStorage.removeItem(key));
    setActivities([]);
    setMessages([]);
  }

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch(`${API}/upload-document`, { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail ?? "Upload failed.");

      const documentId = String(data.document_id);
      const storedHistory = loadConversation(documentId);
      setAnalysis(data);
      setChatId(documentId);
      setMessages(storedHistory.length ? storedHistory : [{ role: "assistant", content: `I have analyzed ${data.document_name}. Ask me anything about its clauses, risks, or terms.` }]);
      record("Uploaded & analysed document", data.document_name);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  async function ask(text: string) {
    const message = text.trim();
    if (!message || chatLoading) return;
    if (!chatId) {
      setError("Upload a DOCX document before using the Legal Assistant.");
      return;
    }

    setQuestion("");
    setError("");
    setChatLoading(true);
    setMessages((current) => [...current, { role: "user", content: message }]);
    try {
      const response = await fetch(`${API}/legal-agent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, document_id: chatId, conversation_id: chatId }),
      });
      const data: AgentResponse = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error ?? "The Legal Assistant could not complete that request.");

      const answer = data.result?.answer?.trim() || "I could not prepare an answer for that request.";
      setMessages((current) => [...current, { role: "assistant", content: answer, sources: data.result?.sources }]);
      record("Asked Legal Assistant", message);
    } catch (caught) {
      const messageText = caught instanceof Error ? caught.message : "Chat failed.";
      setError(messageText);
      setMessages((current) => [...current, { role: "assistant", content: "I could not complete that request right now. Please try again." }]);
    } finally {
      setChatLoading(false);
    }
  }

  async function createAgreement(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API}/templates/generate`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ template_id: selected.id, details }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail ?? "Generation failed.");
      setGenerated(data);
      record("Generated agreement", `${selected.name}${data.used_ai ? " with Groq" : " using fallback draft"}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Generation failed.");
    } finally {
      setBusy(false);
    }
  }

  const nav = (key: "templates" | "analysis" | "history", label: string, icon: string, count?: number) => (
    <button className={`side-link ${view === key ? "current" : ""}`} onClick={() => setView(key)}><span className="ti">{icon}</span>{label}{count !== undefined && <em>{count}</em>}</button>
  );

  return (
    <main className="lex-shell">
      <aside className="lex-side">
        <div className="lex-brand">
          <b>✦</b>
          <span>
            Lex<span>AI</span>
          </span>
        </div>
        <p>WORKSPACE</p>
        {nav("analysis", "Document Analysis", "▤")}
        {nav("templates", "Template Generator", "▦", templates.length || 6)}
        {nav("history", "Chat History", "□", activities.length)}
        <button className="profile">
          <span>N</span>
          <div>
            <b>My profile</b>
            <small>Personal workspace</small>
          </div>
        </button>
      </aside>
      <section className="lex-main">
        <header className="lex-head">
          <div>
            <h1>
              {view === "analysis"
                ? "Document Analysis"
                : view === "history"
                ? "Chat History"
                : generated
                ? "Generated agreement"
                : selected
                ? `Generate: ${selected.name}`
                : "Template Generator"}
            </h1>
            <p>
              {view === "analysis"
                ? "Upload an agreement to analyse clauses and ask questions"
                : view === "history"
                ? "Your saved activity timeline"
                : "Select a template and generate a downloadable agreement"}
            </p>
          </div>
          {view === "templates" && !selected && !generated && (
            <button
              type="button"
              className="add-template-button"
              onClick={() => {
                setShowAdminModal(true);
                setAdminFeedback("");
              }}
            >
              + Add New Template
            </button>
          )}
        </header>
        {error && (
          <div className="lex-error" role="alert">
            {error}
          </div>
        )}
        {view === "analysis" ? (
          <AnalysisView
            analysis={analysis}
            busy={busy}
            upload={upload}
            messages={messages}
            question={question}
            setQuestion={setQuestion}
            ask={ask}
            chatLoading={chatLoading}
            onEdit={openManualEditor}
            openingEditor={openingEditor}
          />
        ) : view === "history" ? (
          <History activities={activities} open={() => setView("analysis")} clear={clearHistory} />
        ) : !selected ? (
          <div className="template-grid">
            {templates.map((template) => (
              <article
                className={`template-card template-${template.id}`}
                key={template.id}
                onClick={() => {
                  setSelected(template);
                  setGenerated(null);
                  setDetails({});
                }}
              >
                <div className="template-top">
                  <strong className={`template-category category-${template.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{template.category}</strong>
                  <button
                    type="button"
                    className="template-menu-button"
                    aria-label={`Manage ${template.name}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setTemplateMenu((current) => current === template.id ? null : template.id);
                    }}
                  >
                    ⋮
                  </button>
                  {templateMenu === template.id && (
                    <div className="template-menu" onClick={(event) => event.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => {
                          setTemplateMenu(null);
                          setTemplateActionFeedback("");
                          setEditingTemplate(template);
                        }}
                      >
                        Edit template
                      </button>
                      <button type="button" className="template-delete" onClick={() => void handleDeleteTemplate(template)}>
                        Delete template
                      </button>
                    </div>
                  )}
                </div>
                <h2>{template.name}</h2>
                <p>{template.description}</p>
                <footer>
                  {template.clauses} clauses <span>{template.pages} pages</span>
                  <b>›</b>
                </footer>
              </article>
            ))}
          </div>
        ) : generated ? (
          <Generated generated={generated} back={() => setGenerated(null)} />
        ) : (
          <Generator
            template={selected}
            details={details}
            setDetails={setDetails}
            create={createAgreement}
            busy={busy}
            back={() => setSelected(null)}
          />
        )}
      </section>
      {showAdminModal && (
        <div
          className="template-admin-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAdminModal(false);
          }}
        >
          <div
            className="template-admin-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-admin-title"
          >
            <div className="template-admin-title">
              <div>
                <h2 id="template-admin-title">Add New Template</h2>
                <p>Upload a DOCX template for the Template Generator.</p>
              </div>
              <button
                type="button"
                className="template-modal-close"
                aria-label="Close"
                onClick={() => setShowAdminModal(false)}
              >
                ×
              </button>
            </div>
            <form className="template-admin-form" onSubmit={handleSaveTemplate}>
              <label>
                Template Name *
                <input
                  name="name"
                  required
                  maxLength={120}
                  placeholder="Consultancy Agreement"
                />
              </label>
              <label>
                Category *
                <input name="category" required maxLength={80} placeholder="Corporate" />
              </label>
              <label>
                Description *
                <textarea
                  name="description"
                  required
                  maxLength={1000}
                  placeholder="Agreement covering consultancy services, fees, responsibilities and termination."
                ></textarea>
              </label>
              <div className="template-admin-row">
                <label>
                  Number of Clauses
                  <input
                    name="clauses"
                    type="number"
                    min="0"
                    max="500"
                    defaultValue="0"
                  />
                </label>
                <label>
                  Page Range *
                  <input name="pages" required maxLength={40} placeholder="5-8" />
                </label>
              </div>
              <label>
                Template DOCX *
                <input
                  name="file"
                  type="file"
                  accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  required
                />
              </label>
              <p className="template-admin-feedback" aria-live="polite">
                {adminFeedback}
              </p>
              <div className="template-admin-actions">
                <button
                  type="button"
                  className="outline template-modal-cancel"
                  onClick={() => setShowAdminModal(false)}
                >
                  Cancel
                </button>
                <button className="purple" type="submit" disabled={adminSaving}>
                  {adminSaving ? "Saving..." : "Save Template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {editingTemplate && (
        <div className="template-admin-modal" onClick={(event) => { if (event.target === event.currentTarget) setEditingTemplate(null); }}>
          <div className="template-admin-dialog" role="dialog" aria-modal="true" aria-labelledby="edit-template-title">
            <div className="template-admin-title">
              <div>
                <h2 id="edit-template-title">Edit Template</h2>
                <p>Update the template card details.</p>
              </div>
              <button type="button" className="template-modal-close" aria-label="Close" onClick={() => setEditingTemplate(null)}>×</button>
            </div>
            <form className="template-admin-form" onSubmit={handleEditTemplate}>
              <label>Template Name *<input name="name" required maxLength={120} defaultValue={editingTemplate.name} /></label>
              <label>Category *<input name="category" required maxLength={80} defaultValue={editingTemplate.category} /></label>
              <label>Description *<textarea name="description" required maxLength={1000} defaultValue={editingTemplate.description}></textarea></label>
              <div className="template-admin-row">
                <label>Number of Clauses<input name="clauses" type="number" min="0" max="500" defaultValue={editingTemplate.clauses} /></label>
                <label>Page Range *<input name="pages" required maxLength={40} defaultValue={editingTemplate.pages} /></label>
              </div>
              <p className="template-admin-feedback" aria-live="polite">{templateActionFeedback}</p>
              <div className="template-admin-actions">
                <button type="button" className="outline template-modal-cancel" onClick={() => setEditingTemplate(null)}>Cancel</button>
                <button className="purple" type="submit" disabled={templateActionSaving}>{templateActionSaving ? "Saving..." : "Save Changes"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {manualEditor && (
        <ManualDocumentEditor
          title={manualEditor.title}
          initialContent={manualEditor.content}
          onClose={() => setManualEditor(null)}
          onSave={saveManualEditor}
        />
      )}
    </main>
  );
}

function ManualDocumentEditor({ title, initialContent, onClose, onSave }: { title: string; initialContent: string; onClose: () => void; onSave: (content: string, title: string) => Promise<void> }) {
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    if (!content.trim()) { setError("Document text cannot be empty."); return; }
    setSaving(true);
    setError("");
    try {
      await onSave(content, title);
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the edited DOCX.");
    } finally {
      setSaving(false);
    }
  }

  return <div className="manual-editor-modal" role="dialog" aria-modal="true" aria-label="Document editor"><section className="manual-editor"><header><div><h2>Edit: {title}</h2><p>Make any changes you need. The original uploaded document will remain unchanged.</p></div><button type="button" className="outline" onClick={onClose}>Close</button></header><textarea value={content} onChange={(event) => setContent(event.target.value)} aria-label="Editable document text" autoFocus />{error && <p className="manual-editor-error">{error}</p>}<footer><span>Review your changes, then create a new DOCX copy.</span><button type="button" className="purple" onClick={() => void save()} disabled={saving}>{saving ? "Saving..." : "Save & Download DOCX"}</button></footer></section></div>;
}

function LegacyAnalysisView({ analysis, busy, upload, messages, question, setQuestion, ask, chatLoading }: { analysis: Analysis | null; busy: boolean; upload: (event: ChangeEvent<HTMLInputElement>) => void; messages: Message[]; question: string; setQuestion: (value: string) => void; ask: (text: string) => Promise<void>; chatLoading: boolean }) {
  const found = analysis?.clauses?.found_clauses ?? [];
  const missing = analysis?.clauses?.missing_clauses ?? [];
  const risks = missing.slice(0, 4);
  const followUps = suggestedQuestions(messages);
  function submit(event: FormEvent) { event.preventDefault(); void ask(question); }

  return <div className="review-layout"><aside className="review-sidebar"><label className="drop-zone"><input type="file" accept=".docx" onChange={upload} hidden /><span>^</span><b>{busy ? "Analyzing document..." : "Drop agreement here"}</b><small>DOCX only · Max 25 MB</small><i>Browse Files</i></label>{analysis && <><div className="uploaded-card"><b>[] {analysis.document_name}</b><span>{analysis.classification?.document_type}</span><small>{analysis.word_count} words · Analysis ready</small></div><p className="section-label">RISK BREAKDOWN</p><div className="risk-counts"><div><b>{risks.length}</b><span>High</span></div><div><b>{Math.min(found.length, 3)}</b><span>Medium</span></div><div><b>{Math.max(found.length - 3, 0)}</b><span>Low</span></div></div><p className="section-label">AGREEMENT DETAILS</p><div className="agreement-meta"><span>Document type <b>{analysis.classification?.document_type ?? "Legal document"}</b></span><span>Word count <b>{analysis.word_count}</b></span><span>Detected clauses <b>{found.length}</b></span></div><div className="side-actions"><button>Edit</button><button onClick={() => document.getElementById("executive-summary")?.scrollIntoView({ behavior: "smooth" })}>Summarise</button><button onClick={() => document.getElementById("all-clauses")?.scrollIntoView({ behavior: "smooth" })}>Extract</button></div></>}</aside><section className="review-content">{!analysis ? <div className="empty-state">Upload an agreement to see an executive summary, clause checklist, risks, and grounded Legal Assistant chat.</div> : <><div className="review-actions"><button>Edit</button><button onClick={() => document.getElementById("executive-summary")?.scrollIntoView({ behavior: "smooth" })}>Summarise</button><button className="purple" onClick={() => document.getElementById("all-clauses")?.scrollIntoView({ behavior: "smooth" })}>Clause Extractor</button></div><article className="executive" id="executive-summary"><h2>AI Executive Summary <em>{risks.length ? "HIGH RISK" : "REVIEWED"}</em></h2><p>{analysis.summary?.summary || "A summary could not be generated."}</p></article><h2 className="review-heading">High-Risk Clauses Requiring Attention</h2>{risks.length ? risks.map((risk) => <article className="risk-card" key={risk}><h3>Warning {risk} <em>REVIEW</em><small>Standard checklist</small></h3><p>This standard legal protection was not detected in the uploaded agreement. Review whether it is needed for the parties, commercial terms, and governing law.</p><strong>Warning: Missing or unclear {risk.toLowerCase()} may create avoidable contractual risk.</strong></article>) : <article className="safe-card">No standard checklist gaps were detected. Review the agreement context before relying on this result.</article>}<h2 className="review-heading" id="all-clauses">All Clauses</h2><div className="clause-grid">{found.map((clause) => <article className="clause-card" key={clause}><h3>[] {clause}<em className="low">PRESENT</em></h3><p>This clause was detected by the document analyzer. Ask the Legal Assistant for an explanation or source text.</p></article>)}{missing.map((clause) => <article className="clause-card missing-card" key={clause}><h3>Warning {clause}<em>NOT FOUND</em></h3><p>This clause was not detected by the standard legal checklist.</p></article>)}</div><section className="assistant-strip"><h2>Legal Assistant</h2><div className="messages" aria-live="polite">{messages.map((message, index) => <ChatMessage message={message} key={`${message.role}-${index}-${message.content}`} />)}{chatLoading && <TypingIndicator />}</div><div className="quick"><span className="follow-up-label">Suggested follow-ups</span>{followUps.map((prompt) => <button key={prompt} disabled={chatLoading} onClick={() => void ask(prompt)}>{prompt}</button>)}</div><form className="ask-form" onSubmit={submit}><input value={question} disabled={chatLoading} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about this agreement..." /><button disabled={chatLoading || !question.trim()}>{chatLoading ? <><span className="spinner" /> Thinking</> : "Send"}</button></form></section></>}</section></div>;
}

function AnalysisView({ analysis, busy, upload, messages, question, setQuestion, ask, chatLoading, onEdit, openingEditor }: { analysis: Analysis | null; busy: boolean; upload: (event: ChangeEvent<HTMLInputElement>) => void; messages: Message[]; question: string; setQuestion: (value: string) => void; ask: (text: string) => Promise<void>; chatLoading: boolean; onEdit: (documentId: string) => Promise<void>; openingEditor: boolean }) {
  const found = analysis?.clauses?.found_clauses ?? [];
  const missing = analysis?.clauses?.missing_clauses ?? [];
  const risks = missing.slice(0, 4);
  const followUps = suggestedQuestions(messages);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const submit = (event: FormEvent) => { event.preventDefault(); void ask(question); };
  useEffect(() => {
    const button = document.querySelector<HTMLButtonElement>(".analysis-toolbar button:first-child");
    const open = () => { if (analysis?.document_id && !openingEditor) void onEdit(analysis.document_id); };
    button?.addEventListener("click", open);
    return () => button?.removeEventListener("click", open);
  }, [analysis?.document_id, onEdit, openingEditor]);
  const uploader = <label className="analysis-upload-card"><input type="file" accept=".docx" onChange={upload} hidden /><span>↥</span><b>{busy ? "Analyzing document..." : "Drop agreement here"}</b><small>DOCX only · Max 25 MB</small><i>Browse Files</i></label>;
  const assistant = <aside className="assistant-panel"><div className="assistant-title"><span>✦</span><h2>Legal Assistant</h2></div><div className="assistant-thread" aria-live="polite">{messages.length ? messages.map((message, index) => <ChatMessage message={message} key={`${message.role}-${index}-${message.content}`} />) : <p className="assistant-empty">Upload a document to ask grounded questions about clauses, terms, and risks.</p>}{chatLoading && <TypingIndicator />}</div>{analysis && <><div className="quick"><span className="follow-up-label">Suggested follow-ups</span>{followUps.map((prompt) => <button key={prompt} disabled={chatLoading} onClick={() => void ask(prompt)}>{prompt}</button>)}</div><form className="ask-form" onSubmit={submit}><input value={question} disabled={chatLoading} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask anything..." /><button aria-label="Send message" disabled={chatLoading || !question.trim()}>{chatLoading ? <span className="spinner" /> : "↑"}</button></form></>}</aside>;

  if (!analysis) return <div className="analysis-empty-layout"><section className="analysis-empty-upload">{uploader}</section><section className="analysis-empty-copy"><span>✦</span><h2>Review your agreement with confidence</h2><p>Upload a legal document to see an executive summary, clause checklist, risks, and grounded Legal Assistant chat.</p></section>{assistant}</div>;

  return <div className="analysis-workspace"><main className="analysis-results"><div className="analysis-toolbar"><button>Edit</button><button onClick={() => scrollTo("executive-summary")}>Summarise</button><button className="purple" onClick={() => scrollTo("all-clauses")}>Clause Extractor</button></div><article className="executive" id="executive-summary"><h2>AI Executive Summary <em>{risks.length ? "HIGH RISK" : "REVIEWED"}</em></h2><p>{analysis.summary?.summary || "A summary could not be generated."}</p></article><h2 className="review-heading">High-Risk Clauses Requiring Attention</h2>{risks.length ? risks.map((risk) => <article className="risk-card" key={risk}><h3>⚠ {risk}<em>REVIEW</em><small>Standard checklist</small></h3><p>This standard legal protection was not detected in the uploaded agreement. Review whether it is needed for the parties, commercial terms, and governing law.</p><strong>⚠ Missing or unclear {risk.toLowerCase()} may create avoidable contractual risk.</strong></article>) : <article className="safe-card">✓ No standard checklist gaps were detected. Review the agreement context before relying on this result.</article>}<h2 className="review-heading" id="all-clauses">All Clauses</h2><div className="clause-grid">{found.map((clause) => <article className="clause-card" key={clause}><h3>▤ {clause}<em className="low">PRESENT</em></h3><p>This clause was detected by the document analyzer. Ask the Legal Assistant for an explanation or source text.</p></article>)}{missing.map((clause) => <article className="clause-card missing-card" key={clause}><h3>⚠ {clause}<em>NOT FOUND</em></h3><p>This clause was not detected by the standard legal checklist.</p></article>)}</div></main><aside className="analysis-side-stack"><div className="analysis-detail-panel">{uploader}<div className="uploaded-card"><b>▤ {analysis.document_name}</b><span>{analysis.classification?.document_type}</span><small>{analysis.word_count} words · Analysis ready</small></div><p className="section-label">RISK BREAKDOWN</p><div className="risk-counts"><div><b>{risks.length}</b><span>High</span></div><div><b>{Math.min(found.length, 3)}</b><span>Medium</span></div><div><b>{Math.max(found.length - 3, 0)}</b><span>Low</span></div></div>{assistant}<p className="section-label">AGREEMENT DETAILS</p><div className="agreement-meta"><span>Document type <b>{analysis.classification?.document_type ?? "Legal document"}</b></span><span>Word count <b>{analysis.word_count}</b></span><span>Detected clauses <b>{found.length}</b></span></div></div></aside></div>;
}

function ChatMessage({ message }: { message: Message }) {
  return <div className={`message ${message.role}`}>{message.role === "assistant" ? <TypingMarkdown content={message.content} /> : <MarkdownContent content={message.content} />}{message.sources?.length ? <small>Sources: {message.sources.map((source) => `chunk ${source.chunk}`).join(", ")}</small> : null}</div>;
}

function TypingIndicator() { return <div className="message assistant typing-indicator"><span className="spinner" /> Reviewing the document...</div>; }

function TypingMarkdown({ content }: { content: string }) {
  const [visible, setVisible] = useState("");
  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => { index = Math.min(index + 3, content.length); setVisible(content.slice(0, index)); if (index >= content.length) window.clearInterval(timer); }, 12);
    return () => window.clearInterval(timer);
  }, [content]);
  return <MarkdownContent content={visible} />;
}

function MarkdownContent({ content }: { content: string }) { return <div className="message-markdown">{content.split("```").map((block, blockIndex) => blockIndex % 2 ? <pre key={blockIndex}><code>{block.replace(/^\w*\n/, "")}</code></pre> : block.split("\n").map((line, lineIndex) => <MarkdownLine line={line} key={`${blockIndex}-${lineIndex}`} />))}</div>; }
function MarkdownLine({ line }: { line: string }) { const heading = line.match(/^(#{1,3})\s+(.+)$/); if (heading) return <strong className="markdown-heading">{inlineMarkdown(heading[2])}</strong>; if (/^[-*]\s+/.test(line)) return <div className="markdown-list">• {inlineMarkdown(line.replace(/^[-*]\s+/, ""))}</div>; return <>{inlineMarkdown(line)}<br /></>; }
function inlineMarkdown(value: string): ReactNode[] { return value.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part, index) => { if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>; if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>; return <span key={index}>{part}</span>; }); }

function suggestedQuestions(messages: Message[]) { const latest = [...messages].reverse().find((message) => message.role === "assistant")?.content.toLowerCase() ?? ""; if (latest.includes("notice")) return ["Who must give notice?", "Explain the termination clause.", "What happens after notice is given?"]; if (latest.includes("confidential")) return ["Who is the disclosing party?", "How long does confidentiality last?", "Explain this clause simply."]; if (latest.includes("risk")) return ["Which risk is most important?", "How can this agreement be improved?", "What clauses are missing?"]; return DEFAULT_PROMPTS; }

function History({ activities, open, clear }: { activities: Activity[]; open: () => void; clear: () => void }) { return <div className="history-view"><div><h2>Activity history</h2><p>Uploads, assistant questions, and agreement generations are saved in this browser.</p><button className="purple" onClick={open}>Open Legal Assistant</button>{activities.length > 0 && <button className="outline clear-history" onClick={clear}>Clear history</button>}</div><section>{activities.length ? activities.map((item, index) => <article key={index}><b>{item.label}</b><p>{item.detail}</p><small>{item.at}</small></article>) : <div className="empty-state">Upload a document, ask a question, or generate an agreement. Your activity will appear here.</div>}</section></div>; }

function Generator({ template, details, setDetails, create, busy, back }: { template: Template; details: Record<string, string>; setDetails: (value: Record<string, string>) => void; create: (event: FormEvent) => void; busy: boolean; back: () => void }) {
  const [step, setStep] = useState(0);
  const partyFields: Record<string, [string, string, string][]> = { rental: [["party_one", "Landlord full name", "e.g. Rajesh Kumar Gupta"], ["party_two", "Tenant full name", "e.g. Priya Nair"], ["subject", "Property address", "Full address including city and PIN"]], loan: [["party_one", "Lender full name", "Person or organisation lending money"], ["party_two", "Borrower full name", "Person or organisation borrowing money"], ["subject", "Loan purpose / security", "Purpose of loan or security details"]], nda: [["party_one", "Disclosing party name", "Party sharing confidential information"], ["party_two", "Receiving party name", "Party receiving confidential information"], ["subject", "Purpose of disclosure", "Why confidential information will be shared"]], employment: [["party_one", "Employer name", "Company or employer legal name"], ["party_two", "Employee full name", "Employee legal name"], ["subject", "Role / job title", "e.g. Software Engineer"]], service: [["party_one", "Client name", "Client legal name"], ["party_two", "Service provider name", "Consultant or provider legal name"], ["subject", "Scope of services", "Services and key deliverables"]], partnership: [["party_one", "First partner full name", "First partner legal name"], ["party_two", "Second partner full name", "Second partner legal name"], ["subject", "Firm name / business purpose", "Partnership name and business activity"]] };
  const amountLabel: Record<string, string> = { rental: "Monthly rent (INR)", loan: "Loan principal amount (INR)", employment: "Monthly salary / compensation (INR)", service: "Service fee / consideration (INR)", partnership: "Capital contribution (INR)", nda: "Consideration, if any (INR)" };
  const groups: [string, string, string][][] = [partyFields[template.id] ?? partyFields.nda, [["amount", amountLabel[template.id] ?? "Amount / consideration (INR)", "Enter amount"], ["deposit", template.id === "rental" ? "Security deposit (INR)" : "Additional commercial terms (optional)", "Optional"], ["start_date", "Agreement start date", "dd-mm-yyyy"], ["duration", template.id === "loan" ? "Repayment term" : "Agreement duration", "e.g. 12 months"]], [["governing_state", "Governing state", "e.g. Maharashtra"], ["notice_period", "Notice period for termination", "e.g. 30 days"]]];
  const labels = ["Party Details", "Agreement Terms", "Jurisdiction & Signatures"];
  return <form className="generator-form step-form" onSubmit={create}><button type="button" className="back" onClick={back}>← Templates</button><div className="steps">{labels.map((label, index) => <div className={index === step ? "step on" : index < step ? "step done" : "step"} key={label}><span>{index < step ? "OK" : index + 1}</span><b>{label}</b></div>)}</div><h2>{labels[step]}</h2>{groups[step].map(([key, label, placeholder]) => <label key={key}>{label}{key !== "deposit" && <i> *</i>}<input type={key === "start_date" ? "date" : "text"} required={key !== "deposit"} placeholder={placeholder} value={details[key] ?? ""} onChange={(event) => setDetails({ ...details, [key]: event.target.value })} /></label>)}<footer>{step > 0 && <button type="button" className="outline" onClick={() => setStep(step - 1)}>‹ Back</button>}{step < 2 ? <button type="button" className="purple" onClick={() => setStep(step + 1)}>Next ›</button> : <button className="purple" disabled={busy}>{busy ? "Generating with Groq..." : "Generate Agreement"}</button>}</footer></form>;
}

function Generated({ generated, back }: { generated: { content: string; download_url: string; filename: string; template: Template; used_ai: boolean }; back: () => void }) {
  const [content, setContent] = useState(generated.content);
  const [url, setUrl] = useState(generated.download_url);
  const [saving, setSaving] = useState(false);
  async function save() { setSaving(true); try { const response = await fetch(`${API}/templates/save-edits`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filename: generated.filename, title: generated.template.name, content }) }); const data = await response.json(); if (response.ok) setUrl(data.download_url); } finally { setSaving(false); } }
  return <div className="generated"><aside><span className="ai-badge">{generated.used_ai ? "Generated with Groq" : "Template fallback"}</span><button className="purple" onClick={save} disabled={saving}>{saving ? "Saving..." : "Save edits to DOCX"}</button><a className="purple download" href={`${API}${url}`}>Download DOCX</a><button className="outline" onClick={back}>Edit details & regenerate</button></aside><textarea className="agreement-editor" value={content} onChange={(event) => setContent(event.target.value)} /></div>;
}

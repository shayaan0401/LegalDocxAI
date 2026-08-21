(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature();
"use client";
;
;
;
const API = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";
const DEFAULT_PROMPTS = [
    "What is the notice period?",
    "Summarize payment terms.",
    "What clauses are missing?",
    "What risks exist?"
];
function loadConversation(documentId) {
    try {
        const saved = JSON.parse(localStorage.getItem(`lexai-chat-${documentId}`) ?? "[]");
        return Array.isArray(saved) ? saved.filter((item)=>item?.role && typeof item.content === "string") : [];
    } catch  {
        return [];
    }
}
function loadActivities() {
    try {
        const saved = JSON.parse(localStorage.getItem("lexai-activities") ?? "[]");
        return Array.isArray(saved) ? saved : [];
    } catch  {
        return [];
    }
}
function Home() {
    _s();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("templates");
    const [templates, setTemplates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [analysis, setAnalysis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [chatId, setChatId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [question, setQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [chatLoading, setChatLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [details, setDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [generated, setGenerated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activities, setActivities] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            fetch(`${API}/templates`).then({
                "Home.useEffect": (response)=>response.json()
            }["Home.useEffect"]).then(setTemplates).catch({
                "Home.useEffect": ()=>setError("Start the FastAPI backend on port 8000.")
            }["Home.useEffect"]);
            const timer = window.setTimeout({
                "Home.useEffect.timer": ()=>setActivities(loadActivities())
            }["Home.useEffect.timer"], 0);
            return ({
                "Home.useEffect": ()=>window.clearTimeout(timer)
            })["Home.useEffect"];
        }
    }["Home.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            if (!chatId || !messages.length) return;
            localStorage.setItem(`lexai-chat-${chatId}`, JSON.stringify(messages));
        }
    }["Home.useEffect"], [
        chatId,
        messages
    ]);
    const [showAdminModal, setShowAdminModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [adminFeedback, setAdminFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [adminSaving, setAdminSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [templateMenu, setTemplateMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editingTemplate, setEditingTemplate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [templateActionFeedback, setTemplateActionFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [templateActionSaving, setTemplateActionSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [manualEditor, setManualEditor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [openingEditor, setOpeningEditor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    async function refreshTemplates() {
        const response_0 = await fetch(`${API}/templates`);
        if (!response_0.ok) throw new Error("Could not refresh the template list.");
        setTemplates(await response_0.json());
    }
    async function handleDeleteTemplate(template) {
        setTemplateMenu(null);
        if (!window.confirm(`Delete ${template.name}? This cannot be undone.`)) return;
        setError("");
        try {
            const response_1 = await fetch(`${API}/templates/${template.id}`, {
                method: "DELETE"
            });
            const data = await response_1.json();
            if (!response_1.ok || !data.success) throw new Error(data.detail ?? "Could not delete the template.");
            if (selected?.id === template.id) setSelected(null);
            await refreshTemplates();
            record("Deleted template", template.name);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not delete the template.");
        }
    }
    async function handleEditTemplate(event) {
        event.preventDefault();
        if (!editingTemplate) return;
        const formData = new FormData(event.currentTarget);
        const payload = Object.fromEntries(formData.entries());
        payload.clauses = Number(payload.clauses);
        setTemplateActionSaving(true);
        setTemplateActionFeedback("Saving template changes...");
        try {
            const response_2 = await fetch(`${API}/templates/${editingTemplate.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });
            const data_0 = await response_2.json();
            if (!response_2.ok || !data_0.success) throw new Error(data_0.detail ?? "Could not update the template.");
            await refreshTemplates();
            setTemplateActionFeedback("Template updated successfully.");
            record("Edited template", String(payload.name));
            window.setTimeout(()=>{
                setEditingTemplate(null);
                setTemplateActionFeedback("");
            }, 600);
        } catch (caught_0) {
            setTemplateActionFeedback(caught_0 instanceof Error ? caught_0.message : "Could not update the template.");
        } finally{
            setTemplateActionSaving(false);
        }
    }
    async function openManualEditor(documentId) {
        setOpeningEditor(true);
        setError("");
        try {
            const response_3 = await fetch(`${API}/documents/${documentId}/content`);
            const data_1 = await response_3.json();
            if (!response_3.ok) throw new Error(data_1.detail ?? "Could not open the document editor.");
            setManualEditor({
                documentId,
                title: data_1.title || "Legal Document",
                content: data_1.content || ""
            });
        } catch (caught_1) {
            setError(caught_1 instanceof Error ? caught_1.message : "Could not open the document editor.");
        } finally{
            setOpeningEditor(false);
        }
    }
    async function saveManualEditor(content, title) {
        if (!manualEditor) return;
        const response_4 = await fetch(`${API}/documents/save-edits`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                document_id: manualEditor.documentId,
                content,
                title
            })
        });
        const data_2 = await response_4.json();
        if (!response_4.ok || !data_2.success) throw new Error(data_2.detail ?? data_2.error ?? "Could not save the edited DOCX.");
        const path = data_2.result?.download_path;
        if (!path) throw new Error("The edited DOCX download link was not returned.");
        const link = document.createElement("a");
        link.href = `${API}${path}`;
        link.download = data_2.result?.updated_docx?.filename ?? "edited-document.docx";
        document.body.appendChild(link);
        link.click();
        link.remove();
        record("Saved edited DOCX", title);
    }
    async function handleSaveTemplate(event_0) {
        event_0.preventDefault();
        const form = event_0.currentTarget;
        const formData_0 = new FormData(form);
        const file = formData_0.get("file");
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
            const response_5 = await fetch(`${API}/templates`, {
                method: "POST",
                body: formData_0
            });
            const data_3 = await response_5.json();
            if (!response_5.ok || !data_3.success) throw new Error(data_3.detail ?? "Could not save the template.");
            const templatesResponse = await fetch(`${API}/templates`);
            if (!templatesResponse.ok) throw new Error("Template was saved, but the updated list could not be loaded.");
            setTemplates(await templatesResponse.json());
            setAdminFeedback("Template saved successfully.");
            window.setTimeout(()=>{
                setShowAdminModal(false);
                setAdminFeedback("");
            }, 650);
        } catch (caught_2) {
            setAdminFeedback(caught_2 instanceof Error ? caught_2.message : "Could not save the template.");
        } finally{
            setAdminSaving(false);
        }
    }
    function record(label, detail) {
        setActivities((current)=>{
            const next = [
                {
                    label,
                    detail,
                    at: new Date().toLocaleString()
                },
                ...current
            ].slice(0, 50);
            localStorage.setItem("lexai-activities", JSON.stringify(next));
            return next;
        });
    }
    function clearHistory() {
        if (!window.confirm("Clear all saved activity and chat history from this browser? This cannot be undone.")) return;
        const keysToRemove = [];
        for(let index = 0; index < localStorage.length; index += 1){
            const key = localStorage.key(index);
            if (key === "lexai-activities" || key?.startsWith("lexai-chat-")) keysToRemove.push(key);
        }
        keysToRemove.forEach((key_0)=>localStorage.removeItem(key_0));
        setActivities([]);
        setMessages([]);
    }
    async function upload(event_1) {
        const file_0 = event_1.target.files?.[0];
        if (!file_0) return;
        setBusy(true);
        setError("");
        try {
            const form_0 = new FormData();
            form_0.append("file", file_0);
            const response_6 = await fetch(`${API}/upload-document`, {
                method: "POST",
                body: form_0
            });
            const data_4 = await response_6.json();
            if (!response_6.ok) throw new Error(data_4.detail ?? "Upload failed.");
            const documentId_0 = String(data_4.document_id);
            const storedHistory = loadConversation(documentId_0);
            setAnalysis(data_4);
            setChatId(documentId_0);
            setMessages(storedHistory.length ? storedHistory : [
                {
                    role: "assistant",
                    content: `I have analyzed ${data_4.document_name}. Ask me anything about its clauses, risks, or terms.`
                }
            ]);
            record("Uploaded & analysed document", data_4.document_name);
        } catch (caught_3) {
            setError(caught_3 instanceof Error ? caught_3.message : "Upload failed.");
        } finally{
            setBusy(false);
            event_1.target.value = "";
        }
    }
    async function ask(text) {
        const message = text.trim();
        if (!message || chatLoading) return;
        if (!chatId) {
            setError("Upload a DOCX document before using the Legal Assistant.");
            return;
        }
        setQuestion("");
        setError("");
        setChatLoading(true);
        setMessages((current_0)=>[
                ...current_0,
                {
                    role: "user",
                    content: message
                }
            ]);
        try {
            const response_7 = await fetch(`${API}/legal-agent`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message,
                    document_id: chatId,
                    conversation_id: chatId
                })
            });
            const data_5 = await response_7.json();
            if (!response_7.ok || !data_5.success) throw new Error(data_5.error ?? "The Legal Assistant could not complete that request.");
            const answer = data_5.result?.answer?.trim() || "I could not prepare an answer for that request.";
            setMessages((current_2)=>[
                    ...current_2,
                    {
                        role: "assistant",
                        content: answer,
                        sources: data_5.result?.sources
                    }
                ]);
            record("Asked Legal Assistant", message);
        } catch (caught_4) {
            const messageText = caught_4 instanceof Error ? caught_4.message : "Chat failed.";
            setError(messageText);
            setMessages((current_1)=>[
                    ...current_1,
                    {
                        role: "assistant",
                        content: "I could not complete that request right now. Please try again."
                    }
                ]);
        } finally{
            setChatLoading(false);
        }
    }
    async function createAgreement(event_2) {
        event_2.preventDefault();
        if (!selected) return;
        setBusy(true);
        setError("");
        try {
            const response_8 = await fetch(`${API}/templates/generate`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    template_id: selected.id,
                    details
                })
            });
            const data_6 = await response_8.json();
            if (!response_8.ok) throw new Error(data_6.detail ?? "Generation failed.");
            setGenerated(data_6);
            record("Generated agreement", `${selected.name}${data_6.used_ai ? " with Groq" : " using fallback draft"}`);
        } catch (caught_5) {
            setError(caught_5 instanceof Error ? caught_5.message : "Generation failed.");
        } finally{
            setBusy(false);
        }
    }
    const nav = (key_1, label_0, icon, count)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: `side-link ${view === key_1 ? "current" : ""}`,
            onClick: ()=>setView(key_1),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "ti",
                    children: icon
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 371,
                    columnNumber: 209
                }, this),
                label_0,
                count !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                    children: count
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 371,
                    columnNumber: 276
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 371,
            columnNumber: 111
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "lex-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "lex-side",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lex-brand",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "✦"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 375,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Lex",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "AI"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 377,
                                        columnNumber: 16
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 376,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 374,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "WORKSPACE"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 380,
                        columnNumber: 9
                    }, this),
                    nav("analysis", "Document Analysis", "▤"),
                    nav("templates", "Template Generator", "▦", templates.length || 6),
                    nav("history", "Chat History", "□", activities.length),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "profile",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "N"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 385,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "My profile"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 387,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Personal workspace"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 388,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 386,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 384,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 373,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "lex-main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "lex-head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        children: view === "analysis" ? "Document Analysis" : view === "history" ? "Chat History" : generated ? "Generated agreement" : selected ? `Generate: ${selected.name}` : "Template Generator"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 395,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: view === "analysis" ? "Upload an agreement to analyse clauses and ask questions" : view === "history" ? "Your saved activity timeline" : "Select a template and generate a downloadable agreement"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 398,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 394,
                                columnNumber: 11
                            }, this),
                            view === "templates" && !selected && !generated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "add-template-button",
                                onClick: ()=>{
                                    setShowAdminModal(true);
                                    setAdminFeedback("");
                                },
                                children: "+ Add New Template"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 402,
                                columnNumber: 63
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 393,
                        columnNumber: 9
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lex-error",
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 409,
                        columnNumber: 19
                    }, this),
                    view === "analysis" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnalysisView, {
                        analysis: analysis,
                        busy: busy,
                        upload: upload,
                        messages: messages,
                        question: question,
                        setQuestion: setQuestion,
                        ask: ask,
                        chatLoading: chatLoading,
                        onEdit: openManualEditor,
                        openingEditor: openingEditor
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 412,
                        columnNumber: 32
                    }, this) : view === "history" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(History, {
                        activities: activities,
                        open: ()=>setView("analysis"),
                        clear: clearHistory
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 412,
                        columnNumber: 278
                    }, this) : !selected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "template-grid",
                        children: templates.map((template_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: `template-card template-${template_0.id}`,
                                onClick: ()=>{
                                    setSelected(template_0);
                                    setGenerated(null);
                                    setDetails({});
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "template-top",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: `template-category category-${template_0.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                                                children: template_0.category
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 419,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "template-menu-button",
                                                "aria-label": `Manage ${template_0.name}`,
                                                onClick: (event_3)=>{
                                                    event_3.stopPropagation();
                                                    setTemplateMenu((current_3)=>current_3 === template_0.id ? null : template_0.id);
                                                },
                                                children: "⋮"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 420,
                                                columnNumber: 19
                                            }, this),
                                            templateMenu === template_0.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "template-menu",
                                                onClick: (event_4)=>event_4.stopPropagation(),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>{
                                                            setTemplateMenu(null);
                                                            setTemplateActionFeedback("");
                                                            setEditingTemplate(template_0);
                                                        },
                                                        children: "Edit template"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 427,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "template-delete",
                                                        onClick: ()=>void handleDeleteTemplate(template_0),
                                                        children: "Delete template"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 434,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 426,
                                                columnNumber: 54
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 418,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: template_0.name
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 439,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: template_0.description
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 440,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                                        children: [
                                            template_0.clauses,
                                            " clauses ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    template_0.pages,
                                                    " pages"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 442,
                                                columnNumber: 48
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "›"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 443,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 441,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, template_0.id, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 413,
                                columnNumber: 42
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 412,
                        columnNumber: 382
                    }, this) : generated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Generated, {
                        generated: generated,
                        back: ()=>setGenerated(null)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 446,
                        columnNumber: 32
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Generator, {
                        template: selected,
                        details: details,
                        setDetails: setDetails,
                        create: createAgreement,
                        busy: busy,
                        back: ()=>setSelected(null)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 446,
                        columnNumber: 102
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 392,
                columnNumber: 7
            }, this),
            showAdminModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "template-admin-modal",
                onClick: (e)=>{
                    if (e.target === e.currentTarget) setShowAdminModal(false);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "template-admin-dialog",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": "template-admin-title",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "template-admin-title",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "template-admin-title",
                                            children: "Add New Template"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 454,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Upload a DOCX template for the Template Generator."
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 455,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 453,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "template-modal-close",
                                    "aria-label": "Close",
                                    onClick: ()=>setShowAdminModal(false),
                                    children: "×"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 457,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 452,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "template-admin-form",
                            onSubmit: handleSaveTemplate,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Template Name *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "name",
                                            required: true,
                                            maxLength: 120,
                                            placeholder: "Consultancy Agreement"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 464,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 462,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Category *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "category",
                                            required: true,
                                            maxLength: 80,
                                            placeholder: "Corporate"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 468,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 466,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Description *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            name: "description",
                                            required: true,
                                            maxLength: 1000,
                                            placeholder: "Agreement covering consultancy services, fees, responsibilities and termination."
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 472,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 470,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "template-admin-row",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Number of Clauses",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "clauses",
                                                    type: "number",
                                                    min: "0",
                                                    max: "500",
                                                    defaultValue: "0"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 477,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 475,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Page Range *",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "pages",
                                                    required: true,
                                                    maxLength: 40,
                                                    placeholder: "5-8"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 481,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 479,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 474,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Template DOCX *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "file",
                                            type: "file",
                                            accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                                            required: true
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 486,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 484,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "template-admin-feedback",
                                    "aria-live": "polite",
                                    children: adminFeedback
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 488,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "template-admin-actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "outline template-modal-cancel",
                                            onClick: ()=>setShowAdminModal(false),
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 492,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "purple",
                                            type: "submit",
                                            disabled: adminSaving,
                                            children: adminSaving ? "Saving..." : "Save Template"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 495,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 491,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 461,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 451,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 448,
                columnNumber: 26
            }, this),
            editingTemplate && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "template-admin-modal",
                onClick: (event_5)=>{
                    if (event_5.target === event_5.currentTarget) setEditingTemplate(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "template-admin-dialog",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": "edit-template-title",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "template-admin-title",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            id: "edit-template-title",
                                            children: "Edit Template"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 508,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Update the template card details."
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 509,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 507,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "template-modal-close",
                                    "aria-label": "Close",
                                    onClick: ()=>setEditingTemplate(null),
                                    children: "×"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 511,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 506,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "template-admin-form",
                            onSubmit: handleEditTemplate,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Template Name *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "name",
                                            required: true,
                                            maxLength: 120,
                                            defaultValue: editingTemplate.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 514,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 514,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Category *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "category",
                                            required: true,
                                            maxLength: 80,
                                            defaultValue: editingTemplate.category
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 515,
                                            columnNumber: 32
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 515,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Description *",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            name: "description",
                                            required: true,
                                            maxLength: 1000,
                                            defaultValue: editingTemplate.description
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 516,
                                            columnNumber: 35
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 516,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "template-admin-row",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Number of Clauses",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "clauses",
                                                    type: "number",
                                                    min: "0",
                                                    max: "500",
                                                    defaultValue: editingTemplate.clauses
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 518,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 518,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Page Range *",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "pages",
                                                    required: true,
                                                    maxLength: 40,
                                                    defaultValue: editingTemplate.pages
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 519,
                                                    columnNumber: 36
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 519,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 517,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "template-admin-feedback",
                                    "aria-live": "polite",
                                    children: templateActionFeedback
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 521,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "template-admin-actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "outline template-modal-cancel",
                                            onClick: ()=>setEditingTemplate(null),
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 523,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "purple",
                                            type: "submit",
                                            disabled: templateActionSaving,
                                            children: templateActionSaving ? "Saving..." : "Save Changes"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 524,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 522,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 513,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 505,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 502,
                columnNumber: 27
            }, this),
            manualEditor && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ManualDocumentEditor, {
                title: manualEditor.title,
                initialContent: manualEditor.content,
                onClose: ()=>setManualEditor(null),
                onSave: saveManualEditor
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 529,
                columnNumber: 24
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 372,
        columnNumber: 10
    }, this);
}
_s(Home, "mzXgYzyRQupSe/Frv5eya3KaAvA=");
_c = Home;
function ManualDocumentEditor({ title, initialContent, onClose, onSave }) {
    _s1();
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialContent);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    async function save() {
        if (!content.trim()) {
            setError("Document text cannot be empty.");
            return;
        }
        setSaving(true);
        setError("");
        try {
            await onSave(content, title);
            onClose();
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : "Could not save the edited DOCX.");
        } finally{
            setSaving(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "manual-editor-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Document editor",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "manual-editor",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: [
                                        "Edit: ",
                                        title
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 562,
                                    columnNumber: 156
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Make any changes you need. The original uploaded document will remain unchanged."
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 562,
                                    columnNumber: 178
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 562,
                            columnNumber: 151
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "outline",
                            onClick: onClose,
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 562,
                            columnNumber: 271
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 562,
                    columnNumber: 143
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    value: content,
                    onChange: (event)=>setContent(event.target.value),
                    "aria-label": "Editable document text",
                    autoFocus: true
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 562,
                    columnNumber: 354
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "manual-editor-error",
                    children: error
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 562,
                    columnNumber: 489
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Review your changes, then create a new DOCX copy."
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 562,
                            columnNumber: 544
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "purple",
                            onClick: ()=>void save(),
                            disabled: saving,
                            children: saving ? "Saving..." : "Save & Download DOCX"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 562,
                            columnNumber: 606
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 562,
                    columnNumber: 536
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 562,
            columnNumber: 108
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 562,
        columnNumber: 10
    }, this);
}
_s1(ManualDocumentEditor, "2FVFpWneTnLac2wCvGZ9DYgl9GE=");
_c1 = ManualDocumentEditor;
function LegacyAnalysisView(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(39);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 39; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { analysis, busy, upload, messages, question, setQuestion, ask, chatLoading } = t0;
    let t1;
    if ($[1] !== analysis?.clauses?.found_clauses) {
        t1 = analysis?.clauses?.found_clauses ?? [];
        $[1] = analysis?.clauses?.found_clauses;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const found = t1;
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[3] !== analysis || $[4] !== ask || $[5] !== busy || $[6] !== chatLoading || $[7] !== found || $[8] !== messages || $[9] !== question || $[10] !== setQuestion || $[11] !== upload) {
        const missing = analysis?.clauses?.missing_clauses ?? [];
        const risks = missing.slice(0, 4);
        const followUps = suggestedQuestions(messages);
        let t6;
        if ($[16] !== ask || $[17] !== question) {
            t6 = function submit(event) {
                event.preventDefault();
                ask(question);
            };
            $[16] = ask;
            $[17] = question;
            $[18] = t6;
        } else {
            t6 = $[18];
        }
        const submit = t6;
        t4 = "review-layout";
        let t7;
        if ($[19] !== upload) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "file",
                accept: ".docx",
                onChange: upload,
                hidden: true
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 615,
                columnNumber: 12
            }, this);
            $[19] = upload;
            $[20] = t7;
        } else {
            t7 = $[20];
        }
        let t8;
        if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "^"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 623,
                columnNumber: 12
            }, this);
            $[21] = t8;
        } else {
            t8 = $[21];
        }
        const t9 = busy ? "Analyzing document..." : "Drop agreement here";
        let t10;
        if ($[22] !== t9) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: t9
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 631,
                columnNumber: 13
            }, this);
            $[22] = t9;
            $[23] = t10;
        } else {
            t10 = $[23];
        }
        let t11;
        let t12;
        if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: "DOCX only · Max 25 MB"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 640,
                columnNumber: 13
            }, this);
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                children: "Browse Files"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 641,
                columnNumber: 13
            }, this);
            $[24] = t11;
            $[25] = t12;
        } else {
            t11 = $[24];
            t12 = $[25];
        }
        let t13;
        if ($[26] !== t10 || $[27] !== t7) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "drop-zone",
                children: [
                    t7,
                    t8,
                    t10,
                    t11,
                    t12
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 650,
                columnNumber: 13
            }, this);
            $[26] = t10;
            $[27] = t7;
            $[28] = t13;
        } else {
            t13 = $[28];
        }
        const t14 = analysis && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "uploaded-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: [
                                "[] ",
                                analysis.document_name
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 62
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: analysis.classification?.document_type
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 96
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: [
                                analysis.word_count,
                                " words · Analysis ready"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 149
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 657,
                    columnNumber: 31
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "section-label",
                    children: "RISK BREAKDOWN"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 657,
                    columnNumber: 214
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "risk-counts",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: risks.length
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 295
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "High"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 316
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 290
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: Math.min(found.length, 3)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 344
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Medium"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 378
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 339
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: Math.max(found.length - 3, 0)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 408
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Low"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 446
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 403
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 657,
                    columnNumber: 261
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "section-label",
                    children: "AGREEMENT DETAILS"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 657,
                    columnNumber: 474
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "agreement-meta",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                "Document type ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: analysis.classification?.document_type ?? "Legal document"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 576
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 556
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                "Word count ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: analysis.word_count
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 667
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 650
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                "Detected clauses ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: found.length
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 657,
                                    columnNumber: 725
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 702
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 657,
                    columnNumber: 524
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "side-actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Edit"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 789
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: _LegacyAnalysisViewButtonOnClick,
                            children: "Summarise"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 810
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: _LegacyAnalysisViewButtonOnClick2,
                            children: "Extract"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 657,
                            columnNumber: 879
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 657,
                    columnNumber: 759
                }, this)
            ]
        }, void 0, true);
        if ($[29] !== t13 || $[30] !== t14) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "review-sidebar",
                children: [
                    t13,
                    t14
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 659,
                columnNumber: 12
            }, this);
            $[29] = t13;
            $[30] = t14;
            $[31] = t5;
        } else {
            t5 = $[31];
        }
        t2 = "review-content";
        t3 = !analysis ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "empty-state",
            children: "Upload an agreement to see an executive summary, clause checklist, risks, and grounded Legal Assistant chat."
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 667,
            columnNumber: 22
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "review-actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Edit"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 202
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: _LegacyAnalysisViewButtonOnClick3,
                            children: "Summarise"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 223
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "purple",
                            onClick: _LegacyAnalysisViewButtonOnClick4,
                            children: "Clause Extractor"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 293
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 170
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: "executive",
                    id: "executive-summary",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: [
                                "AI Executive Summary ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    children: risks.length ? "HIGH RISK" : "REVIEWED"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 667,
                                    columnNumber: 474
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 449
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: analysis.summary?.summary || "A summary could not be generated."
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 529
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 395
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "review-heading",
                    children: "High-Risk Clauses Requiring Attention"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 612
                }, this),
                risks.length ? risks.map(_LegacyAnalysisViewRisksMap) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: "safe-card",
                    children: "No standard checklist gaps were detected. Review the agreement context before relying on this result."
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 742
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "review-heading",
                    id: "all-clauses",
                    children: "All Clauses"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 885
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "clause-grid",
                    children: [
                        found.map(_LegacyAnalysisViewFoundMap),
                        missing.map(_LegacyAnalysisViewMissingMap)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 949
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "assistant-strip",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Legal Assistant"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 1105
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "messages",
                            "aria-live": "polite",
                            children: [
                                messages.map(_LegacyAnalysisViewMessagesMap),
                                chatLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TypingIndicator, {}, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 667,
                                    columnNumber: 1236
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 1129
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "quick",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "follow-up-label",
                                    children: "Suggested follow-ups"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 667,
                                    columnNumber: 1285
                                }, this),
                                followUps.map({
                                    "LegacyAnalysisView[followUps.map()]": (prompt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: chatLoading,
                                            onClick: {
                                                "LegacyAnalysisView[followUps.map() > <button>.onClick]": ()=>void ask(prompt)
                                            }["LegacyAnalysisView[followUps.map() > <button>.onClick]"],
                                            children: prompt
                                        }, prompt, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 668,
                                            columnNumber: 62
                                        }, this)
                                }["LegacyAnalysisView[followUps.map()]"])
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 667,
                            columnNumber: 1262
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "ask-form",
                            onSubmit: submit,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: question,
                                    disabled: chatLoading,
                                    onChange: {
                                        "LegacyAnalysisView[<input>.onChange]": (event_0)=>setQuestion(event_0.target.value)
                                    }["LegacyAnalysisView[<input>.onChange]"],
                                    placeholder: "Ask about this agreement..."
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 671,
                                    columnNumber: 104
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    disabled: chatLoading || !question.trim(),
                                    children: chatLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "spinner"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 673,
                                                columnNumber: 166
                                            }, this),
                                            " Thinking"
                                        ]
                                    }, void 0, true) : "Send"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 673,
                                    columnNumber: 98
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 671,
                            columnNumber: 59
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 667,
                    columnNumber: 1068
                }, this)
            ]
        }, void 0, true);
        $[3] = analysis;
        $[4] = ask;
        $[5] = busy;
        $[6] = chatLoading;
        $[7] = found;
        $[8] = messages;
        $[9] = question;
        $[10] = setQuestion;
        $[11] = upload;
        $[12] = t2;
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
    } else {
        t2 = $[12];
        t3 = $[13];
        t4 = $[14];
        t5 = $[15];
    }
    let t6;
    if ($[32] !== t2 || $[33] !== t3) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 695,
            columnNumber: 10
        }, this);
        $[32] = t2;
        $[33] = t3;
        $[34] = t6;
    } else {
        t6 = $[34];
    }
    let t7;
    if ($[35] !== t4 || $[36] !== t5 || $[37] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t4,
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 704,
            columnNumber: 10
        }, this);
        $[35] = t4;
        $[36] = t5;
        $[37] = t6;
        $[38] = t7;
    } else {
        t7 = $[38];
    }
    return t7;
}
_c2 = LegacyAnalysisView;
function _LegacyAnalysisViewMessagesMap(message, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChatMessage, {
        message: message
    }, `${message.role}-${index}-${message.content}`, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 715,
        columnNumber: 10
    }, this);
}
function _LegacyAnalysisViewMissingMap(clause_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "clause-card missing-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "Warning ",
                    clause_0,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "NOT FOUND"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 718,
                        columnNumber: 93
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 718,
                columnNumber: 71
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "This clause was not detected by the standard legal checklist."
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 718,
                columnNumber: 116
            }, this)
        ]
    }, clause_0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 718,
        columnNumber: 10
    }, this);
}
function _LegacyAnalysisViewFoundMap(clause) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "clause-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "[] ",
                    clause,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "low",
                        children: "PRESENT"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 721,
                        columnNumber: 71
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 721,
                columnNumber: 56
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "This clause was detected by the document analyzer. Ask the Legal Assistant for an explanation or source text."
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 721,
                columnNumber: 108
            }, this)
        ]
    }, clause, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 721,
        columnNumber: 10
    }, this);
}
function _LegacyAnalysisViewRisksMap(risk) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "risk-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "Warning ",
                    risk,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "REVIEW"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 724,
                        columnNumber: 71
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Standard checklist"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 724,
                        columnNumber: 86
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 724,
                columnNumber: 52
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "This standard legal protection was not detected in the uploaded agreement. Review whether it is needed for the parties, commercial terms, and governing law."
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 724,
                columnNumber: 124
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: [
                    "Warning: Missing or unclear ",
                    risk.toLowerCase(),
                    " may create avoidable contractual risk."
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 724,
                columnNumber: 287
            }, this)
        ]
    }, risk, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 724,
        columnNumber: 10
    }, this);
}
function _LegacyAnalysisViewButtonOnClick4() {
    return document.getElementById("all-clauses")?.scrollIntoView({
        behavior: "smooth"
    });
}
function _LegacyAnalysisViewButtonOnClick3() {
    return document.getElementById("executive-summary")?.scrollIntoView({
        behavior: "smooth"
    });
}
function _LegacyAnalysisViewButtonOnClick2() {
    return document.getElementById("all-clauses")?.scrollIntoView({
        behavior: "smooth"
    });
}
function _LegacyAnalysisViewButtonOnClick() {
    return document.getElementById("executive-summary")?.scrollIntoView({
        behavior: "smooth"
    });
}
function AnalysisView(t0) {
    _s2();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(122);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 122; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { analysis, busy, upload, messages, question, setQuestion, ask, chatLoading, onEdit, openingEditor } = t0;
    let t1;
    if ($[1] !== analysis?.clauses?.found_clauses) {
        t1 = analysis?.clauses?.found_clauses ?? [];
        $[1] = analysis?.clauses?.found_clauses;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const found = t1;
    const missing = analysis?.clauses?.missing_clauses ?? [];
    const risks = missing.slice(0, 4);
    const followUps = suggestedQuestions(messages);
    const scrollTo = _AnalysisViewScrollTo;
    let t2;
    if ($[3] !== ask || $[4] !== question) {
        t2 = ({
            "AnalysisView[submit]": (event)=>{
                event.preventDefault();
                ask(question);
            }
        })["AnalysisView[submit]"];
        $[3] = ask;
        $[4] = question;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    const submit = t2;
    let t3;
    if ($[6] !== analysis || $[7] !== onEdit || $[8] !== openingEditor) {
        t3 = ({
            "AnalysisView[useEffect()]": ()=>{
                const button = document.querySelector(".analysis-toolbar button:first-child");
                const open = {
                    "AnalysisView[useEffect() > open]": ()=>{
                        if (analysis?.document_id && !openingEditor) {
                            onEdit(analysis.document_id);
                        }
                    }
                }["AnalysisView[useEffect() > open]"];
                button?.addEventListener("click", open);
                return ()=>button?.removeEventListener("click", open);
            }
        })["AnalysisView[useEffect()]"];
        $[6] = analysis;
        $[7] = onEdit;
        $[8] = openingEditor;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    const t4 = analysis?.document_id;
    let t5;
    if ($[10] !== onEdit || $[11] !== openingEditor || $[12] !== t4) {
        t5 = [
            t4,
            onEdit,
            openingEditor
        ];
        $[10] = onEdit;
        $[11] = openingEditor;
        $[12] = t4;
        $[13] = t5;
    } else {
        t5 = $[13];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t5);
    let t6;
    if ($[14] !== upload) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "file",
            accept: ".docx",
            onChange: upload,
            hidden: true
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 831,
            columnNumber: 10
        }, this);
        $[14] = upload;
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    let t7;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "↥"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 839,
            columnNumber: 10
        }, this);
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    const t8 = busy ? "Analyzing document..." : "Drop agreement here";
    let t9;
    if ($[17] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
            children: t8
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 847,
            columnNumber: 10
        }, this);
        $[17] = t8;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    let t11;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
            children: "DOCX only · Max 25 MB"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 856,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
            children: "Browse Files"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 857,
            columnNumber: 11
        }, this);
        $[19] = t10;
        $[20] = t11;
    } else {
        t10 = $[19];
        t11 = $[20];
    }
    let t12;
    if ($[21] !== t6 || $[22] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "analysis-upload-card",
            children: [
                t6,
                t7,
                t9,
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 866,
            columnNumber: 11
        }, this);
        $[21] = t6;
        $[22] = t9;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    const uploader = t12;
    const t13 = "assistant-panel";
    let t14;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "assistant-title",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "✦"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 877,
                    columnNumber: 44
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Legal Assistant"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 877,
                    columnNumber: 58
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 877,
            columnNumber: 11
        }, this);
        $[24] = t14;
    } else {
        t14 = $[24];
    }
    let t15;
    if ($[25] !== messages) {
        t15 = messages.length ? messages.map(_AnalysisViewMessagesMap) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "assistant-empty",
            children: "Upload a document to ask grounded questions about clauses, terms, and risks."
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 884,
            columnNumber: 70
        }, this);
        $[25] = messages;
        $[26] = t15;
    } else {
        t15 = $[26];
    }
    let t16;
    if ($[27] !== chatLoading) {
        t16 = chatLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TypingIndicator, {}, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 892,
            columnNumber: 26
        }, this);
        $[27] = chatLoading;
        $[28] = t16;
    } else {
        t16 = $[28];
    }
    let t17;
    if ($[29] !== t15 || $[30] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "assistant-thread",
            "aria-live": "polite",
            children: [
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 900,
            columnNumber: 11
        }, this);
        $[29] = t15;
        $[30] = t16;
        $[31] = t17;
    } else {
        t17 = $[31];
    }
    const t18 = analysis && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "quick",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "follow-up-label",
                        children: "Suggested follow-ups"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 907,
                        columnNumber: 52
                    }, this),
                    followUps.map({
                        "AnalysisView[followUps.map()]": (prompt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: chatLoading,
                                onClick: {
                                    "AnalysisView[followUps.map() > <button>.onClick]": ()=>void ask(prompt)
                                }["AnalysisView[followUps.map() > <button>.onClick]"],
                                children: prompt
                            }, prompt, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 908,
                                columnNumber: 52
                            }, this)
                    }["AnalysisView[followUps.map()]"])
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 907,
                columnNumber: 29
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "ask-form",
                onSubmit: submit,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: question,
                        disabled: chatLoading,
                        onChange: {
                            "AnalysisView[<input>.onChange]": (event_0)=>setQuestion(event_0.target.value)
                        }["AnalysisView[<input>.onChange]"],
                        placeholder: "Ask anything..."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 911,
                        columnNumber: 94
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "aria-label": "Send message",
                        disabled: chatLoading || !question.trim(),
                        children: chatLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "spinner"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 913,
                            columnNumber: 168
                        }, this) : "\u2191"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 913,
                        columnNumber: 76
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 911,
                columnNumber: 49
            }, this)
        ]
    }, void 0, true);
    let t19;
    if ($[32] !== t14 || $[33] !== t17 || $[34] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: t13,
            children: [
                t14,
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 916,
            columnNumber: 11
        }, this);
        $[32] = t14;
        $[33] = t17;
        $[34] = t18;
        $[35] = t19;
    } else {
        t19 = $[35];
    }
    const assistant = t19;
    if (!analysis) {
        let t20;
        if ($[36] !== uploader) {
            t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "analysis-empty-upload",
                children: uploader
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 928,
                columnNumber: 13
            }, this);
            $[36] = uploader;
            $[37] = t20;
        } else {
            t20 = $[37];
        }
        let t21;
        if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
            t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "analysis-empty-copy",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "✦"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 936,
                        columnNumber: 54
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Review your agreement with confidence"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 936,
                        columnNumber: 68
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Upload a legal document to see an executive summary, clause checklist, risks, and grounded Legal Assistant chat."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 936,
                        columnNumber: 114
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 936,
                columnNumber: 13
            }, this);
            $[38] = t21;
        } else {
            t21 = $[38];
        }
        let t22;
        if ($[39] !== assistant || $[40] !== t20) {
            t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "analysis-empty-layout",
                children: [
                    t20,
                    t21,
                    assistant
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 943,
                columnNumber: 13
            }, this);
            $[39] = assistant;
            $[40] = t20;
            $[41] = t22;
        } else {
            t22 = $[41];
        }
        return t22;
    }
    const t20 = "analysis-workspace";
    const t21 = "analysis-results";
    let t22;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            children: "Edit"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 956,
            columnNumber: 11
        }, this);
        $[42] = t22;
    } else {
        t22 = $[42];
    }
    let t23;
    if ($[43] !== scrollTo) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "AnalysisView[<button>.onClick]": ()=>scrollTo("executive-summary")
            }["AnalysisView[<button>.onClick]"],
            children: "Summarise"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 963,
            columnNumber: 11
        }, this);
        $[43] = scrollTo;
        $[44] = t23;
    } else {
        t23 = $[44];
    }
    let t24;
    if ($[45] !== scrollTo) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "purple",
            onClick: {
                "AnalysisView[<button>.onClick]": ()=>scrollTo("all-clauses")
            }["AnalysisView[<button>.onClick]"],
            children: "Clause Extractor"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 973,
            columnNumber: 11
        }, this);
        $[45] = scrollTo;
        $[46] = t24;
    } else {
        t24 = $[46];
    }
    let t25;
    if ($[47] !== t23 || $[48] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "analysis-toolbar",
            children: [
                t22,
                t23,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 983,
            columnNumber: 11
        }, this);
        $[47] = t23;
        $[48] = t24;
        $[49] = t25;
    } else {
        t25 = $[49];
    }
    const t26 = risks.length ? "HIGH RISK" : "REVIEWED";
    let t27;
    if ($[50] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            children: [
                "AI Executive Summary ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                    children: t26
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 993,
                    columnNumber: 36
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 993,
            columnNumber: 11
        }, this);
        $[50] = t26;
        $[51] = t27;
    } else {
        t27 = $[51];
    }
    const t28 = analysis.summary?.summary || "A summary could not be generated.";
    let t29;
    if ($[52] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: t28
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1002,
            columnNumber: 11
        }, this);
        $[52] = t28;
        $[53] = t29;
    } else {
        t29 = $[53];
    }
    let t30;
    if ($[54] !== t27 || $[55] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
            className: "executive",
            id: "executive-summary",
            children: [
                t27,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1010,
            columnNumber: 11
        }, this);
        $[54] = t27;
        $[55] = t29;
        $[56] = t30;
    } else {
        t30 = $[56];
    }
    let t31;
    if ($[57] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "review-heading",
            children: "High-Risk Clauses Requiring Attention"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1019,
            columnNumber: 11
        }, this);
        $[57] = t31;
    } else {
        t31 = $[57];
    }
    const t32 = risks.length ? risks.map(_AnalysisViewRisksMap) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "safe-card",
        children: "✓ No standard checklist gaps were detected. Review the agreement context before relying on this result."
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1024,
        columnNumber: 65
    }, this);
    let t33;
    if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "review-heading",
            id: "all-clauses",
            children: "All Clauses"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1027,
            columnNumber: 11
        }, this);
        $[58] = t33;
    } else {
        t33 = $[58];
    }
    let t34;
    if ($[59] !== found) {
        t34 = found.map(_AnalysisViewFoundMap);
        $[59] = found;
        $[60] = t34;
    } else {
        t34 = $[60];
    }
    let t35;
    if ($[61] !== missing) {
        t35 = missing.map(_AnalysisViewMissingMap);
        $[61] = missing;
        $[62] = t35;
    } else {
        t35 = $[62];
    }
    let t36;
    if ($[63] !== t34 || $[64] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "clause-grid",
            children: [
                t34,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1050,
            columnNumber: 11
        }, this);
        $[63] = t34;
        $[64] = t35;
        $[65] = t36;
    } else {
        t36 = $[65];
    }
    let t37;
    if ($[66] !== t25 || $[67] !== t30 || $[68] !== t31 || $[69] !== t32 || $[70] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: t21,
            children: [
                t25,
                t30,
                t31,
                t32,
                t33,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1059,
            columnNumber: 11
        }, this);
        $[66] = t25;
        $[67] = t30;
        $[68] = t31;
        $[69] = t32;
        $[70] = t36;
        $[71] = t37;
    } else {
        t37 = $[71];
    }
    let t38;
    if ($[72] !== analysis.document_name) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
            children: [
                "▤ ",
                analysis.document_name
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1071,
            columnNumber: 11
        }, this);
        $[72] = analysis.document_name;
        $[73] = t38;
    } else {
        t38 = $[73];
    }
    const t39 = analysis.classification?.document_type;
    let t40;
    if ($[74] !== t39) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: t39
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1080,
            columnNumber: 11
        }, this);
        $[74] = t39;
        $[75] = t40;
    } else {
        t40 = $[75];
    }
    let t41;
    if ($[76] !== analysis.word_count) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
            children: [
                analysis.word_count,
                " words · Analysis ready"
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1088,
            columnNumber: 11
        }, this);
        $[76] = analysis.word_count;
        $[77] = t41;
    } else {
        t41 = $[77];
    }
    let t42;
    if ($[78] !== t38 || $[79] !== t40 || $[80] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "uploaded-card",
            children: [
                t38,
                t40,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1096,
            columnNumber: 11
        }, this);
        $[78] = t38;
        $[79] = t40;
        $[80] = t41;
        $[81] = t42;
    } else {
        t42 = $[81];
    }
    let t43;
    if ($[82] === Symbol.for("react.memo_cache_sentinel")) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "section-label",
            children: "RISK BREAKDOWN"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1106,
            columnNumber: 11
        }, this);
        $[82] = t43;
    } else {
        t43 = $[82];
    }
    let t44;
    if ($[83] !== risks.length) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
            children: risks.length
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1113,
            columnNumber: 11
        }, this);
        $[83] = risks.length;
        $[84] = t44;
    } else {
        t44 = $[84];
    }
    let t45;
    if ($[85] === Symbol.for("react.memo_cache_sentinel")) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "High"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1121,
            columnNumber: 11
        }, this);
        $[85] = t45;
    } else {
        t45 = $[85];
    }
    let t46;
    if ($[86] !== t44) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t44,
                t45
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1128,
            columnNumber: 11
        }, this);
        $[86] = t44;
        $[87] = t46;
    } else {
        t46 = $[87];
    }
    const t47 = Math.min(found.length, 3);
    let t48;
    if ($[88] !== t47) {
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
            children: t47
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1137,
            columnNumber: 11
        }, this);
        $[88] = t47;
        $[89] = t48;
    } else {
        t48 = $[89];
    }
    let t49;
    if ($[90] === Symbol.for("react.memo_cache_sentinel")) {
        t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Medium"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1145,
            columnNumber: 11
        }, this);
        $[90] = t49;
    } else {
        t49 = $[90];
    }
    let t50;
    if ($[91] !== t48) {
        t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t48,
                t49
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1152,
            columnNumber: 11
        }, this);
        $[91] = t48;
        $[92] = t50;
    } else {
        t50 = $[92];
    }
    const t51 = Math.max(found.length - 3, 0);
    let t52;
    if ($[93] !== t51) {
        t52 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
            children: t51
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1161,
            columnNumber: 11
        }, this);
        $[93] = t51;
        $[94] = t52;
    } else {
        t52 = $[94];
    }
    let t53;
    if ($[95] === Symbol.for("react.memo_cache_sentinel")) {
        t53 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Low"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1169,
            columnNumber: 11
        }, this);
        $[95] = t53;
    } else {
        t53 = $[95];
    }
    let t54;
    if ($[96] !== t52) {
        t54 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t52,
                t53
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1176,
            columnNumber: 11
        }, this);
        $[96] = t52;
        $[97] = t54;
    } else {
        t54 = $[97];
    }
    let t55;
    if ($[98] !== t46 || $[99] !== t50 || $[100] !== t54) {
        t55 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "risk-counts",
            children: [
                t46,
                t50,
                t54
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1184,
            columnNumber: 11
        }, this);
        $[98] = t46;
        $[99] = t50;
        $[100] = t54;
        $[101] = t55;
    } else {
        t55 = $[101];
    }
    let t56;
    if ($[102] === Symbol.for("react.memo_cache_sentinel")) {
        t56 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "section-label",
            children: "AGREEMENT DETAILS"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1194,
            columnNumber: 11
        }, this);
        $[102] = t56;
    } else {
        t56 = $[102];
    }
    const t57 = analysis.classification?.document_type ?? "Legal document";
    let t58;
    if ($[103] !== t57) {
        t58 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                "Document type ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                    children: t57
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 1202,
                    columnNumber: 31
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1202,
            columnNumber: 11
        }, this);
        $[103] = t57;
        $[104] = t58;
    } else {
        t58 = $[104];
    }
    let t59;
    if ($[105] !== analysis.word_count) {
        t59 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                "Word count ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                    children: analysis.word_count
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 1210,
                    columnNumber: 28
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1210,
            columnNumber: 11
        }, this);
        $[105] = analysis.word_count;
        $[106] = t59;
    } else {
        t59 = $[106];
    }
    let t60;
    if ($[107] !== found.length) {
        t60 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: [
                "Detected clauses ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                    children: found.length
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 1218,
                    columnNumber: 34
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1218,
            columnNumber: 11
        }, this);
        $[107] = found.length;
        $[108] = t60;
    } else {
        t60 = $[108];
    }
    let t61;
    if ($[109] !== t58 || $[110] !== t59 || $[111] !== t60) {
        t61 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "agreement-meta",
            children: [
                t58,
                t59,
                t60
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1226,
            columnNumber: 11
        }, this);
        $[109] = t58;
        $[110] = t59;
        $[111] = t60;
        $[112] = t61;
    } else {
        t61 = $[112];
    }
    let t62;
    if ($[113] !== assistant || $[114] !== t42 || $[115] !== t55 || $[116] !== t61 || $[117] !== uploader) {
        t62 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: "analysis-side-stack",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "analysis-detail-panel",
                children: [
                    uploader,
                    t42,
                    t43,
                    t55,
                    assistant,
                    t56,
                    t61
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1236,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1236,
            columnNumber: 11
        }, this);
        $[113] = assistant;
        $[114] = t42;
        $[115] = t55;
        $[116] = t61;
        $[117] = uploader;
        $[118] = t62;
    } else {
        t62 = $[118];
    }
    let t63;
    if ($[119] !== t37 || $[120] !== t62) {
        t63 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t20,
            children: [
                t37,
                t62
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1248,
            columnNumber: 11
        }, this);
        $[119] = t37;
        $[120] = t62;
        $[121] = t63;
    } else {
        t63 = $[121];
    }
    return t63;
}
_s2(AnalysisView, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c3 = AnalysisView;
function _AnalysisViewMissingMap(clause_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "clause-card missing-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "⚠ ",
                    clause_0,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "NOT FOUND"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1258,
                        columnNumber: 87
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1258,
                columnNumber: 71
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "This clause was not detected by the standard legal checklist."
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1258,
                columnNumber: 110
            }, this)
        ]
    }, clause_0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1258,
        columnNumber: 10
    }, this);
}
function _AnalysisViewFoundMap(clause) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "clause-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "▤ ",
                    clause,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "low",
                        children: "PRESENT"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1261,
                        columnNumber: 70
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1261,
                columnNumber: 56
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "This clause was detected by the document analyzer. Ask the Legal Assistant for an explanation or source text."
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1261,
                columnNumber: 107
            }, this)
        ]
    }, clause, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1261,
        columnNumber: 10
    }, this);
}
function _AnalysisViewRisksMap(risk) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "risk-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: [
                    "⚠ ",
                    risk,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "REVIEW"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1264,
                        columnNumber: 64
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Standard checklist"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1264,
                        columnNumber: 79
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1264,
                columnNumber: 52
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "This standard legal protection was not detected in the uploaded agreement. Review whether it is needed for the parties, commercial terms, and governing law."
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1264,
                columnNumber: 117
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: [
                    "⚠ Missing or unclear ",
                    risk.toLowerCase(),
                    " may create avoidable contractual risk."
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1264,
                columnNumber: 280
            }, this)
        ]
    }, risk, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1264,
        columnNumber: 10
    }, this);
}
function _AnalysisViewMessagesMap(message, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChatMessage, {
        message: message
    }, `${message.role}-${index}-${message.content}`, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1267,
        columnNumber: 10
    }, this);
}
function _AnalysisViewScrollTo(id) {
    return document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
    });
}
function ChatMessage(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { message } = t0;
    const t1 = `message ${message.role}`;
    let t2;
    if ($[1] !== message.content || $[2] !== message.role) {
        t2 = message.role === "assistant" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TypingMarkdown, {
            content: message.content
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1288,
            columnNumber: 41
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarkdownContent, {
            content: message.content
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1288,
            columnNumber: 88
        }, this);
        $[1] = message.content;
        $[2] = message.role;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== message.sources) {
        t3 = message.sources?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
            children: [
                "Sources: ",
                message.sources.map(_ChatMessageMessageSourcesMap).join(", ")
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1297,
            columnNumber: 36
        }, this) : null;
        $[4] = message.sources;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== t1 || $[7] !== t2 || $[8] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1305,
            columnNumber: 10
        }, this);
        $[6] = t1;
        $[7] = t2;
        $[8] = t3;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    return t4;
}
_c4 = ChatMessage;
function _ChatMessageMessageSourcesMap(source) {
    return `chunk ${source.chunk}`;
}
function TypingIndicator() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "message assistant typing-indicator",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "spinner"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 1328,
                    columnNumber: 62
                }, this),
                " Reviewing the document..."
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1328,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c5 = TypingIndicator;
function TypingMarkdown(t0) {
    _s3();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { content } = t0;
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t1;
    let t2;
    if ($[1] !== content) {
        t1 = ({
            "TypingMarkdown[useEffect()]": ()=>{
                let index = 0;
                const timer = window.setInterval({
                    "TypingMarkdown[useEffect() > window.setInterval()]": ()=>{
                        index = Math.min(index + 3, content.length);
                        setVisible(content.slice(0, index));
                        if (index >= content.length) {
                            window.clearInterval(timer);
                        }
                    }
                }["TypingMarkdown[useEffect() > window.setInterval()]"], 12);
                return ()=>window.clearInterval(timer);
            }
        })["TypingMarkdown[useEffect()]"];
        t2 = [
            content
        ];
        $[1] = content;
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[4] !== visible) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarkdownContent, {
            content: visible
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1376,
            columnNumber: 10
        }, this);
        $[4] = visible;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    return t3;
}
_s3(TypingMarkdown, "Kr5jHcbtdkhUcHjWYrUfzw1YZuA=");
_c6 = TypingMarkdown;
function MarkdownContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { content } = t0;
    let t1;
    if ($[1] !== content) {
        t1 = content.split("```").map(_MarkdownContentAnonymous);
        $[1] = content;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "message-markdown",
            children: t1
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1405,
            columnNumber: 10
        }, this);
        $[3] = t1;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    return t2;
}
_c7 = MarkdownContent;
function _MarkdownContentAnonymous(block, blockIndex) {
    return blockIndex % 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
            children: block.replace(/^\w*\n/, "")
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1414,
            columnNumber: 49
        }, this)
    }, blockIndex, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1414,
        columnNumber: 27
    }, this) : block.split("\n").map({
        "MarkdownContent[(anonymous)() > (anonymous)()]": (line, lineIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MarkdownLine, {
                line: line
            }, `${blockIndex}-${lineIndex}`, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1415,
                columnNumber: 76
            }, this)
    }["MarkdownContent[(anonymous)() > (anonymous)()]"]);
}
function MarkdownLine(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { line } = t0;
    let t1;
    if ($[1] !== line) {
        t1 = Symbol.for("react.early_return_sentinel");
        bb0: {
            const heading = line.match(/^(#{1,3})\s+(.+)$/);
            if (heading) {
                t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                    className: "markdown-heading",
                    children: inlineMarkdown(heading[2])
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 1435,
                    columnNumber: 14
                }, this);
                break bb0;
            }
        }
        $[1] = line;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    if (t1 !== Symbol.for("react.early_return_sentinel")) {
        return t1;
    }
    if (/^[-*]\s+/.test(line)) {
        let t2;
        if ($[3] !== line) {
            t2 = inlineMarkdown(line.replace(/^[-*]\s+/, ""));
            $[3] = line;
            $[4] = t2;
        } else {
            t2 = $[4];
        }
        let t3;
        if ($[5] !== t2) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "markdown-list",
                children: [
                    "• ",
                    t2
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1458,
                columnNumber: 12
            }, this);
            $[5] = t2;
            $[6] = t3;
        } else {
            t3 = $[6];
        }
        return t3;
    }
    let t2;
    if ($[7] !== line) {
        t2 = inlineMarkdown(line);
        $[7] = line;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    let t3;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1476,
            columnNumber: 10
        }, this);
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[10] !== t2) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t2,
                t3
            ]
        }, void 0, true);
        $[10] = t2;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    return t4;
}
_c8 = MarkdownLine;
function inlineMarkdown(value) {
    return value.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part, index)=>{
        if (part.startsWith("**") && part.endsWith("**")) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            children: part.slice(2, -2)
        }, index, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1493,
            columnNumber: 62
        }, this);
        if (part.startsWith("`") && part.endsWith("`")) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
            children: part.slice(1, -1)
        }, index, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1494,
            columnNumber: 60
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: part
        }, index, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1495,
            columnNumber: 12
        }, this);
    });
}
function suggestedQuestions(messages) {
    const latest = [
        ...messages
    ].reverse().find((message)=>message.role === "assistant")?.content.toLowerCase() ?? "";
    if (latest.includes("notice")) return [
        "Who must give notice?",
        "Explain the termination clause.",
        "What happens after notice is given?"
    ];
    if (latest.includes("confidential")) return [
        "Who is the disclosing party?",
        "How long does confidentiality last?",
        "Explain this clause simply."
    ];
    if (latest.includes("risk")) return [
        "Which risk is most important?",
        "How can this agreement be improved?",
        "What clauses are missing?"
    ];
    return DEFAULT_PROMPTS;
}
function History(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { activities, open, clear } = t0;
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            children: "Activity history"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1521,
            columnNumber: 10
        }, this);
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Uploads, assistant questions, and agreement generations are saved in this browser."
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1522,
            columnNumber: 10
        }, this);
        $[1] = t1;
        $[2] = t2;
    } else {
        t1 = $[1];
        t2 = $[2];
    }
    let t3;
    if ($[3] !== open) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "purple",
            onClick: open,
            children: "Open Legal Assistant"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1531,
            columnNumber: 10
        }, this);
        $[3] = open;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== activities.length || $[6] !== clear) {
        t4 = activities.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "outline clear-history",
            onClick: clear,
            children: "Clear history"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1539,
            columnNumber: 35
        }, this);
        $[5] = activities.length;
        $[6] = clear;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== t3 || $[9] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t1,
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1548,
            columnNumber: 10
        }, this);
        $[8] = t3;
        $[9] = t4;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== activities) {
        t6 = activities.length ? activities.map(_HistoryActivitiesMap) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "empty-state",
            children: "Upload a document, ask a question, or generate an agreement. Your activity will appear here."
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1557,
            columnNumber: 70
        }, this);
        $[11] = activities;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            children: t6
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1565,
            columnNumber: 10
        }, this);
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== t5 || $[16] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "history-view",
            children: [
                t5,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1573,
            columnNumber: 10
        }, this);
        $[15] = t5;
        $[16] = t7;
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    return t8;
}
_c9 = History;
function _HistoryActivitiesMap(item, index) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: item.label
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1583,
                columnNumber: 31
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: item.detail
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1583,
                columnNumber: 50
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: item.at
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1583,
                columnNumber: 70
            }, this)
        ]
    }, index, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1583,
        columnNumber: 10
    }, this);
}
function Generator(t0) {
    _s4();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(39);
    if ($[0] !== "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35") {
        for(let $i = 0; $i < 39; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8e66a0816902bd1b0b82b01c5724f774c1aa00dcfb4c282cf462d9d982c7be35";
    }
    const { template, details, setDetails, create, busy, back } = t0;
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    if ($[1] !== back || $[2] !== create || $[3] !== details || $[4] !== setDetails || $[5] !== step || $[6] !== template.id) {
        const partyFields = {
            rental: [
                [
                    "party_one",
                    "Landlord full name",
                    "e.g. Rajesh Kumar Gupta"
                ],
                [
                    "party_two",
                    "Tenant full name",
                    "e.g. Priya Nair"
                ],
                [
                    "subject",
                    "Property address",
                    "Full address including city and PIN"
                ]
            ],
            loan: [
                [
                    "party_one",
                    "Lender full name",
                    "Person or organisation lending money"
                ],
                [
                    "party_two",
                    "Borrower full name",
                    "Person or organisation borrowing money"
                ],
                [
                    "subject",
                    "Loan purpose / security",
                    "Purpose of loan or security details"
                ]
            ],
            nda: [
                [
                    "party_one",
                    "Disclosing party name",
                    "Party sharing confidential information"
                ],
                [
                    "party_two",
                    "Receiving party name",
                    "Party receiving confidential information"
                ],
                [
                    "subject",
                    "Purpose of disclosure",
                    "Why confidential information will be shared"
                ]
            ],
            employment: [
                [
                    "party_one",
                    "Employer name",
                    "Company or employer legal name"
                ],
                [
                    "party_two",
                    "Employee full name",
                    "Employee legal name"
                ],
                [
                    "subject",
                    "Role / job title",
                    "e.g. Software Engineer"
                ]
            ],
            service: [
                [
                    "party_one",
                    "Client name",
                    "Client legal name"
                ],
                [
                    "party_two",
                    "Service provider name",
                    "Consultant or provider legal name"
                ],
                [
                    "subject",
                    "Scope of services",
                    "Services and key deliverables"
                ]
            ],
            partnership: [
                [
                    "party_one",
                    "First partner full name",
                    "First partner legal name"
                ],
                [
                    "party_two",
                    "Second partner full name",
                    "Second partner legal name"
                ],
                [
                    "subject",
                    "Firm name / business purpose",
                    "Partnership name and business activity"
                ]
            ]
        };
        const amountLabel = {
            rental: "Monthly rent (INR)",
            loan: "Loan principal amount (INR)",
            employment: "Monthly salary / compensation (INR)",
            service: "Service fee / consideration (INR)",
            partnership: "Capital contribution (INR)",
            nda: "Consideration, if any (INR)"
        };
        const groups = [
            partyFields[template.id] ?? partyFields.nda,
            [
                [
                    "amount",
                    amountLabel[template.id] ?? "Amount / consideration (INR)",
                    "Enter amount"
                ],
                [
                    "deposit",
                    template.id === "rental" ? "Security deposit (INR)" : "Additional commercial terms (optional)",
                    "Optional"
                ],
                [
                    "start_date",
                    "Agreement start date",
                    "dd-mm-yyyy"
                ],
                [
                    "duration",
                    template.id === "loan" ? "Repayment term" : "Agreement duration",
                    "e.g. 12 months"
                ]
            ],
            [
                [
                    "governing_state",
                    "Governing state",
                    "e.g. Maharashtra"
                ],
                [
                    "notice_period",
                    "Notice period for termination",
                    "e.g. 30 days"
                ]
            ]
        ];
        let t7;
        if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
            t7 = [
                "Party Details",
                "Agreement Terms",
                "Jurisdiction & Signatures"
            ];
            $[13] = t7;
        } else {
            t7 = $[13];
        }
        const labels = t7;
        t1 = "generator-form step-form";
        t2 = create;
        if ($[14] !== back) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "back",
                onClick: back,
                children: "← Templates"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1637,
                columnNumber: 12
            }, this);
            $[14] = back;
            $[15] = t3;
        } else {
            t3 = $[15];
        }
        if ($[16] !== step) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "steps",
                children: labels.map({
                    "Generator[labels.map()]": (label, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: index === step ? "step on" : index < step ? "step done" : "step",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: index < step ? "OK" : index + 1
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 1645,
                                    columnNumber: 150
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 1645,
                                    columnNumber: 196
                                }, this)
                            ]
                        }, label, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 1645,
                            columnNumber: 56
                        }, this)
                }["Generator[labels.map()]"])
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1644,
                columnNumber: 12
            }, this);
            $[16] = step;
            $[17] = t4;
        } else {
            t4 = $[17];
        }
        const t8 = labels[step];
        if ($[18] !== t8) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: t8
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1654,
                columnNumber: 12
            }, this);
            $[18] = t8;
            $[19] = t5;
        } else {
            t5 = $[19];
        }
        let t9;
        if ($[20] !== details || $[21] !== setDetails) {
            t9 = ({
                "Generator[(anonymous)()]": (t10)=>{
                    const [key, label_0, placeholder] = t10;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            label_0,
                            key !== "deposit" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: " *"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1665,
                                columnNumber: 66
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: key === "start_date" ? "date" : "text",
                                required: key !== "deposit",
                                placeholder: placeholder,
                                value: details[key] ?? "",
                                onChange: {
                                    "Generator[(anonymous)() > <input>.onChange]": (event)=>setDetails({
                                            ...details,
                                            [key]: event.target.value
                                        })
                                }["Generator[(anonymous)() > <input>.onChange]"]
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1665,
                                columnNumber: 76
                            }, this)
                        ]
                    }, key, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1665,
                        columnNumber: 18
                    }, this);
                }
            })["Generator[(anonymous)()]"];
            $[20] = details;
            $[21] = setDetails;
            $[22] = t9;
        } else {
            t9 = $[22];
        }
        t6 = groups[step].map(t9);
        $[1] = back;
        $[2] = create;
        $[3] = details;
        $[4] = setDetails;
        $[5] = step;
        $[6] = template.id;
        $[7] = t1;
        $[8] = t2;
        $[9] = t3;
        $[10] = t4;
        $[11] = t5;
        $[12] = t6;
    } else {
        t1 = $[7];
        t2 = $[8];
        t3 = $[9];
        t4 = $[10];
        t5 = $[11];
        t6 = $[12];
    }
    let t7;
    if ($[23] !== step) {
        t7 = step > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "outline",
            onClick: {
                "Generator[<button>.onClick]": ()=>setStep(step - 1)
            }["Generator[<button>.onClick]"],
            children: "‹ Back"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1702,
            columnNumber: 22
        }, this);
        $[23] = step;
        $[24] = t7;
    } else {
        t7 = $[24];
    }
    let t8;
    if ($[25] !== busy || $[26] !== step) {
        t8 = step < 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "purple",
            onClick: {
                "Generator[<button>.onClick]": ()=>setStep(step + 1)
            }["Generator[<button>.onClick]"],
            children: "Next ›"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1712,
            columnNumber: 21
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "purple",
            disabled: busy,
            children: busy ? "Generating with Groq..." : "Generate Agreement"
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1714,
            columnNumber: 57
        }, this);
        $[25] = busy;
        $[26] = step;
        $[27] = t8;
    } else {
        t8 = $[27];
    }
    let t9;
    if ($[28] !== t7 || $[29] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
            children: [
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1723,
            columnNumber: 10
        }, this);
        $[28] = t7;
        $[29] = t8;
        $[30] = t9;
    } else {
        t9 = $[30];
    }
    let t10;
    if ($[31] !== t1 || $[32] !== t2 || $[33] !== t3 || $[34] !== t4 || $[35] !== t5 || $[36] !== t6 || $[37] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            className: t1,
            onSubmit: t2,
            children: [
                t3,
                t4,
                t5,
                t6,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 1732,
            columnNumber: 11
        }, this);
        $[31] = t1;
        $[32] = t2;
        $[33] = t3;
        $[34] = t4;
        $[35] = t5;
        $[36] = t6;
        $[37] = t9;
        $[38] = t10;
    } else {
        t10 = $[38];
    }
    return t10;
}
_s4(Generator, "5L63dQvunH1XgKOLcNNkxeDh1IM=");
_c10 = Generator;
function Generated({ generated, back }) {
    _s5();
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(generated.content);
    const [url, setUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(generated.download_url);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    async function save() {
        setSaving(true);
        try {
            const response = await fetch(`${API}/templates/save-edits`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    filename: generated.filename,
                    title: generated.template.name,
                    content
                })
            });
            const data = await response.json();
            if (response.ok) setUrl(data.download_url);
        } finally{
            setSaving(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "generated",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ai-badge",
                        children: generated.used_ai ? "Generated with Groq" : "Template fallback"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1782,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "purple",
                        onClick: save,
                        disabled: saving,
                        children: saving ? "Saving..." : "Save edits to DOCX"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1782,
                        columnNumber: 143
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "purple download",
                        href: `${API}${url}`,
                        children: "Download DOCX"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1782,
                        columnNumber: 257
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "outline",
                        onClick: back,
                        children: "Edit details & regenerate"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1782,
                        columnNumber: 327
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1782,
                columnNumber: 37
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                className: "agreement-editor",
                value: content,
                onChange: (event)=>setContent(event.target.value)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 1782,
                columnNumber: 412
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 1782,
        columnNumber: 10
    }, this);
}
_s5(Generated, "qAelnMguFmCG/o4uFKcCoc8cUjs=");
_c11 = Generated;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "Home");
__turbopack_context__.k.register(_c1, "ManualDocumentEditor");
__turbopack_context__.k.register(_c2, "LegacyAnalysisView");
__turbopack_context__.k.register(_c3, "AnalysisView");
__turbopack_context__.k.register(_c4, "ChatMessage");
__turbopack_context__.k.register(_c5, "TypingIndicator");
__turbopack_context__.k.register(_c6, "TypingMarkdown");
__turbopack_context__.k.register(_c7, "MarkdownContent");
__turbopack_context__.k.register(_c8, "MarkdownLine");
__turbopack_context__.k.register(_c9, "History");
__turbopack_context__.k.register(_c10, "Generator");
__turbopack_context__.k.register(_c11, "Generated");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_page_tsx_1s_43kl._.js.map
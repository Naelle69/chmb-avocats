import React, { useEffect, useMemo, useRef, useState } from "react";
import { MessageSquare, Send, ChevronDown } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

type SubjectOption = { value: string; label: string };

const SUBJECT_OPTIONS: SubjectOption[] = [
  { value: "etrangers", label: "Droit des étrangers" },
  { value: "immobilier", label: "Droit immobilier" },
  { value: "famille", label: "Droit de la famille" },
  { value: "social", label: "Droit social" },
  { value: "penal", label: "Droit pénal général & des affaires" },
  { value: "societes", label: "Droit des sociétés & contrats (France / OHADA)" },
  { value: "informatique", label: "Droit de l’informatique (RGPD / IT)" },
  { value: "autre", label: "Autre demande" },
];

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

type ContactPayload = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consentRgpd: boolean;
};

type ApiError = Record<string, string[]>;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function normalizeApiErrors(data: unknown): { message?: string; errors: ApiError } {
  const out: ApiError = {};
  let msg: string | undefined;

  if (!isRecord(data)) return { errors: out };

  const message = data["message"];
  const detail = data["detail"];
  const errors = data["errors"];

  if (typeof message === "string") msg = message;
  else if (typeof detail === "string") msg = detail;

  if (isRecord(errors)) {
    for (const [k, v] of Object.entries(errors)) {
      if (Array.isArray(v)) {
        out[k] = v.filter((x): x is string => typeof x === "string");
      }
    }
  }

  return { message: msg, errors: out };
}

const FieldLabel: React.FC<{ label: string; hasError?: boolean }> = ({ label, hasError }) => (
  <span className="inline-flex items-center gap-1">
    {label}
    {hasError ? <span className="text-red-600 font-bold">*</span> : null}
  </span>
);

const ContactFormPanel: React.FC = () => {
  const { settings } = useAccessibility();

  const [form, setForm] = useState<ContactPayload>({
    fullName: "",
    email: "",
    phone: "",
    subject: "etrangers",
    message: "",
    consentRgpd: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [flash, setFlash] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [errors, setErrors] = useState<ApiError>({});

  const [isSubjectOpen, setIsSubjectOpen] = useState(false);
  const subjectRef = useRef<HTMLDivElement | null>(null);

  const panelBg = settings.darkMode ? "bg-[#0a1930]" : "bg-white";
  const panelBorder = settings.darkMode ? "border-white/5" : "border-gray-100";

  const inputBg = settings.darkMode ? "bg-[#081120]" : "bg-gray-50";
  const inputBorder = settings.darkMode ? "border-white/10" : "border-gray-200";
  const inputText = settings.darkMode ? "text-white" : "text-gray-900";
  const selectText = settings.darkMode ? "text-gray-300" : "text-gray-700";
  const labelText = "text-gray-500";
  const rgpdText = settings.darkMode ? "text-gray-400" : "text-gray-500";

  const selectedSubject = useMemo(
    () => SUBJECT_OPTIONS.find((o) => o.value === form.subject) ?? SUBJECT_OPTIONS[0],
    [form.subject]
  );

  const fieldError = (key: keyof ContactPayload) => {
    const v = errors[String(key)];
    return Array.isArray(v) && v.length ? v[0] : null;
  };

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!subjectRef.current) return;
      if (!subjectRef.current.contains(e.target as Node)) setIsSubjectOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSubjectOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);
      setFlash(null);
      setErrors({});

      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = res.headers.get("content-type") ?? "";
      const rawText = await res.text();
      const data: unknown =
        contentType.includes("application/json") && rawText ? JSON.parse(rawText) : null;

      if (!res.ok) {
        const { message, errors: fieldErrors } = normalizeApiErrors(data);
        setFlash({ type: "error", text: message ?? "Veuillez corriger les erreurs." });
        setErrors(fieldErrors);
        return;
      }

      setFlash({
        type: "success",
        text: "Votre message a bien été envoyé. Nous vous recontacterons dans les meilleurs délais.",
      });

      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: "etrangers",
        message: "",
        consentRgpd: false,
      });
      } catch (err: unknown) {
        console.error("CONTACT SUBMIT FAILED", err);
        setFlash({ type: "error", text: "Impossible d’envoyer le message. Vérifiez votre connexion et réessayez." });
      } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`lg:col-span-2 ${panelBg} p-5 md:p-8 shadow-xl border ${panelBorder}`}>
      <h2
        className={`text-xl font-bold serif mb-8 border-b border-[#cb9966] pb-2 flex items-center gap-3 ${
          settings.darkMode ? "text-white" : "text-[#081120]"
        }`}
      >
        <MessageSquare className="text-[#cb9966]" /> Formulaire de contact
      </h2>

      {/* FLASH */}
      {flash && (
        <div
          className={[
            "mb-6 px-4 py-3 font-bold text-xs uppercase tracking-widest text-white",
            flash.type === "success" ? "bg-[#cb9966]" : "bg-red-600",
          ].join(" ")}
        >
          {flash.text}
        </div>
      )}

      <form className="space-y-8" onSubmit={submit}>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className={`text-xs font-bold uppercase tracking-widest ${labelText}`}>
              <FieldLabel label="Nom complet" hasError={!!fieldError("fullName")} />
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              className={`w-full ${inputBg} border-b ${inputBorder} py-4 px-2 focus:border-[#cb9966] outline-none transition-all ${inputText}`}
              placeholder="Ex: Jean Dupont"
              required
            />
            {fieldError("fullName") && <p className="text-xs text-red-600">{fieldError("fullName")}</p>}
          </div>

          <div className="space-y-2">
            <label className={`text-xs font-bold uppercase tracking-widest ${labelText}`}>
              <FieldLabel label="Email" hasError={!!fieldError("email")} />
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className={`w-full ${inputBg} border-b ${inputBorder} py-4 px-2 focus:border-[#cb9966] outline-none transition-all ${inputText}`}
              placeholder="jean@exemple.com"
              required
            />
            {fieldError("email") && <p className="text-xs text-red-600">{fieldError("email")}</p>}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Custom Select */}
          <div className="space-y-2" ref={subjectRef}>
            <label className={`text-xs font-bold uppercase tracking-widest ${labelText}`}>
              <FieldLabel label="Sujet" hasError={!!fieldError("subject")} />
            </label>

            <button
              type="button"
              onClick={() => setIsSubjectOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={isSubjectOpen}
              className={`w-full ${inputBg} border-b ${inputBorder} py-4 px-2 flex items-center justify-between gap-4 ${selectText}`}
            >
              <span className="truncate">{selectedSubject.label}</span>
              <ChevronDown size={18} className={`shrink-0 transition-transform ${isSubjectOpen ? "rotate-180" : ""}`} />
            </button>

            {isSubjectOpen && (
              <div
                role="listbox"
                className={`mt-2 border ${panelBorder} shadow-2xl ${
                  settings.darkMode ? "bg-[#081120]" : "bg-white"
                }`}
              >
                {SUBJECT_OPTIONS.map((opt) => {
                  const isSelected = opt.value === form.subject;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setForm((p) => ({ ...p, subject: opt.value }));
                        setIsSubjectOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 text-sm transition-colors
                        ${isSelected ? "bg-[#cb9966] text-white" : ""}
                        ${!isSelected ? "hover:bg-[#cb9966] hover:text-white" : ""}
                        ${settings.darkMode ? "text-gray-200" : "text-gray-700"}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}

            {fieldError("subject") && <p className="text-xs text-red-600">{fieldError("subject")}</p>}
          </div>

          <div className="space-y-2">
            <label className={`text-xs font-bold uppercase tracking-widest ${labelText}`}>
              Téléphone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className={`w-full ${inputBg} border-b ${inputBorder} py-4 px-2 focus:border-[#cb9966] outline-none transition-all ${inputText}`}
              placeholder="+33 6 ..."
            />
            {fieldError("phone") && <p className="text-xs text-red-600">{fieldError("phone")}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className={`text-xs font-bold uppercase tracking-widest ${labelText}`}>
            <FieldLabel label="Votre message" hasError={!!fieldError("message")} />
          </label>
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className={`w-full ${inputBg} border-b ${inputBorder} py-4 px-2 focus:border-[#cb9966] outline-none transition-all ${inputText} resize-none`}
            placeholder="Décrivez brièvement votre situation..."
            required
          />
          {fieldError("message") && <p className="text-xs text-red-600">{fieldError("message")}</p>}
        </div>

        <div className="flex items-start gap-4 py-4">
          <input
            type="checkbox"
            id="rgpd"
            className="mt-1 accent-[#cb9966]"
            checked={form.consentRgpd}
            onChange={(e) => setForm((p) => ({ ...p, consentRgpd: e.target.checked }))}
          />
          <label htmlFor="rgpd" className={`text-sm ${rgpdText}`}>
            <FieldLabel label="J’accepte le traitement de mes données (RGPD)" hasError={!!fieldError("consentRgpd")} />
            <span className="block mt-1">
              conformément à la politique de confidentialité du cabinet.
            </span>
          </label>
        </div>
        {fieldError("consentRgpd") && <p className="text-xs text-red-600 -mt-4">{fieldError("consentRgpd")}</p>}

        <button
          type="submit"
          disabled={submitting}
          className={[
            "bg-[#cb9966] hover:bg-[#b38859] text-white text-sm px-12 py-5 font-bold tracking-[0.2em] uppercase transition-all shadow-xl flex items-center justify-center gap-3 w-full sm:w-auto",
            submitting ? "opacity-70 cursor-not-allowed" : "",
          ].join(" ")}
        >
          {submitting ? "Envoi…" : "Envoyer le message"} <Send size={12} />
        </button>
      </form>
    </div>
  );
};

export default ContactFormPanel;

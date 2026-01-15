import React, { useEffect, useMemo, useState } from "react";
import type { TestimonialAuthorType, TestimonialCreatePayload } from "../../../types/TestimoniaI";
import { useAccessibility } from "../../common/accessibility/use-accessibility";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export type TestimonialModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

const clampRating = (n: number) => Math.max(1, Math.min(5, n));

const EMPTY_FORM: TestimonialCreatePayload = {
  firstName: "",
  lastName: "",
  nickname: "",
  authorType: "individual",
  companyName: null,
  rating: 5,
  message: "",
};

const TestimonialModal: React.FC<TestimonialModalProps> = ({ open, onClose, onSuccess }) => {
  const { settings } = useAccessibility();
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<TestimonialCreatePayload>({ ...EMPTY_FORM });

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setSubmitting(false);
    setForm({ ...EMPTY_FORM });
  }, [open]);

  const isCompany = form.authorType === "company";

  const payload = useMemo<TestimonialCreatePayload>(() => {
    return {
      ...form,
      companyName: isCompany
        ? form.companyName?.trim()
          ? form.companyName.trim()
          : null
        : null,
      rating: clampRating(form.rating),
    };
  }, [form, isCompany]);

  const closeAll = () => {
    setSent(false);
    setSubmitting(false);
    onClose();
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/api/testimonials`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`API submit: ${res.status}`);

      setSent(true);
      onSuccess?.();
    } catch {
      setSent(false);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white max-w-lg w-full p-8 relative">
        <button onClick={closeAll} className="absolute top-3 right-3 text-[#cb9966]" aria-label="Fermer">
          ✕ 
        </button>

        {sent ? (
          <div className="text-center">
            <p className="font-semibold text-white bg-[#cb9966]/40 p-3">
              Merci. Votre avis a bien été envoyé et est en attente de vérification.
            </p>
            <button
              onClick={closeAll}
              className="bg-[#cb9966] hover:bg-[#b38859] text-white px-6 py-3 font-bold text-xs uppercase tracking-widest mt-6"
            >
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <h3 className={`text-xl font-bold serif mb-3 md:mb-4 border-b border-[#cb9966] pb-2 ${titleColor}`}>Laisser un avis</h3>

            <p className="text-md text-gray-600 font-medium mb-4">
              Votre avis sera publié après validation par l’administratrice.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                required
                value={form.firstName}
                placeholder="Prénom"
                className="border px-3 py-2 w-full text-gray-500"
                onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
              />
              <input
                required
                value={form.lastName}
                placeholder="Nom"
                className="border px-3 py-2 w-full text-gray-500"
                onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
              />
            </div>

            <input
              required
              value={form.nickname}
              placeholder="Nom affiché / Surnom"
              className="border px-3 py-2 w-full text-gray-500"
              onChange={(e) => setForm((p) => ({ ...p, nickname: e.target.value }))}
            />

            <select
              value={form.authorType}
              className="border px-3 py-2 w-full text-gray-500"
              onChange={(e) =>
                setForm((p) => ({ ...p, authorType: e.target.value as TestimonialAuthorType }))
              }
            >
              <option value="individual">Particulier</option>
              <option value="company">Entreprise</option>
            </select>

            {isCompany && (
              <input
                value={form.companyName ?? ""}
                placeholder="Nom de l’entreprise"
                className="border px-3 py-2 w-full text-gray-500"
                onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))}
              />
            )}

            <textarea
              required
              value={form.message}
              placeholder="Votre avis"
              className="border px-3 py-2 w-full min-h-30 text-gray-500"
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            />

            <select
              value={String(form.rating)}
              className="border px-3 py-2 w-full text-gray-500"
              onChange={(e) => setForm((p) => ({ ...p, rating: Number(e.target.value) }))}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} étoile{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>

            <button
              disabled={submitting}
              className={[
                "bg-[#cb9966] hover:bg-[#b38859] text-white w-full py-3 font-bold text-xs uppercase tracking-widest",
                submitting ? "opacity-70 cursor-not-allowed" : "",
              ].join(" ")}
            >
              {submitting ? "Envoi…" : "Envoyer l’avis"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TestimonialModal;

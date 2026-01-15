import React, { useEffect, useMemo, useState } from "react";
import { Quote, Star } from "lucide-react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";
import TestimonialModal from "./TestimonialModal";
import type { TestimonialListItem } from "../../../types/TestimoniaI";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

type ApiResponse = {
  items: TestimonialListItem[];
  pagination: {
    page: number;
    perPage: number;
    total: number;
    pages: number;
  };
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function extractApiResponse(data: unknown): ApiResponse | null {
  if (!isRecord(data)) return null;

  const itemsRaw = data["items"];
  const pagRaw = data["pagination"];

  if (!Array.isArray(itemsRaw) || !isRecord(pagRaw)) return null;

  const page = Number(pagRaw["page"]);
  const pages = Number(pagRaw["pages"]);
  const perPage = Number(pagRaw["perPage"]);
  const total = Number(pagRaw["total"]);

  return {
    items: itemsRaw as TestimonialListItem[],
    pagination: {
      page: Number.isFinite(page) ? page : 1,
      pages: Number.isFinite(pages) ? pages : 1,
      perPage: Number.isFinite(perPage) ? perPage : 3,
      total: Number.isFinite(total) ? total : (itemsRaw as unknown[]).length,
    },
  };
}

const TestimonialsSection: React.FC = () => {
  const { settings } = useAccessibility();

  // items === null -> loading (comme NewsGrid)
  const [items, setItems] = useState<TestimonialListItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const [open, setOpen] = useState(false);

  // Flash succès après POST
  const [flash, setFlash] = useState<string | null>(null);

  // Styles (inchangés)
  const sectionBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const cardBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const reviewText = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const avatarBg = settings.darkMode ? "bg-[#0a1930]" : "bg-gray-200";
  const nameColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const roleColor = settings.darkMode ? "text-gray-400" : "text-gray-500";

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setError(null);

        const res = await fetch(`${API_BASE_URL}/api/testimonials?page=${page}`, {
          headers: { Accept: "application/json" },
        });

        if (!res.ok) throw new Error(`API list: ${res.status}`);

        const data: unknown = await res.json();
        if (!alive) return;

        const parsed = extractApiResponse(data);
        if (!parsed) {
          setItems([]);
          setTotalPages(1);
          return;
        }

        setItems(parsed.items);
        setTotalPages(Math.max(1, parsed.pagination.pages));
      } catch (e) {
        if (!alive) return;
        setItems([]);
        setTotalPages(1);
        setError(e instanceof Error ? e.message : "Erreur inconnue");
      }
    })();

    return () => {
      alive = false;
    };
  }, [page]);

  const canPrev = page > 1;
  const canNext = page < totalPages;

  const showSkeleton = items === null;

  const visible = useMemo(() => items ?? [], [items]);

  return (
    <section className={`py-24 ${sectionBg} relative overflow-hidden`}>
      <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
        <Quote className={`font-semibold ${nameColor}`} size={220} />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-14">
          <div>
            <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
              Avis clients
            </span>
            <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              La confiance de nos mandants
            </h2>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="bg-[#cb9966] hover:bg-[#b38859] text-white px-6 py-3 font-bold text-xs uppercase tracking-widest"
          >
            Laisser un avis
          </button>
        </div>

        {/* Flash succès (après POST) */}
        {flash && (
          <div className="mb-8">
            <div className="p-4 border border-gray-100 bg-white">
              <p className="text-sm text-gray-600">{flash}</p>
            </div>
          </div>
        )}

        {/* Erreur */}
        {!showSkeleton && items && items.length === 0 && (
          <div className="p-6 md:p-8 border border-gray-100 bg-white mb-10">
            <p className="text-sm text-gray-600">
              {error ? `Impossible de charger les avis (${error}).` : "Aucun avis pour le moment."}
            </p>
          </div>
        )}

        {/* LISTE */}
        <div className="grid md:grid-cols-3 gap-10">
          {showSkeleton
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className={["p-8 shadow-md border-l-4 border-[#cb9966] transition-all", cardBg].join(" ")}
                >
                  <div className="h-4 w-24 bg-black/5 mb-8" />
                  <div className="space-y-3 mb-10">
                    <div className="h-4 w-full bg-black/5" />
                    <div className="h-4 w-5/6 bg-black/5" />
                    <div className="h-4 w-2/3 bg-black/5" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${avatarBg}`} />
                    <div className="space-y-2">
                      <div className="h-3 w-32 bg-black/5" />
                      <div className="h-3 w-24 bg-black/5" />
                    </div>
                  </div>
                </div>
              ))
            : visible.map((t) => {
                const displayName = t.authorType === "company" ? t.companyName : t.nickname;
                const role = t.authorType === "company" ? "ENTREPRISE" : "PARTICULIER";
                const initial = (displayName?.trim()?.[0] ?? "A").toUpperCase();
                const stars = Math.max(1, Math.min(5, t.rating));

                return (
                  <div
                    key={t.id}
                    className={[
                      "p-8 shadow-md border-l-4 border-[#cb9966] transition-all",
                      cardBg,
                    ].join(" ")}
                  >
                    <div className="flex mb-8 text-yellow-500">
                      {Array.from({ length: stars }).map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>

                    <p className={`italic leading-relaxed mb-10 ${reviewText}`}>“{t.message}”</p>

                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-[#cb9966] ${avatarBg}`}
                      >
                        {initial}
                      </div>

                      <div>
                        <p className={`font-semibold ${nameColor}`}>{displayName ?? "—"}</p>
                        <p className={`text-[11px] tracking-[0.25em] uppercase ${roleColor}`}>
                          {role}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>

        {/* Pagination (même esprit que Actualités) */}
        {!showSkeleton && totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-12">
            <button
              type="button"
              disabled={!canPrev}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className={[
                "px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-colors",
                canPrev
                  ? "bg-[#cb9966] text-white hover:bg-[#b38859] hover:text-white"
                  : "opacity-40 cursor-not-allowed",
              ].join(" ")}
            >
              Précédent
            </button>

            <div className="text-xs uppercase tracking-widest text-gray-600">
              Page {page} / {totalPages}
            </div>

            <button
              type="button"
              disabled={!canNext}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className={[
                "px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-colors",
                canNext
                  ? "bg-[#cb9966] text-white hover:bg-[#b38859] hover:text-white"
                  : "opacity-40 cursor-not-allowed",
              ].join(" ")}
            >
              Suivant
            </button>
          </div>
        )}
      </div>

      <TestimonialModal
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={() => {
          setFlash("Votre avis a bien été envoyé et sera publié après validation par l’équipe CHMB Avocats.");
          setOpen(false);
          // optionnel: revenir en page 1 après soumission
          setPage(1);
          // et recharger la liste de la page 1 (le useEffect se déclenche via setPage)
        }}
      />
    </section>
  );
};

export default TestimonialsSection;

import React, { useEffect, useMemo, useState } from "react";
import NewsCard from "./NewsCard";
import type { NewsListItem } from "../../types/newsPost";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const PAGE_SIZE = 6;

const SkeletonCard: React.FC = () => (
  <div className="border border-gray-100 bg-white shadow-sm overflow-hidden">
    <div className="h-56 bg-gray-100" />
    <div className="p-5 md:p-8 space-y-3">
      <div className="h-3 w-28 bg-gray-100" />
      <div className="h-6 w-3/4 bg-gray-100" />
      <div className="h-4 w-full bg-gray-100" />
      <div className="h-4 w-5/6 bg-gray-100" />
      <div className="h-3 w-24 bg-gray-100 mt-6" />
    </div>
  </div>
);

type Props = {
  initialItems?: NewsListItem[]; // optionnel si un jour tu fais du SSR/préchargement
};

const NewsGrid: React.FC<Props> = ({ initialItems = [] }) => {
  // items === null -> pas encore chargé => on affiche skeleton (6 cards)
  const [items, setItems] = useState<NewsListItem[] | null>(initialItems.length ? initialItems : null);
  const [error, setError] = useState<string | null>(null);

  // pagination
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setError(null);

        const res = await fetch(`${API_BASE_URL}/api/news`, {
          headers: { Accept: "application/json" },
        });

        if (!res.ok) throw new Error(`API list: ${res.status}`);

        const data = (await res.json()) as unknown;

        if (!alive) return;

        const arr = Array.isArray(data) ? (data as NewsListItem[]) : [];
        // sécurité : actifs + tri
        const normalized = arr
          .filter((x) => x.isActive)
          .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

        setItems(normalized);
        setPage(1); // reset quand ça arrive
      } catch (e) {
        if (!alive) return;
        setItems([]); // chargé mais vide
        setError(e instanceof Error ? e.message : "Erreur inconnue");
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const total = items?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const pageItems = useMemo(() => {
    if (!items) return [];
    const start = (page - 1) * PAGE_SIZE;
    return items.slice(start, start + PAGE_SIZE);
  }, [items, page]);

  const canPrev = page > 1;
  const canNext = page < totalPages;

  // Skeleton immédiat : 6 cards affichées dès le premier rendu
  if (items === null) {
    return (
      <section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>
    );
  }

  // Erreur / Vide
  if (items.length === 0) {
    return (
      <section>
        <div className="p-6 md:p-8 border border-gray-100 bg-white">
          <p className="text-sm text-gray-600">
            {error ? `Impossible de charger les actualités (${error}).` : "Aucune actualité pour le moment."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pageItems.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          disabled={!canPrev}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className={[
            "px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-colors",
            canPrev ? "bg-[#cb9966] text:white hover:bg-[#b38859] hover:text-white" : "opacity-40 cursor-not-allowed",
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
            canNext ? "bg-[#cb9966] text:white hover:bg-[#b38859] hover:text-white" : "opacity-40 cursor-not-allowed",
          ].join(" ")}
        >
          Suivant
        </button>
      </div>
    </section>
  );
};

export default NewsGrid;

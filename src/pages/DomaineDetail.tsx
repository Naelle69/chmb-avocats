import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";

import DomainHero from "../components/domaines/detail/DomainHero";
import DomainIntroText from "../components/domaines/detail/DomainIntroText";
import DomainServicesGrid from "../components/domaines/detail/DomainServicesGrid";
import DomainWhyChoose from "../components/domaines/detail/DomainWhyChoose";
import DomainSidebar from "../components/domaines/detail/DomainSidebar";

import type { PracticeAreaDetail, PracticeAreaListItem } from "../types/practiceArea";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export default function DomaineDetail() {
  const { slug } = useParams();
  const { settings } = useAccessibility();
  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";

  const [detail, setDetail] = useState<PracticeAreaDetail | null>(null);
  const [domains, setDomains] = useState<PracticeAreaListItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // ✅ 1) On charge la liste une seule fois (et on la garde en mémoire)
  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/practice-areas`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`API list: ${res.status}`);

        const data = (await res.json()) as PracticeAreaListItem[];
        if (!alive) return;

        const cleaned = Array.isArray(data)
          ? data
              .filter((d) => d.isActive)
              .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
          : [];

        setDomains(cleaned);
      } catch {
        if (!alive) return;
        setDomains([]);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // ✅ 2) Quand slug change : on fetch le détail, MAIS on ne vide pas l’UI
  useEffect(() => {
    if (!slug) return;

    let alive = true;

    (async () => {
      try {
        setError(null);

        const res = await fetch(`${API_BASE_URL}/api/practice-areas/${slug}`, {
          headers: { Accept: "application/json" },
          cache: "no-store", // en dev; en prod tu peux enlever
        });

        if (!res.ok) throw new Error(`API detail: ${res.status}`);

        const data = (await res.json()) as PracticeAreaDetail;
        if (!alive) return;

        setDetail(data);
      } catch (e) {
        if (!alive) return;
        setError(e instanceof Error ? e.message : "Erreur inconnue");
        // ✅ on ne met PAS detail à null => pas de page vide
      }
    })();

    return () => {
      alive = false;
    };
  }, [slug]);

  const safeSlug = slug ?? detail?.slug ?? "";

  const sidebarDomains = useMemo(
    () => domains.map((d) => ({ id: d.id, title: d.title, slug: d.slug })),
    [domains]
  );

  return (
    <div className={`pb-10 md:pb-32 ${pageBg}`}>
      <DomainHero
        domainTitle={detail?.title ?? "Domaine"}
        subtitle={detail?.subtitle ?? null}
        coverUrl={detail?.cardImageUrl ?? null}
      />

      <div className="max-w-7xl mx-auto px-4 mt-10 md:mt-16 grid lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          {error ? <p className="text-red-500">Impossible de charger : {error}</p> : null}

          <DomainIntroText introText={detail?.introText ?? null} 
          presentationTitle={detail?.presentationTitle ?? null} />

          <DomainServicesGrid cards={detail?.detailCards ?? []} />

          <DomainWhyChoose />
        </div>

        <DomainSidebar currentSlug={safeSlug} domains={sidebarDomains} />
      </div>
    </div>
  );
}

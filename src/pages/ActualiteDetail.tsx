import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, ChevronRight, Tag } from "lucide-react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";
import type { NewsDetail, NewsListItem } from "../types/newsPost";

import NewsThemeSidebar from "../components/actualites/details/NewsThemeSidebar";
import NewsArticleBody from "../components/actualites/details/NewsArticleBody";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

const normalizeTheme = (t?: string | null) => (t?.trim() ? t.trim() : "Général");

const ActualiteDetail: React.FC = () => {
  // IMPORTANT: si ta route est /actualites/:id, remplace slug par id ici
  const { slug } = useParams<{ slug: string }>();

  const { settings } = useAccessibility();

  const [detail, setDetail] = useState<NewsDetail | null>(null);
  const [list, setList] = useState<NewsListItem[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<string>("Général");

  // Liste (sidebar + thèmes)
  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/news`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;

        const data = (await res.json()) as unknown;
        if (!alive) return;

        setList(Array.isArray(data) ? (data as NewsListItem[]) : []);
      } catch {
        if (!alive) return;
        setList([]);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // Détail (article)
  useEffect(() => {
    if (!slug) return;

    let alive = true;

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/news/${slug}`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) return;

        const data = (await res.json()) as NewsDetail;
        if (!alive) return;

        setDetail(data);
        setSelectedTheme(normalizeTheme(data.theme));
      } catch {
        if (!alive) return;
        setDetail(null);
      }
    })();

    return () => {
      alive = false;
    };
  }, [slug]);

  // UI
  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const mutedColor = settings.darkMode ? "text-gray-400" : "text-gray-500";
  const subtitleColor = settings.darkMode ? "text-white" : "text-[#081120]";

  const heroImg = detail?.coverImageUrl ?? "https://picsum.photos/seed/news/1920/1080";
  const currentTheme = normalizeTheme(detail?.theme);
  const shownTheme = selectedTheme || currentTheme;

  const safeSlug = detail?.slug ?? slug ?? "";

  const publishedLabel =
    detail?.publishedAt
      ? new Date(detail.publishedAt).toLocaleDateString("fr-FR", {
          year: "numeric",
          month: "long",
          day: "2-digit",
        })
      : "";

  return (
    <div className={`pb-15 md:pb-32 ${pageBg}`}>
      {/* HERO */}
      <section className="bg-[#081120] text-white pb-15 md:pb-24 pt-40 md:pt-60 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src={heroImg}
            alt={detail?.title ?? "Actualité"}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-[#cb9966] text-xs font-bold uppercase tracking-widest mb-8 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> Retour aux actualités
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-300">
              <Calendar size={14} className="text-[#cb9966]" />
              {publishedLabel}
            </span>

            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-300">
              <Tag size={14} className="text-[#cb9966]" />
              {shownTheme}
            </span>
          </div>

          <h1 className="text-2xl md:text-5xl font-bold serif mt-4 mb-6">
            {detail?.title ?? ""}
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
            {detail?.excerpt ?? ""}
          </p>
        </div>
      </section>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-4 mt-16 grid lg:grid-cols-3 gap-16">
        {/* MAIN */}
        <div className="lg:col-span-2 space-y-12">
          <NewsArticleBody title="Analyse" content={detail?.content ?? null} />

          <div
            className={[
              "p-4 md:p-8 border",
              settings.darkMode ? "bg-[#0a1930] border-white/5" : "bg-[#f9fafc] border-gray-100",
            ].join(" ")}
          >
            <h3 className={`text-2xl font-bold serif mb-4 ${subtitleColor}`}>
              Besoin d’un conseil personnalisé ?
            </h3>
            <p className={`text-sm leading-relaxed mb-8 ${mutedColor}`}>
              Chaque situation dépend des faits, des pièces et des délais. Le cabinet peut vous aider à sécuriser votre démarche.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#cb9966] hover:bg-[#b38859] text-white px-10 py-4 font-bold uppercase tracking-widest text-xs transition-all shadow-xl"
            >
              Contacter le cabinet <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* SIDEBAR */}
        <NewsThemeSidebar
          currentSlug={safeSlug}
          currentTheme={currentTheme}
          items={list}
          onThemeChange={(t) => setSelectedTheme(t)}
        />
      </div>
    </div>
  );
};

export default ActualiteDetail;

import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";
import type { NewsListItem } from "../../../types/newsPost";

type ThemeCount = { theme: string; count: number };

type Props = {
  currentSlug?: string;
  currentTheme?: string; // thème de l'article en cours
  items: NewsListItem[]; // liste complète (chargée via API)
  maxPerList?: number; // nb d'articles listés dans chaque bloc
  onThemeChange?: (theme: string) => void; // callback pour filtrer (si tu veux piloter depuis la page)
};

const normalizeTheme = (t?: string | null) => (t?.trim() ? t.trim() : "Général");

const NewsThemeSidebar: React.FC<Props> = ({
  currentSlug,
  currentTheme,
  items,
  maxPerList = 6,
}) => {
  const { settings } = useAccessibility();

  const subtitleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const mutedColor = settings.darkMode ? "text-gray-400" : "text-gray-500";
  const boxBg = settings.darkMode ? "bg-[#0a1930]" : "bg-white";
  const boxBorder = settings.darkMode ? "border-white/5" : "border-gray-100";

  // Thème sélectionné pour filtrer côté sidebar (par défaut : thème de l'article en cours)
  const [selectedTheme] = useState<string>(normalizeTheme(currentTheme));

  const {  sameThemePosts, otherPosts } = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of items) {
      const t = normalizeTheme(p.theme);
      map.set(t, (map.get(t) ?? 0) + 1);
    }

    const themes: ThemeCount[] = Array.from(map.entries())
      .map(([theme, count]) => ({ theme, count }))
      .sort((a, b) => a.theme.localeCompare(b.theme, "fr"));

    const sameTheme = items
      .filter((p) => normalizeTheme(p.theme) === selectedTheme && p.slug !== currentSlug)
      .slice(0, maxPerList);

    const other = items
      .filter((p) => normalizeTheme(p.theme) !== selectedTheme && p.slug !== currentSlug)
      .slice(0, maxPerList);

    return { themesWithCount: themes, sameThemePosts: sameTheme, otherPosts: other };
  }, [items, selectedTheme, currentSlug, maxPerList]);

  /* const handleSelectTheme = (t: string) => {
    const next = normalizeTheme(t);
    setSelectedTheme(next);
    onThemeChange?.(next);
  }; */

  return (
    <aside className="space-y-8">
      {/* THEMES */}
      {/* <div className={`p-4 md:p-8 ${boxBg} border ${boxBorder} shadow-sm`}>
        <h4 className={`font-bold serif mb-6 text-lg ${subtitleColor}`}>Thèmes</h4>

        {themesWithCount.length === 0 ? (
          <p className={`text-sm ${mutedColor}`}>Aucun thème.</p>
        ) : (
          <ul className="space-y-3">
            {themesWithCount.map(({ theme, count }) => {
              const isActive = theme === selectedTheme;

              return (
                <li key={theme}>
                  <button
                    type="button"
                    onClick={() => handleSelectTheme(theme)}
                    className={[
                      "w-full text-left flex items-center justify-between text-sm border-b pb-3",
                      settings.darkMode ? "border-white/5" : "border-gray-50",
                      isActive
                        ? "text-[#cb9966]"
                        : settings.darkMode
                        ? "text-gray-300 hover:text-[#cb9966]"
                        : "text-gray-700 hover:text-[#cb9966]",
                      "transition-colors",
                    ].join(" ")}
                  >
                    <span className="font-medium">{theme}</span>
                    <span
                      className={[
                        "text-[11px] font-bold px-2 py-1 rounded-full",
                        isActive
                          ? "bg-[#cb9966] text-white"
                          : settings.darkMode
                          ? "bg-white/5 text-gray-300"
                          : "bg-gray-100 text-gray-600",
                      ].join(" ")}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div> */}

      {/* OTHER POSTS */}
      <div className={`p-4 md:p-8 ${boxBg} border ${boxBorder} shadow-sm`}>
        <h4 className={`font-bold serif mb-6 text-lg ${subtitleColor}`}>Autres actualités</h4>

        {otherPosts.length === 0 ? (
          <p className={`text-sm ${mutedColor}`}>Aucune autre actualité.</p>
        ) : (
          <ul className="space-y-4">
            {otherPosts.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/actualites/${p.slug}`}
                  className={[
                    "flex items-start justify-between gap-4 text-sm transition-colors border-b pb-3",
                    settings.darkMode ? "border-white/5 hover:text-[#cb9966]" : "border-gray-50 hover:text-[#cb9966]",
                    settings.darkMode ? "text-gray-300" : "text-gray-700",
                  ].join(" ")}
                >
                  <span className="leading-relaxed">{p.title}</span>
                  <ChevronRight size={14} className="text-[#cb9966] shrink-0 mt-1" />
                </Link>

                <p className={`mt-2 text-[11px] uppercase tracking-widest ${mutedColor}`}>
                  {normalizeTheme(p.theme)} •{" "}
                  {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("fr-FR") : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* SAME THEME */}
      <div className={`p-4 md:p-8 ${boxBg} border ${boxBorder} shadow-sm`}>
        <h4 className={`font-bold serif mb-6 text-lg ${subtitleColor}`}>Actus : {selectedTheme}</h4>

        {sameThemePosts.length === 0 ? (
          <p className={`text-sm ${mutedColor}`}>Aucune autre actualité dans ce thème.</p>
        ) : (
          <ul className="space-y-4">
            {sameThemePosts.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/actualites/${p.slug}`}
                  className={[
                    "flex items-start justify-between gap-4 text-sm transition-colors border-b pb-3",
                    settings.darkMode ? "border-white/5 hover:text-[#cb9966]" : "border-gray-50 hover:text-[#cb9966]",
                    settings.darkMode ? "text-gray-300" : "text-gray-700",
                  ].join(" ")}
                >
                  <span className="leading-relaxed">{p.title}</span>
                  <ChevronRight size={14} className="text-[#cb9966] shrink-0 mt-1" />
                </Link>

                <p className={`mt-2 text-[11px] uppercase tracking-widest ${mutedColor}`}>
                  {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("fr-FR") : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};

export default NewsThemeSidebar;

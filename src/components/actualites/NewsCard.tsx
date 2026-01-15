import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";
import type { NewsListItem } from "../../types/newsPost";

const formatDateFR = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "2-digit" });
};

const FALLBACK_IMG =
  "https://picsum.photos/seed/chmb-news/1200/700";

const NewsCard: React.FC<{ post: NewsListItem }> = ({ post }) => {
  const { settings } = useAccessibility();

  const cardBg = settings.darkMode ? "bg-[#0a1930]" : "bg-white";
  const cardBorder = settings.darkMode ? "border-white/5" : "border-gray-100";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const dateColor = settings.darkMode ? "text-gray-400" : "text-gray-500";

  const imageSrc = post.coverImageUrl ?? FALLBACK_IMG;
  const dateLabel = formatDateFR(post.publishedAt);

  return (
    <article className={`border ${cardBorder} ${cardBg} shadow-sm overflow-hidden`}>
      <div className="relative">
        <img src={imageSrc} alt={post.title} className="w-full h-56 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="p-5 md:p-8">
        <p className={`text-xs uppercase tracking-widest mb-3 ${dateColor}`}>{dateLabel}</p>
        <h3 className={`text-xl font-bold serif mb-4 ${titleColor}`}>{post.title}</h3>
        <p className={`text-sm leading-relaxed mb-8 ${textColor}`}>{post.excerpt}</p>

        <Link
          to={`/actualites/${post.slug}`}
          className="inline-flex items-center gap-2 text-[#cb9966] font-bold text-xs uppercase tracking-widest hover:text-[#b38859] transition-colors"
        >
          Lire la suite <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
};

export default NewsCard;

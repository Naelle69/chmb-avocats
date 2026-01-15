import React from "react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";

type Props = {
  title?: string | null;
  content?: string | null;
};

const NewsArticleBody: React.FC<Props> = ({ title, content }) => {
  const { settings } = useAccessibility();
  const subtitleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  if (!content) {
    // On garde une structure stable (évite écran vide) : petit placeholder “squelette”
    return (
      <article className={textColor}>
        <div className="h-8 w-56 bg-gray-100 dark:bg-white/5 mb-6" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-gray-100 dark:bg-white/5" />
          <div className="h-4 w-5/6 bg-gray-100 dark:bg-white/5" />
          <div className="h-4 w-4/6 bg-gray-100 dark:bg-white/5" />
        </div>
      </article>
    );
  }

  const paragraphs = content.split("\n").map((p) => p.trim()).filter(Boolean);

  return (
    <article className={textColor}>
      <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${subtitleColor}`}>
        {title ?? "Analyse"}
      </h2>

      <div className="space-y-4 leading-relaxed">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
};

export default NewsArticleBody;

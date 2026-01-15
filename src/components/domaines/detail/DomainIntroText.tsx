import React from "react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";

type Props = {
  introText?: string | null;
  presentationTitle?: string | null;
};

const DomainIntroText: React.FC<Props> = ({ introText, presentationTitle }) => {
  const { settings } = useAccessibility();
  const titleColor = settings.darkMode ? "text-[#cb9966]" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  // Si tu veux cacher totalement le bloc quand tout est vide :
  if (!presentationTitle && !introText) return null;

  return (
    <div className="max-w-none">
      {presentationTitle ? (
        <h2 className={`text-2xl md:text-4xl font-bold serif mb-4 md:mb-8 ${titleColor}`}>
          {presentationTitle}
        </h2>
      ) : null}

      {introText ? (
        <div className={`space-y-4 leading-relaxed ${textColor}`}>
          {introText
            .split("\n")
            .map((p) => p.trim())
            .filter(Boolean)
            .map((p, i) => (
              <p key={i}>{p}</p>
            ))}
        </div>
      ) : null}
    </div>
  );
};

export default DomainIntroText;

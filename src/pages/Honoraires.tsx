import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";
import HonorairesIntro from "../components/honoraires/HonorairesIntro";
import HonorairesPacks from "../components/honoraires/HonorairesPacks";
import HonorairesFAQ from "../components/honoraires/HonorairesFAQ";

const Honoraires: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`py-15 md:py-32 ${pageBg}`}>
      <div className="max-w-7xl mx-auto px-4 mt-40 md:mt-30 ">
        <header className="mb-10 md:mb-15">
          <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
            Transparence
          </span>
          <h1 className={`text-2xl md:text-5xl font-bold serif mt-4 mb-6 mb-md-8 ${titleColor}`}>
            Honoraires
          </h1>
          <div className="h-1 w-24 bg-[#cb9966]"></div>
          <p className={`text-lg mt-8 max-w-4xl leading-relaxed ${textColor}`}>
            Le cabinet applique une politique d’honoraires claire, annoncée dès le premier échange.
            Selon la nature du dossier, les honoraires peuvent être au forfait, au taux horaire,
            ou liés à un honoraire de résultat.
          </p>
        </header>

        <HonorairesIntro />
        <HonorairesPacks />
        <HonorairesFAQ />
      </div>
    </div>
  );
};

export default Honoraires;

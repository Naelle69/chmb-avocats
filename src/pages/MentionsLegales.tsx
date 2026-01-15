import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";

const MentionsLegales: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`pt-20 pb-24 md:pb-32 ${pageBg}`}>
      <div className="max-w-4xl mx-auto px-4 space-y-8 md:space-y-10">
        <header className="mb-10 md:mb-16">
          <span className="text-[#cb9966] font-bold text-[10px] md:text-xs tracking-widest uppercase">
            Informations légales
          </span>

          <h1 className={`text-4xl md:text-5xl font-bold serif mt-4 mb-4 md:mb-8 ${titleColor}`}>
            Mentions légales
          </h1>

          <div className="h-1 w-20 md:w-24 bg-[#cb9966]"></div>
        </header>

        <div className={`space-y-6 md:space-y-7 text-sm md:text-base leading-relaxed ${textColor}`}>
          <p>
            Le présent site est édité par <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>CHMB AVOCATS</strong>, cabinet
            d’avocats inscrit au Barreau de Perpignan.
          </p>

          <div className="space-y-2">
            <p>
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>Responsable de publication :</strong> Maître MASS
            </p>
            <p>
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>Adresse :</strong> 4 rue des Juristes, 66000 Perpignan
            </p>
            <p>
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>Email :</strong> contact@chmb-avocats.com
            </p>
            <p>
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>Téléphone :</strong> +33 04 XX XX XX XX
            </p>
          </div>

          <div className="space-y-2">
            <p>
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>Hébergeur :</strong> À compléter
            </p>
            <p>
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>Adresse :</strong> À compléter
            </p>
          </div>

          <p>
            L’ensemble des contenus présents sur ce site (textes, images,
            graphismes, logo) est protégé par le droit d’auteur. Toute reproduction,
            totale ou partielle, est interdite sans autorisation préalable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MentionsLegales;

import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";

const GestionCookies: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`pt-20 pb-24 md:pb-32 ${pageBg}`}>
      <div className="max-w-4xl mx-auto px-4 space-y-8 md:space-y-10">
        <header className="mb-10 md:mb-16">
          <span className="text-[#cb9966] font-bold text-[10px] md:text-xs tracking-widest uppercase">
            Cookies
          </span>

          <h1 className={`text-4xl md:text-5xl font-bold serif mt-4 mb-4 md:mb-8 ${titleColor}`}>
            Gestion des cookies
          </h1>

          <div className="h-1 w-20 md:w-24 bg-[#cb9966]"></div>
        </header>

        <div className={`space-y-6 md:space-y-7 text-sm md:text-base leading-relaxed ${textColor}`}>
          <p>
            Le site CHMB AVOCATS utilise des cookies afin d’améliorer l’expérience
            utilisateur et mesurer l’audience du site.
          </p>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Qu’est-ce qu’un cookie ?
            </h2>
            <p>
              Un cookie est un petit fichier texte enregistré sur votre terminal
              lors de la consultation d’un site internet.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Types de cookies utilisés
            </h2>

            <ul className="list-disc pl-5 md:pl-6 space-y-2">
              <li>Cookies strictement nécessaires au fonctionnement du site</li>
              <li>Cookies de mesure d’audience (anonymisés)</li>
            </ul>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Gestion de vos préférences
            </h2>
            <p>
              Vous pouvez configurer votre navigateur pour refuser tout ou partie
              des cookies. Le refus de certains cookies peut altérer le bon
              fonctionnement du site.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default GestionCookies;

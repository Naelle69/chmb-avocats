import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";
import NewsGrid from "../components/actualites/NewsGrid";

const Actualites: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const subtitleColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`py-15 md:py-32 ${pageBg}`}>
      <div className="max-w-7xl mx-auto px-4 mt-40 md:mt-30 ">
        <header className="mb-10 md:mb-24">
          <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
            Veille
          </span>
          <h1 className={`text-2xl md:text-5xl font-bold serif mt-4 mb-6 mb-md-8 ${titleColor}`}>
            Actualités
          </h1>
          <div className="h-1 w-24 bg-[#cb9966]"></div>
          <p className={`mt-8 max-w-3xl leading-relaxed ${subtitleColor}`}>
            Analyses et points de vigilance sur les sujets juridiques qui concernent nos clients,
            en France et à l’international.
          </p>
        </header>

        <NewsGrid />
      </div>
    </div>
  );
};

export default Actualites;

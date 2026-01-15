import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const DOMAINS = [
    "Droit social",
    "Droit\nimmobilier",
    "Droit des\nsociétés",
    "Droit pénal",
    "Droit des\nétrangers",
    "Droit de la\nfamille",
    "Droit de\nl’informatique",
];


const SLIDE_MS = 4000;

const HomeDomainsIntroSection: React.FC = () => {
  const { settings } = useAccessibility();

  const sectionBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const nameColor = settings.darkMode ? "text-gray-300" : "text-gray-400";

  const [index, setIndex] = useState(0);

  const label = useMemo(
    () => DOMAINS[index] ?? DOMAINS[0],
    [index]
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % DOMAINS.length);
    }, SLIDE_MS);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section className={`py-16 md:py-24 ${sectionBg} overflow-x-hidden`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXTE GAUCHE */}
          <div className="space-y-6">
            <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
              Nos expertises
            </span>

            <h2 className={`text-2xl md:text-4xl font-bold serif ${titleColor}`}>
              Des domaines d’intervention ciblés
              <br />
              pour une <span className="text-[#cb9966]">défense efficace</span>
            </h2>

            <p className={`text-sm md:text-base max-w-xl ${textColor}`}>
              Le cabinet CHMB AVOCATS accompagne particuliers et entreprises dans
              des domaines clés du droit, avec une expertise transfrontalière.
            </p>

            <Link
              to="/domaines"
              className="inline-flex items-center gap-3 bg-[#cb9966] hover:bg-[#b38859] text-white px-8 py-4 text-xs md:text-sm font-bold uppercase tracking-widest transition-all shadow-lg"
            >
              Découvrir tous nos domaines
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* COLONNE DROITE – MARQUEE */}
          <div className="relative hidden md:block">
            <div className="relative overflow-hidden border-l-4 border-[#cb9966] pl-4 lg:w-[calc(100%+(100vw-100%)/2)]">
              <div className="relative h-65 md:h-80 lg:h-100 flex items-center">
                <p
                  key={label}
                  className={[
                    "font-bold serif whitespace-pre-line leading-normal",
                    "text-[68px] md:text-[100px] lg:text-[140px]",
                    "opacity-25",
                    nameColor,
                  ].join(" ")}
                  style={{
                    animation: `domainMarquee ${SLIDE_MS / 1000}s linear both`,
                    willChange: "transform, opacity",
                  }}
                >
                  {label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeDomainsIntroSection;

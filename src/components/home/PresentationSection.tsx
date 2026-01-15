import React from "react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const PresentationSection: React.FC = () => {
  const { settings } = useAccessibility();

  const sectionBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const bodyText = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const infoCardSubText = settings.darkMode ? "text-gray-400" : "text-gray-500";

  const statLabel = settings.darkMode ? "text-gray-400" : "text-gray-500";

  // Cards (à droite)
  const cardBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  // const cardBorderTop = settings.darkMode ? "border-[#cb9966]/30" : "border-[#cb9966]/20";
  // const cardHover = settings.darkMode ? "hover:border-[#cb9966] hover:bg-[#0f2440]" : "hover:border-[#cb9966]";
  const cardTitle = settings.darkMode ? "text-white" : "text-[#081120]";
  const cardDesc = settings.darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <section className={`py-15 md:py-25 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
            Notre philosophie
          </span>
          <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
            Une philosophie fondée sur{" "}
            <span className="text-[#cb9966]">l&apos;excellence</span> et la <span className="text-[#cb9966]">proximité</span>
          </h2>

          <div className={`space-y-6 leading-relaxed ${bodyText}`}>
            <p>
              Depuis sa création, CHMB AVOCATS s’est donné pour mission d’offrir un conseil
              juridique de haut niveau, accessible et transparent. Nous comprenons que derrière
              chaque dossier se cache une vie, une famille ou une entreprise.
            </p>
            <p>
              Notre bi-culturalité France-Gabon nous permet d&apos;appréhender les enjeux
              transfrontaliers avec une précision unique, notamment en droit des étrangers et en
              droit des affaires internationales.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-12">
            <div>
              <span className="block text-3xl font-bold text-[#cb9966] serif">10<span aria-hidden>+</span></span>
              <span className={`text-xs uppercase tracking-widest ${statLabel}`}>
                Années d&apos;Expérience
              </span>
            </div>
            <div>
              <span className="block text-3xl font-bold text-[#cb9966] serif">500<span aria-hidden>+</span></span>
              <span className={`text-xs uppercase tracking-widest ${statLabel}`}>
                Dossiers Résolus
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { title: "Réactivité", desc: "Réponse sous 24h ouvrées." },
            { title: "Transparence", desc: "Honoraires clairs dès le départ." },
            { title: "Pédagogie", desc: "Nous vulgarisons le droit pour vous." },
            { title: "Réseau", desc: "Partenaires experts en France et au Gabon." },
          ].map((item, idx) => (
            <div
              key={idx}
              className={[
                "p-8 shadow-md border-l-4 border-[#cb9966] transition-all",
                cardBg,
                // cardBorderTop,
              ].join(" ")}
            >
              <h3 className={`text-xl font-bold serif mb-3 md:mb-4 ${cardTitle}`}>{item.title}</h3>
              <p className={`text-sm ${cardDesc} ${infoCardSubText}`}>{item.desc}</p>       
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PresentationSection;

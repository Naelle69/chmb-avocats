import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ChevronRight } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

type Pack = {
  title: string;
  priceNote: string;
  items: string[];
  highlight?: boolean;
};

const HonorairesPacks: React.FC = () => {
  const { settings } = useAccessibility();

  const sectionTitle = settings.darkMode ? "text-white" : "text-[#081120]";
  const subtitle = settings.darkMode ? "text-gray-300" : "text-gray-600";

  const baseBg = settings.darkMode ? "bg-[#0a1930]" : "bg-white";
  const baseBorder = settings.darkMode ? "border-white/5" : "border-gray-100";
  const softBg = settings.darkMode ? "bg-[#0f2440]" : "bg-[#f9fafc]";
  const text = settings.darkMode ? "text-gray-300" : "text-gray-600";

  const packs: Pack[] = [
    {
      title: "Consultation",
      priceNote: "Sur rendez-vous • Cabinet / Visio",
      items: ["Analyse initiale", "Orientation stratégique", "Feuille de route dossier"],
    },
    {
      title: "Forfait démarches",
      priceNote: "Selon complexité",
      items: ["Préparation du dossier", "Rédaction des actes", "Dépôt & suivi"],
      highlight: true,
    },
    {
      title: "Contentieux",
      priceNote: "Taux horaire / Forfait",
      items: ["Étude de recevabilité", "Rédaction recours", "Suivi procédure"],
    },
  ];

  return (
    <section className="mb-15 md:mb-24">
      <div className="max-w-3xl mb-12">
        <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
          Modalités
        </span>
        <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${sectionTitle}`}>
          Une tarification adaptée à votre dossier
        </h2>
        <p className={`text-md md:text-lg max-w-4xl ${subtitle}`}>
          Les exemples ci-dessous structurent la discussion. Le tarif final dépendra de la
          situation, de l’urgence et de la complexité.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {packs.map((p) => (
          <div
            key={p.title}
            className={[
              "p-5 md:p-10 border shadow-sm",
              p.highlight ? `border-[#cb9966] ${softBg}` : `${baseBorder} ${baseBg}`,
            ].join(" ")}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className={`text-xl font-bold serif mb-3 md:mb-4 ${sectionTitle}`}>{p.title}</h3>
                <p className={`text-xs uppercase tracking-widest mt-2 ${text}`}>
                  {p.priceNote}
                </p>
              </div>
              {p.highlight ? (
                <span className="text-[10px] font-bold uppercase tracking-widest bg-[#cb9966] text-white px-3 py-1">
                  Recommandé
                </span>
              ) : null}
            </div>

            <ul className="mt-8 space-y-4">
              {p.items.map((it) => (
                <li key={it} className={`flex gap-3 text-sm ${text}`}>
                  <CheckCircle size={16} className="text-[#cb9966] shrink-0 mt-0.5" />
                  {it}
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="mt-10 inline-flex items-center justify-center gap-2 w-full bg-[#cb9966] hover:bg-[#b38859] text-white py-4 font-bold uppercase tracking-widest text-xs transition-all"
            >
              Demander un devis <ChevronRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HonorairesPacks;

import React from "react";
import { ShieldCheck, Scale, FileText } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const HonorairesIntro: React.FC = () => {
  const { settings } = useAccessibility();

  const cardBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const cardBorder = settings.darkMode ? "border-white/5" : "border-gray-100";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  const items = [
    {
      icon: ShieldCheck,
      title: "Devis annoncé",
      text: "Une estimation est communiquée avant toute diligence, avec une convention d’honoraires si nécessaire.",
    },
    {
      icon: Scale,
      title: "Cadre légal",
      text: "Les honoraires sont fixés selon la complexité, le temps, l’urgence et les intérêts en jeu.",
    },
    {
      icon: FileText,
      title: "Traçabilité",
      text: "Chaque étape est expliquée, et vous disposez d’un suivi clair des diligences réalisées.",
    },
  ];

  return (
    <section className="mb-15 md:mb-24">
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className={[
                "p-5 md:p-10 border shadow-sm",
                "flex flex-col items-center text-center",
                cardBorder,
                cardBg,
              ].join(" ")}
            >
              <div className="w-14 h-14 bg-[#cb9966]/10 text-[#cb9966] flex items-center justify-center mb-6">
                <Icon size={26} />
              </div>

              <h3 className={`text-xl font-bold serif mb-3 ${titleColor}`}>
                {it.title}
              </h3>

              <p className={`text-sm leading-relaxed ${textColor}`}>
                {it.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HonorairesIntro;

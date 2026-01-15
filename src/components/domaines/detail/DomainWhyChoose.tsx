import React from "react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";

const DomainWhyChoose: React.FC = () => {
  const { settings } = useAccessibility();

  const boxBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const border = settings.darkMode ? "border-white/5" : "border-gray-100";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-400" : "text-gray-500";

  const items = [
    {
      n: "01",
      title: "Double Expertise Juridique",
      text: "Maîtrise des spécificités du droit administratif français et des conventions internationales.",
    },
    {
      n: "02",
      title: "Suivi de Proximité",
      text: "Un interlocuteur unique pour une gestion personnalisée de votre dossier, de la préfecture au tribunal.",
    },
    {
      n: "03",
      title: "Efficacité & Rapidité",
      text: "Nous agissons avec célérité pour respecter les délais de recours souvent très courts.",
    },
  ];

  return (
    <div className={`p-4 p-md-10 ${boxBg} border ${border}`}>
      <h3 className={`text-xl text-md-2xl font-bold serif mb-8 ${titleColor}`}>
        Pourquoi choisir CHMB AVOCATS ?
      </h3>

      <div className="space-y-7">
        {items.map((it) => (
          <div key={it.n} className="flex gap-6">
            <div className="w-12 h-12 bg-[#cb9966] text-white flex items-center justify-center shrink-0 font-bold">
              {it.n}
            </div>
            <div>
              <h4 className={`font-bold mb-1 ${titleColor}`}>{it.title}</h4>
              <p className={`text-sm leading-relaxed ${textColor}`}>{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DomainWhyChoose;

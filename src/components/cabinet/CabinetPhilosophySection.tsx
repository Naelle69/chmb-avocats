import React from "react";
import { Target, History, Award } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const CabinetPhilosophySection: React.FC = () => {
  const { settings } = useAccessibility();

  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const descColor = settings.darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div className="grid md:grid-cols-3 gap-12">
      {[
        {
          icon: Target,
          title: "Notre Mission",
          desc: "Protéger vos droits, sécuriser vos investissements et vous accompagner dans chaque étape de votre vie juridique.",
        },
        {
          icon: History,
          title: "Notre Histoire",
          desc: "Une croissance organique née de la confiance de nos clients et de la réussite de dossiers emblématiques en France et au Gabon.",
        },
        {
          icon: Award,
          title: "Nos Succès",
          desc: "Plusieurs centaines de titres de séjour obtenus et de nombreux contentieux immobiliers résolus avec succès.",
        },
      ].map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={idx} className="text-center">
            <div className="w-20 h-20 bg-[#cb9966]/10 text-[#cb9966] rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon size={32} />
            </div>

            <h3 className={`text-xl md:text-2xl font-bold serif mb-4 ${titleColor}`}>{item.title}</h3>
            <p className={`${descColor} text-sm leading-relaxed`}>{item.desc}</p>
          </div>
        );
      })}
    </div>
  );
};

export default CabinetPhilosophySection;

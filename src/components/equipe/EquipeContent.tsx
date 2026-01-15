import React from "react";
import { GraduationCap, Globe, HomeIcon, LucideHome } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const EquipeContent: React.FC = () => {
  const { settings } = useAccessibility();

  const text = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const border = settings.darkMode ? "border-white/10" : "border-gray-100";

  const quoteBoxBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const quoteBorder = settings.darkMode ? "border-[#cb9966]" : "border-[#0a1930]";
  const quoteText = settings.darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div className="space-y-12">
      {/* Parcours */}
      <div>
        <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 flex items-center gap-3 ${titleColor}`}>
           Parcours & Engagement
        </h2>

        <div className={`${text} leading-relaxed`}>
          <p>
            Me MASSOSSO dispose d’une vision transversale du droit, acquise par des années de pratique
            entre les juridictions françaises et africaines. Sa double culture est son atout majeur
            pour les dossiers d&apos;immigration et d&apos;affaires.
          </p>
          <p className="mt-4">
            Diplômé des universités les plus prestigieuses, il a choisi d’installer son cabinet principal
            à Perpignan tout en conservant un pied-à-terre stratégique à Libreville pour servir au mieux
            la diaspora et les entreprises internationales.
          </p>
        </div>
      </div>

      {/* Formation */}
      <div>
        <h3 className={`text-xl md:text-2xl font-bold serif mb-3 md:mb-4  ${border} ${titleColor}`}>
          Références Professionnelles
        </h3>

        <ul className="space-y-4">
          <li className="flex gap-4">
            <LucideHome className="text-[#cb9966] shrink-0" />
            <div>
              <p className={`font-bold ${titleColor}`}>Certificat d&apos;Aptitude à la Profession d&apos;Avocat (CAPA)</p>
              <p className={`${settings.darkMode ? "text-gray-400" : "text-gray-500"} text-sm`}>
                École des Avocats du Sud-Ouest
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <HomeIcon className="text-[#cb9966] shrink-0" />
            <div>
              <p className={`font-bold ${titleColor}`}>Master II Droit des Affaires & Fiscalité</p>
              <p className={`${settings.darkMode ? "text-gray-400" : "text-gray-500"} text-sm`}>
                Université de Perpignan Via Domitia
              </p>
            </div>
          </li>
        </ul>
      </div>

      {/* Formation */}
      <div>
        <h3 className={`text-xl md:text-2xl font-bold serif mb-3 md:mb-4  ${border} ${titleColor}`}>
          Formation Académique
        </h3>

        <ul className="space-y-4">
          <li className="flex gap-4">
            <GraduationCap className="text-[#cb9966] shrink-0" />
            <div>
              <p className={`font-bold ${titleColor}`}>Certificat d&apos;Aptitude à la Profession d&apos;Avocat (CAPA)</p>
              <p className={`${settings.darkMode ? "text-gray-400" : "text-gray-500"} text-sm`}>
                École des Avocats du Sud-Ouest
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <GraduationCap className="text-[#cb9966] shrink-0" />
            <div>
              <p className={`font-bold ${titleColor}`}>Master II Droit des Affaires & Fiscalité</p>
              <p className={`${settings.darkMode ? "text-gray-400" : "text-gray-500"} text-sm`}>
                Université de Perpignan Via Domitia
              </p>
            </div>
          </li>
        </ul>
      </div>

      {/* Langues */}
      <div>
        <h3 className={`text-xl md:text-2xl font-bold serif mb-3 md:mb-4 ${border} ${titleColor}`}>
          Compétences Linguistiques
        </h3>

        <div className="flex flex-wrap gap-4">
          <span
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2
            ${settings.darkMode ? "bg-[#cb9966]/15 text-white border border-white/10" : "bg-[#0a1930] text-white border border-black/5"}`}
          >
            <Globe size={14} /> Français (Maternel)
          </span>

          <span className="bg-[#cb9966] text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Globe size={14} /> Anglais (Juridique)
          </span>
        </div>
      </div>

      {/* Quote */}
      <div className={`${quoteBoxBg} p-8 border-l-4 ${quoteBorder}`}>
        <h3 className={`text-xl md:text-2xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>Une Approche Personnalisée</h3>
        <p className={`text-sm leading-relaxed italic ${quoteText}`}>
          "Je ne traite pas des numéros de dossier, mais des projets de vie. Ma rigueur n&apos;a d&apos;égale
          que mon empathie pour ceux qui me confient leurs intérêts."
        </p>
      </div>
    </div>
  );
};

export default EquipeContent;

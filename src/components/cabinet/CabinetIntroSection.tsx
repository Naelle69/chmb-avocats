import React from "react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const CabinetIntroSection: React.FC = () => {
  const { settings } = useAccessibility();

  const bodyText = settings.darkMode ? "text-gray-300" : "text-gray-600";

  const infoCardBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const cardTitle = settings.darkMode ? "text-white" : "text-[#081120]";
  // const infoCardText = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const infoCardSubText = settings.darkMode ? "text-gray-400" : "text-gray-500";

  const imageOverlayBg = "bg-[#081120]"; // reste dark premium, même en mode clair
  const overlayBorder = "border border-white/10";

  return (
    <div className="grid lg:grid-cols-2 gap-20 items-start pb-15 md:pb-32">
      <div className={`space-y-8 leading-relaxed ${bodyText}`}>
        <span className="">
        <p className="leading-relaxed">
          Fondé sur des valeurs de transparence et de ténacité, le cabinet CHMB AVOCATS
          est devenu une référence pour les dossiers complexes nécessitant une expertise
          tant en France qu’à l’international.
        </p>

        <p className="leading-relaxed mt-4 md:mt-6">
          Sous la direction de Me MASSOSSO, nous avons bâti une structure capable de répondre
          aux défis juridiques contemporains : mobilité internationale, transformation numérique
          des entreprises et contentieux immobilier.
        </p>
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
          <div className={`p-6 ${infoCardBg} border-l-4 border-[#cb9966]`}>
            <h3 className={`text-xl font-bold serif mb-3 md:mb-4 ${cardTitle}`}>Notre Vision</h3>
            <p className={`text-sm ${infoCardSubText}`}>
              Rendre le droit accessible et en faire un levier de succès pour nos clients.
            </p>
          </div>

          <div className={`p-6 ${infoCardBg} border-l-4 border-[#cb9966]`}>
            <h3 className={`text-xl font-bold serif mb-3 md:mb-4 ${cardTitle}`}>Nos Valeurs</h3>
            <p className={`text-sm ${infoCardSubText}`}>
              Intégrité, Proximité, Excellence Juridique, Écoute Active.
            </p>
          </div>
        </div>
      </div>

      <div className="relative hidden md:block">
        <img
          src="https://picsum.photos/seed/office/800/600"
          alt="Cabinet Office"
          className="shadow-2xl grayscale-[0.5]"
        />

        <div className={`absolute -bottom-10 -left-10 ${imageOverlayBg} text-white p-10 ${overlayBorder}`}>
          <p className="text-5xl font-bold serif mb-2">10+</p>
          <p className="text-sm uppercase tracking-widest text-[#cb9966]">
            Pays d&apos;Intervention
          </p>
        </div>
      </div>
    </div>
  );
};

export default CabinetIntroSection;

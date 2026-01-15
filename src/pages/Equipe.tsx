import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";
import PageHeader from "../components/shared/PageHeader";
import EquipeProfileCard from "../components/equipe/EquipeProfileCard";
import EquipeContent from "../components/equipe/EquipeContent";

const Equipe: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";

  return (
    <div className={`py-10 md:py-32 ${pageBg}`}>
      <div className="max-w-7xl mx-auto px-4 mt-40 md:mt-30">
        <PageHeader
          eyebrow="Expertise humaine"
          title="Maître MASSOSSO"
          subtitle="Avocat au Barreau de Paris"
          align="left"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start pt-10 md:pt-15 ">
          <EquipeProfileCard
            imageUrl="http://localhost:8000/images/Maitre-Herve-MASSOSSO.jpeg"
            name="Maître MASSOSSO"
            mailto="massosso@chmb-avocats.com"
            phoneHref="tel:+3304XXXXXXXX"
            linkedinHref="#"
          />
          <EquipeContent />
        </div>
      </div>
    </div>
  );
};

export default Equipe;

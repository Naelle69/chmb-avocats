import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";
import PracticeAreasSection from "../components/domaines/PracticeAreasSection";

const Domaines: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";

  return (
    <div className={`py-10 md:py-32 ${pageBg}`}>
      <div className="max-w-7xl mx-auto px-4 mt-40 md:mt-30 ">
        <PracticeAreasSection />
      </div>
    </div>
  );
};

export default Domaines;

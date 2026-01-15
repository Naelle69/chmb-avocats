import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";
import CabinetIntroSection from "../components/cabinet/CabinetIntroSection";
import CabinetPhilosophySection from "../components/cabinet/CabinetPhilosophySection";

const Cabinet: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";

  return (
    <div className={`py-15 md:py-32 ${pageBg}`}>
      <div className="max-w-7xl mx-auto px-4 mt-40 md:mt-30 ">
        <header className=" pb-10 md:pb-15">
          <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
            Institution
          </span>
          <h1 className={`text-2xl md:text-5xl font-bold serif mt-3 mb-5 ${titleColor}`}>
            Le Cabinet CHMB AVOCATS
          </h1>
          <div className="h-1 w-24 bg-[#cb9966]"></div>
        </header>

        <CabinetIntroSection />
        <CabinetPhilosophySection />
      </div>
    </div>
  );
};

export default Cabinet;

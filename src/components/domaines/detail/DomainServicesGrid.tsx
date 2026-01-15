import React from "react";
import { CheckCircle } from "lucide-react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";
import type { PracticeAreaDetailCard } from "../../../types/practiceArea";

type Props = { cards: PracticeAreaDetailCard[] };


const DomainServicesGrid: React.FC<Props> = ({ cards }) => {
  const { settings } = useAccessibility();

  const boxBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const border = "border-l-4 border-[#cb9966]";
  const listText = settings.darkMode ? "text-gray-400" : "text-gray-500";
  const titleText = settings.darkMode ? "text-white" : "text-[#081120]";

  if (!cards?.length) return null;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {cards.slice(0, 2).map((c) => (
        <div key={c.label} className={`p-8 ${boxBg} ${border}`}>
          <h3 className={`text-xl font-bold serif mb-4 ${titleText}`}>{c.label}</h3>
          <ul className={`space-y-3 text-sm ${listText}`}>
            {(c.items ?? []).map((it) => (
              <li key={it} className="flex gap-2">
                <CheckCircle size={14} className="text-[#cb9966] shrink-0 mt-1" />
                {it}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default DomainServicesGrid;

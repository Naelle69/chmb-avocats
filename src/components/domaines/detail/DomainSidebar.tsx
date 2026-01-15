import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useAccessibility } from "../../common/accessibility/use-accessibility";

type Props = {
  currentSlug: string;
  domains: { id: number; title: string; slug: string }[];
};

const DomainSidebar: React.FC<Props> = ({ currentSlug, domains }) => {
  const { settings } = useAccessibility();

  const consultBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#081120]";
  const listBg = settings.darkMode ? "bg-[#0a1930]" : "bg-white";
  const listBorder = settings.darkMode ? "border-white/5" : "border-gray-100";
  const listText = settings.darkMode ? "text-gray-300" : "text-[#081120]";

  const otherDomains = useMemo(
    () => domains.filter((d) => d.slug !== currentSlug),
    [domains, currentSlug]
  );

  return (
    <aside className="space-y-8">
      {/* Consultation */}
      <div className={`p-6 md:p-8 ${consultBg} text-white rounded-sm shadow-xl`}>
        <h3 className="text-2xl font-bold serif mb-6 border-b border-[#cb9966] pb-2">
          Consultation
        </h3>
        <p className="text-sm text-gray-400 mb-8 leading-relaxed">
          Besoin d&apos;un avis juridique immédiat sur votre situation ? Réservez votre consultation
          en ligne ou au cabinet.
        </p>
        <Link
          to="/contact"
          className="w-full bg-[#cb9966] hover:bg-[#b38859] py-4 flex items-center justify-center font-bold uppercase tracking-widest text-xs transition-all"
        >
          Prendre RDV <ChevronRight size={16} />
        </Link>
      </div>

      {/* Autres Expertises */}
      <div className={`p-6 md:p-8 ${listBg} border ${listBorder} shadow-sm`}>
        <h4 className={`font-bold serif mb-6 text-lg ${listText}`}>Autres Expertises</h4>

        <ul className="divide-y divide-gray-50 dark:divide-white/5">
          {otherDomains.map((d) => (
            <li key={d.id} className="py-3">
              <Link
                to={`/domaines/${d.slug}`}
                className={`flex items-center justify-between text-sm hover:text-[#cb9966] transition-colors ${listText}`}
              >
                {d.title}
                <ChevronRight size={14} className="text-[#cb9966]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default DomainSidebar;

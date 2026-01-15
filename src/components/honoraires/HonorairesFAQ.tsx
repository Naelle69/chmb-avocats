import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

type Faq = { q: string; a: string };

const HonorairesFAQ: React.FC = () => {
  const { settings } = useAccessibility();
  const [open, setOpen] = useState<number | null>(0);

  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const boxBg = settings.darkMode ? "bg-[#0a1930]" : "bg-white";
  const boxBorder = settings.darkMode ? "border-white/5" : "border-gray-100";

  const faqs: Faq[] = [
    {
      q: "Quels sont les modes de facturation ?",
      a: "Forfait, taux horaire, et/ou honoraire de résultat selon le dossier. Une convention d’honoraires peut formaliser les conditions.",
    },
    {
      q: "Puis-je régler en plusieurs fois ?",
      a: "Selon le dossier, un échéancier peut être envisagé. Cela se discute lors du premier rendez-vous.",
    },
    {
      q: "Les frais annexes sont-ils inclus ?",
      a: "Non. Les frais (huissier, timbres fiscaux, traductions, etc.) sont distincts et annoncés dès que possible.",
    },
  ];

  return (
    <section>
      <div className="max-w-3xl mb-10">
        <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
          Questions
        </span>
        <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>FAQ</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((f, idx) => {
          const isOpen = open === idx;

          return (
            <div key={f.q} className={`border ${boxBorder} ${boxBg}`}>
              <button
                type="button"
                className={[
                  "w-full flex items-center justify-between gap-6 p-5 text-left",
                  "transition-colors",
                  settings.darkMode ? "hover:bg-white/5" : "hover:bg-gray-50",
                ].join(" ")}
                onClick={() => setOpen(isOpen ? null : idx)}
              >
                <span className={`font-bold text-lg serif ${titleColor}`}>{f.q}</span>

                <ChevronDown
                  size={18}
                  className={[
                    "text-[#cb9966]",
                    "transition-transform",
                    isOpen ? "rotate-180" : "",
                  ].join(" ")}
                />
              </button>

              {isOpen ? (
                <div className={`px-6 pb-6 text-sm leading-relaxed ${textColor}`}>
                  {f.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HonorairesFAQ;

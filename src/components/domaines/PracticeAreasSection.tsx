import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Globe,
  Home as HomeIcon,
  Users,
  Briefcase,
  Scale,
  Building,
  Cpu,
} from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

type PracticeAreaDTO = {
  id: number;
  title: string;
  slug: string;
  iconKey: string | null;
  cardIntro: string | null;
  isActive: boolean;
  position: number;
};

const DomainIconMap: Record<string, LucideIcon> = {
  Globe,
  Home: HomeIcon,
  Users,
  Briefcase,
  Scale,
  Building,
  Cpu,
};

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

const FALLBACK: PracticeAreaDTO[] = [
  {
    id: 1,
    title: "Droit social",
    slug: "droit-social",
    iconKey: "Briefcase",
    cardIntro:
      "Accompagnement employeurs et salariés : contrat, rupture, contentieux prud’homal et conformité.",
    isActive: true,
    position: 1,
  },
  {
    id: 2,
    title: "Droit immobilier",
    slug: "droit-immobilier",
    iconKey: "Home",
    cardIntro:
      "Conseil et contentieux : baux, ventes, copropriété, litiges, expertise et procédures.",
    isActive: true,
    position: 2,
  },
  {
    id: 3,
    title: "Droit des sociétés",
    slug: "droit-des-societes",
    iconKey: "Building",
    cardIntro:
      "Création, gouvernance, opérations courantes, restructurations et sécurisation contractuelle.",
    isActive: true,
    position: 3,
  },
  {
    id: 4,
    title: "Droit pénal",
    slug: "droit-penal",
    iconKey: "Scale",
    cardIntro:
      "Assistance et défense : garde à vue, instruction, audience, victimes et préjudice.",
    isActive: true,
    position: 4,
  },
  {
    id: 5,
    title: "Droit des étrangers",
    slug: "droit-des-etrangers",
    iconKey: "Globe",
    cardIntro:
      "Titres de séjour, visas, regroupement familial, naturalisation et contentieux administratif.",
    isActive: true,
    position: 5,
  },
  {
    id: 6,
    title: "Droit de la famille",
    slug: "droit-de-la-famille",
    iconKey: "Users",
    cardIntro:
      "Divorce, séparation, autorité parentale, pension, successions et protection des proches.",
    isActive: true,
    position: 6,
  },
  {
    id: 7,
    title: "Droit de l’informatique",
    slug: "droit-de-l-informatique",
    iconKey: "Cpu",
    cardIntro:
      "Contrats IT, données personnelles, cybersécurité, e-réputation et contentieux numérique.",
    isActive: true,
    position: 7,
  },
];

const PracticeAreasSection: React.FC = () => {
  const { settings } = useAccessibility();

  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const subtitleColor = settings.darkMode ? "text-gray-300" : "text-gray-600";
  const ruleBg = "bg-[#cb9966]";

  const cardBase = settings.darkMode
    ? "bg-[#0a1930] border-white/5"
    : "bg-gray-50 border-gray-100";

  const cardHover = settings.darkMode
    ? "hover:bg-[#0f2440]"
    : "hover:bg-[#081120]";

  const cardTitleBase = settings.darkMode ? "text-white" : "text-[#081120]";
  const cardTextBase = settings.darkMode ? "text-gray-400" : "text-gray-500";

  // ✅ Affichage immédiat (fallback)
  const [items, setItems] = useState<PracticeAreaDTO[]>(FALLBACK);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/practice-areas`, {
          headers: { Accept: "application/json" },
        });

        if (!res.ok) return;

        const data = (await res.json()) as PracticeAreaDTO[];
        if (!alive) return;

        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      } catch {
        // ✅ silencieux : on garde le fallback
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const domains = useMemo(() => {
    return items
      .filter((d) => d.isActive)
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  }, [items]);

  return (
    <section>
      <div>
        <header className="pb-10 md:pb-15">
          <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
            Nos expertises
          </span>

          <h1
            className={`text-2xl md:text-5xl font-bold serif mt-4 mb-4 md:mb-8 ${titleColor}`}
          >
            Nos Domaines d&apos;Intervention
          </h1>

          <div className={`h-1 w-24 ${ruleBg} mb-10`} />

          <p className={`text-md md:text-lg max-w-4xl ${subtitleColor}`}>
            Un accompagnement spécialisé dans les branches clés du droit pour une
            défense optimale de vos intérêts.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {domains.map((domain) => {
            const iconKey = domain.iconKey ?? "";
            const Icon = DomainIconMap[iconKey] ?? Scale;

            return (
              <Link
                key={domain.id}
                to={`/domaines/${domain.slug}`}
                state={{ domain }}
                className={[
                  "group p-5 md:p-10 border transition-all duration-300 flex flex-col items-center text-center rounded-sm",
                  cardBase,
                  cardHover,
                  "hover:text-white",
                ].join(" ")}
              >
                <div
                  className={[
                    "w-14 h-14 flex items-center justify-center mb-6 transition-all",
                    settings.darkMode ? "bg-[#081120]" : "bg-[#cb9966]/10",
                    "group-hover:bg-[#cb9966] group-hover:rotate-6",
                  ].join(" ")}
                >
                  <Icon
                    size={28}
                    className="text-[#cb9966] group-hover:text-white transition-colors"
                  />
                </div>

                <h3
                  className={[
                    "text-xl font-bold serif mb-3 md:mb-4 transition-colors",
                    cardTitleBase,
                    "group-hover:text-white",
                  ].join(" ")}
                >
                  {domain.title}
                </h3>

                <p
                  className={[
                    "text-sm leading-relaxed mb-6 transition-colors",
                    cardTextBase,
                    "group-hover:text-gray-200",
                  ].join(" ")}
                >
                  {domain.cardIntro ?? ""}
                </p>

                <span className="mt-auto text-xs font-bold uppercase tracking-widest text-[#cb9966] flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                  En savoir plus <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreasSection;

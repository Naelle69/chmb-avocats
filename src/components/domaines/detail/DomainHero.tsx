import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

type Props = {
  domainTitle: string;
  subtitle?: string | null;
  coverUrl?: string | null;
};

const DomainHero: React.FC<Props> = ({ domainTitle, subtitle, coverUrl }) => {
  return (
    <section className="bg-[#081120] text-white pb-15 md:pb-24 pt-40 md:pt-60 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src={coverUrl ?? "https://picsum.photos/seed/legal/1920/1080"}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <Link
          to="/domaines"
          className="inline-flex items-center gap-2 text-[#cb9966] text-xs font-bold uppercase tracking-widest mb-4 md:mb-8 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} /> Retour aux domaines
        </Link>

        <h1 className="text-2xl md:text-5xl font-bold serif mb-4 md:mb-6">
          {domainTitle}
        </h1>

        {subtitle ? (
          <p className="text-md md:text-lg text-gray-300 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
};


export default DomainHero;

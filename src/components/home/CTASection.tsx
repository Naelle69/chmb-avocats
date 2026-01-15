import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a1930] text-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 leading-tight">
          Prêt à discuter de votre <span className="text-[#cb9966]">projet juridique</span> ?
        </h2>

        <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto">
          Contactez notre cabinet pour une première consultation personnalisée à Perpignan ou à distance.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link
            to="/contact"
            className="bg-[#cb9966] hover:bg-[#b38859] px-10 py-5 font-bold tracking-[0.2em] uppercase transition-all shadow-xl"
          >
            Prendre un RDV
          </Link>

          <a
            href="tel:+3304XXXXXXXX"
            className="border border-white/25 hover:bg-white/10 px-10 py-5 font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-3"
          >
            <Phone size={18} /> Appeler le cabinet
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;

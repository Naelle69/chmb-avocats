import React from "react";
import { Link } from "react-router-dom";
import { useAccessibility } from "../common/accessibility/use-accessibility";


const HeroSection: React.FC = () => {
  const { settings } = useAccessibility();
  return (
      <section className="relative h-screen pt-20 md:pt-34 flex items-center bg-[#081120] overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-150 h-150 bg-[#cb9966] blur-[120px] -translate-y-1/2 translate-x-1/2 rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-100 h-100 bg-[#0a1930] blur-[100px] translate-y-1/2 -translate-x-1/2 rounded-full border border-white/10"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-in fade-in slide-in-from-left-8 duration-1000">
            <span className="inline-block text-[#cb9966] font-bold tracking-[0.3em] uppercase mb-4 text-xs">Expertise Sans Frontières</span>
            <h1 className="text-2xl md:text-5xl font-bold serif mt-4 mb-4 md:mb-8">
              Me Hervé MASSOSSO <br/> <span className="text-[#cb9966]">Défense & Conseil</span> entre la France et le Gabon.
            </h1>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-xl">
              Inscrit au Barreau de Perpignan, le cabinet CHMB AVOCATS vous accompagne avec rigueur et humanité dans vos démarches juridiques les plus complexes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-[#cb9966] hover:bg-[#b38859] text-white px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all shadow-xl text-center">
                Prendre rendez-vous
              </Link>
              <Link to="/domaines" className="border border-white/20 hover:bg-white/10 text-white px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all text-center">
                Nos Domaines
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative group">
            <div className="absolute -inset-4 border border-[#cb9966]/30 -rotate-3 transition-transform group-hover:rotate-0"></div>
            <img src="https://picsum.photos/seed/law/800/1000" alt="Maître MASS" className="relative w-full grayscale-[0.2] shadow-2xl" />
            <div className={`absolute bottom-8 -right-8 p-6 shadow-2xl border-l-4 border-[#cb9966] max-w-xs
              ${settings.darkMode ? 'bg-[#0a1930] text-white' : 'bg-white text-[#081120]'}
            `}>
              <p className="italic text-sm mb-2 opacity-80">"Ma rigueur au service de vos droits."</p>
              <p className="font-bold serif">- Me MASSOSSO</p>
            </div>
          </div>
        </div>
      </section>
  );
};

export default HeroSection;

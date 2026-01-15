import React from "react";
import { Link } from "react-router-dom";
import {
  Scale,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  ArrowUpRight,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#081120] text-white pt-12 md:pt-20 pb-8 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 border-b border-white/10 pb-10 md:pb-16">
        {/* Identity */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Scale className="text-[#cb9966]" size={32} />
            <span className="text-2xl font-bold tracking-widest serif">
              CHMB AVOCATS
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Cabinet d&apos;avocat engagé pour la défense de vos droits et
            intérêts, intervenant avec rigueur entre la France et le Gabon.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 bg-white/5 hover:bg-[#cb9966] rounded-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cb9966]/60"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white/5 hover:bg-[#cb9966] rounded-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cb9966]/60"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 md:mb-8 serif border-b border-[#cb9966] pb-2 inline-block">
            Plan du site
          </h4>
          <ul className="space-y-3 md:space-y-4 text-sm text-gray-400">
            <li>
              <Link to="/" className="hover:text-[#cb9966] transition-colors flex items-center gap-2">
                Accueil <ArrowUpRight size={14} />
              </Link>
            </li>
            <li>
              <Link to="/cabinet" className="hover:text-[#cb9966] transition-colors flex items-center gap-2">
                Le Cabinet <ArrowUpRight size={14} />
              </Link>
            </li>
            <li>
              <Link to="/equipe" className="hover:text-[#cb9966] transition-colors flex items-center gap-2">
                Notre Équipe <ArrowUpRight size={14} />
              </Link>
            </li>
            <li>
              <Link to="/domaines" className="hover:text-[#cb9966] transition-colors flex items-center gap-2">
                Domaines d&apos;intervention <ArrowUpRight size={14} />
              </Link>
            </li>
            <li>
              <Link to="/actualites" className="hover:text-[#cb9966] transition-colors flex items-center gap-2">
                Actualités <ArrowUpRight size={14} />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6 md:mb-8 serif border-b border-[#cb9966] pb-2 inline-block">
            Contact
          </h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="text-[#cb9966] shrink-0" size={18} />
              <span>4 Rue des Juristes, 66000 Perpignan, France</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="text-[#cb9966] shrink-0" size={18} />
              <span>Boulevard Triomphal, Libreville, Gabon</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-[#cb9966] shrink-0" size={18} />
              <span>+33 04 XX XX XX XX</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-[#cb9966] shrink-0" size={18} />
              <span>contact@chmb-avocats.com</span>
            </li>
          </ul>
        </div>

        {/* Client Area */}
        <div>
          <h4 className="text-lg font-bold mb-6 md:mb-8 serif border-b border-[#cb9966] pb-2 inline-block">
            Espace Client
          </h4>
          <p className="text-sm text-gray-400 mb-6">
            Accédez à votre dossier sécurisé et consultez l&apos;avancement de
            vos procédures.
          </p>
          <button className="w-full bg-[#cb9966] hover:bg-[#b38859] text-white py-3 font-bold transition-colors shadow-lg flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cb9966]/60">
            ACCÉDER À L&apos;ESPACE <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 text-center md:text-left">
        <p>&copy; 2024 CHMB AVOCATS. Tous droits réservés.</p>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-3">
          <Link to="/mentions-legales" className="hover:text-[#cb9966] transition-colors">
            Mentions Légales
          </Link>
          <Link to="/cgu" className="hover:text-[#cb9966] transition-colors">
            CGU
          </Link>
          <Link to="/politique-de-confidentialite" className="hover:text-[#cb9966] transition-colors">
            Politique de Confidentialité
          </Link>
          <Link to="/gestion-des-cookies" className="hover:text-[#cb9966] transition-colors">
            Gestion des Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

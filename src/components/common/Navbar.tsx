import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sun,
  Moon,
  Type,
  Contrast,
  Eye,
  Menu,
  X,
  MapPin,
  Phone,
  Scale,
} from "lucide-react";
import { useAccessibility } from "./accessibility/use-accessibility";

const Navbar: React.FC = () => {
  const {
    settings,
    toggleDarkMode,
    toggleHighContrast,
    toggleUnderlineLinks,
    toggleDaltonism,
    setFontSize,
  } = useAccessibility();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const brandTextColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const navLinkBaseColor = settings.darkMode ? "text-white/80" : "text-[#081120]/80";
  const navLinkHoverColor = "hover:text-[#cb9966]";
  const navLinkActiveColor = "text-[#081120]";

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Le Cabinet", path: "/cabinet" },
    { name: "Équipe", path: "/equipe" },
    { name: "Domaines", path: "/domaines" },
    { name: "Honoraires", path: "/honoraires" },
    { name: "Actualités", path: "/actualites" },
  ];

  return (
    <div className="w-full fixed top-0 inset-x-0 z-50">
      {/* Accessibility Bar */}
      <div className="bg-[#0a1930] text-white text-xs py-2 px-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <span className="hidden sm:flex items-center gap-2">
            <MapPin size={14} className="text-[#cb9966]" /> France & Gabon
          </span>
          <span className="flex items-center gap-2">
            <Phone size={14} className="text-[#cb9966]" /> +33 04 XX XX XX XX
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 border-r border-white/20 pr-4">
            <button
              onClick={() => setFontSize("small")}
              className={`p-1 ${settings.fontSize === "small" ? "text-[#cb9966]" : ""}`}
              title="Petite police"
            >
              A
            </button>
            <button
              onClick={() => setFontSize("medium")}
              className={`p-1 ${settings.fontSize === "medium" ? "text-[#cb9966]" : ""}`}
              title="Police normale"
            >
              <span className="text-base font-bold">A</span>
            </button>
            <button
              onClick={() => setFontSize("large")}
              className={`p-1 ${settings.fontSize === "large" ? "text-[#cb9966]" : ""}`}
              title="Grande police"
            >
              <span className="text-lg font-bold">A</span>
            </button>
          </div>

          <button
            onClick={toggleDarkMode}
            className="p-1 hover:text-[#cb9966]"
            title="Mode Nuit/Jour"
          >
            {settings.darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={toggleHighContrast}
            className={`p-1 hover:text-[#cb9966] ${settings.highContrast ? "text-[#cb9966]" : ""}`}
            title="Contraste élevé"
          >
            <Contrast size={16} />
          </button>

          <button
            onClick={toggleUnderlineLinks}
            className={`p-1 hover:text-[#cb9966] ${settings.underlineLinks ? "text-[#cb9966]" : ""}`}
            title="Souligner les liens"
          >
            <Type size={16} className="underline" />
          </button>

          <button
            onClick={toggleDaltonism}
            className={`p-1 hover:text-[#cb9966] ${settings.daltonismMode ? "text-[#cb9966]" : ""}`}
            title="Mode Daltonisme"
          >
            <Eye size={16} />
          </button>
        </div>
      </div>

      {/* Main Nav (FIXED + TRANSPARENT + BLUR) */}
      <nav
        className={[
          "backdrop-blur-md",
          "border-b shadow-sm",
          settings.darkMode
            ? "bg-[#081120]/90 border-white/10"
            : "bg-white/90 border-gray-200/60",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-sm ${
                settings.darkMode ? "bg-[#cb9966]" : "bg-[#081120]"
              }`}
            >
              <Scale className="text-white" size={24} />
            </div>
            <div>
              <span className={`block text-xl font-bold tracking-widest leading-none serif ${brandTextColor}`}>
                CHMB AVOCATS
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#cb9966] mt-1">
                Excellence & Intégrité
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={[
                    "text-sm font-medium tracking-wide uppercase transition-colors",
                    navLinkHoverColor,
                    isActive ? navLinkActiveColor : navLinkBaseColor,
                  ].join(" ")}
                >
                  {link.name}
                </Link>
              );
            })}

            <Link
              to="/contact"
              className="bg-[#cb9966] hover:bg-[#b38859] text-white px-6 py-2.5 text-sm font-bold transition-all shadow-md"
            >
              CONTACT
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden p-2 ${settings.darkMode ? "text-white" : "text-[#081120]"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu (avec blur + bon z-index) */}
        {isMenuOpen && (
          <div
            className={[
              "lg:hidden absolute w-full left-0 top-full z-40",
              "backdrop-blur-md",
              "border-b shadow-xl py-6 px-4",
              settings.darkMode
                ? "bg-[#081120]/95 border-white/10"
                : "bg-white/95 border-gray-200",
            ].join(" ")}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={[
                      "text-lg font-medium p-2 border-b transition-colors",
                      settings.darkMode
                        ? "border-white/10 text-white/85 hover:text-[#cb9966]"
                        : "border-gray-100 text-[#081120]/85 hover:text-[#cb9966]",
                      isActive ? "text-[#cb9966]" : "",
                    ].join(" ")}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <Link
                to="/contact"
                className="bg-[#cb9966] text-white py-3 rounded-sm text-center font-bold mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                PRENDRE RENDEZ-VOUS
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;

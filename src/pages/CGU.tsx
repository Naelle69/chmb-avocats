import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";

const CGU: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`pt-20 pb-24 md:pb-32 ${pageBg}`}>
      <div className="max-w-5xl mx-auto px-4 space-y-8 md:space-y-10">
        <header className="mb-10 md:mb-16">
          <span className="text-[#cb9966] font-bold text-[10px] md:text-xs tracking-widest uppercase">
            Informations légales
          </span>

          <h1 className={`text-4xl md:text-5xl font-bold serif mt-4 mb-4 md:mb-8 ${titleColor}`}>
            Conditions Générales d’Utilisation
          </h1>

          <div className="h-1 w-20 md:w-24 bg-[#cb9966]"></div>
        </header>

        <div className={`space-y-6 md:space-y-7 text-sm md:text-base leading-relaxed ${textColor}`}>
          <p>
            Les présentes Conditions Générales d’Utilisation (CGU) ont pour objet
            de définir les modalités d’accès et d’utilisation du site CHMB AVOCATS.
          </p>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Accès au site
            </h2>
            <p>
              Le site est accessible gratuitement à tout utilisateur disposant
              d’un accès à Internet. Les frais liés à l’accès (matériel,
              connexion Internet) sont à la charge de l’utilisateur.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Contenu du site
            </h2>
            <p>
              Les informations diffusées sur ce site sont fournies à titre
              informatif et ne constituent en aucun cas un conseil juridique
              personnalisé.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Responsabilité
            </h2>
            <p>
              CHMB AVOCATS ne saurait être tenu responsable des erreurs,
              omissions ou d’une mauvaise interprétation des informations
              présentes sur le site.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Propriété intellectuelle
            </h2>
            <p>
              L’ensemble des contenus (textes, images, graphismes, logo)
              présents sur ce site est protégé par le droit de la propriété
              intellectuelle. Toute reproduction est interdite sans autorisation
              préalable.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-4xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Droit applicable
            </h2>
            <p>
              Les présentes CGU sont soumises au droit français. En cas de litige,
              les tribunaux compétents seront ceux du ressort du cabinet.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CGU;

import React from "react";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";

const PolitiqueConfidentialite: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const textColor = settings.darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`pt-20 pb-24 md:pb-32 ${pageBg}`}>
      <div className="max-w-4xl mx-auto px-4 space-y-8 md:space-y-10">
        <header className="mb-10 md:mb-16">
          <span className="text-[#cb9966] font-bold text-[10px] md:text-xs tracking-widest uppercase">
            Données personnelles
          </span>

          <h1 className={`text-4xl md:text-5xl font-bold serif mt-4 mb-4 md:mb-8 ${titleColor}`}>
            Politique de confidentialité
          </h1>

          <div className="h-1 w-20 md:w-24 bg-[#cb9966]"></div>
        </header>

        <div className={`space-y-6 md:space-y-7 text-sm md:text-base leading-relaxed ${textColor}`}>
          <p>
            Le cabinet CHMB AVOCATS attache une importance particulière à la
            protection de vos données personnelles et au respect de votre vie
            privée.
          </p>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Données collectées
            </h2>
            <p>
              Les données collectées via le formulaire de contact sont : nom,
              prénom, adresse email, numéro de téléphone et message.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Finalité du traitement
            </h2>
            <p>
              Ces données sont utilisées exclusivement pour répondre à votre
              demande et ne sont jamais transmises à des tiers.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Conservation des données
            </h2>
            <p>
              Les données sont conservées pour une durée strictement nécessaire au
              traitement de votre demande.
            </p>
          </section>

          <section className="space-y-3 md:space-y-4">
            <h2 className={`text-2xl md:text-3xl font-bold serif mb-3 md:mb-4 ${titleColor}`}>
              Vos droits
            </h2>
            <p>
              Conformément au RGPD, vous disposez d’un droit d’accès, de
              rectification, d’opposition et de suppression de vos données.
              <br />
              Vous pouvez exercer ces droits en écrivant à :{" "}
              <strong className={settings.darkMode ? "text-white" : "text-[#081120]"}>
                contact@chmb-avocats.com
              </strong>
            </p>

            <p>7.1 Mention sous ton formulaire de contact (court)

Informations RGPD : Les informations recueillies via ce formulaire sont transmises au cabinet CHMB Avocats afin de traiter votre demande. Elles sont conservées pendant une durée limitée et ne sont pas cédées à des tiers. Vous pouvez exercer vos droits (accès, rectification, suppression, opposition, limitation) en nous contactant à l’adresse indiquée dans la politique de confidentialité.

Tu peux mettre cette mention proche de la case à cocher.

7.2 Politique de confidentialité (version site web)

À adapter avec tes infos exactes (adresse, email, hébergeur). Voici une base conforme “cabinet d’avocats” (sans promesses risquées) :

Politique de confidentialité — CHMB Avocats

1. Responsable de traitement
Le responsable du traitement est le cabinet CHMB Avocats.
Contact : [email de contact] – Adresse : [adresse du cabinet].

2. Données collectées
Nous collectons les données strictement nécessaires à la gestion de votre demande, notamment :

Identité (nom, prénom / nom complet)

Coordonnées (email, téléphone)

Sujet de la demande et contenu du message

Consentement RGPD (case cochée)
Des données techniques peuvent également être collectées (logs serveur, adresse IP) à des fins de sécurité.

3. Finalités
Les données sont traitées pour :

Répondre à vos demandes de contact

Assurer le suivi administratif de votre sollicitation

Sécuriser le site et prévenir la fraude/abus

4. Base légale
Les traitements reposent sur :

Votre consentement (formulaire de contact)

L’intérêt légitime du cabinet (gestion des demandes, sécurité du site)

5. Destinataires
Les données sont destinées aux personnes habilitées au sein du cabinet. Elles peuvent être traitées par des prestataires techniques (hébergeur, maintenance) agissant en sous-traitance.

6. Durée de conservation
Les données issues du formulaire de contact sont conservées pendant une durée proportionnée à la finalité du traitement :

Demandes de contact : durée nécessaire au traitement puis archivage limité (ex. 12 à 36 mois selon votre politique interne).
Tu peux fixer une durée claire (par ex. 24 mois) si tu veux une règle simple.

7. Sécurité
Le cabinet met en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger les données contre l’accès non autorisé, l’altération, la perte ou la divulgation.

8. Vos droits
Conformément au RGPD, vous disposez de droits : accès, rectification, suppression, opposition, limitation, portabilité (selon les cas).
Vous pouvez exercer vos droits en écrivant à : [email RGPD/contact].
Vous disposez également du droit d’introduire une réclamation auprès de la CNIL.

9. Cookies
Le site peut utiliser des cookies techniques nécessaires à son fonctionnement. Les cookies de mesure d’audience/marketing, s’ils existent, nécessitent votre consentement via un bandeau.

10. Mise à jour
Cette politique peut être mise à jour. Date de dernière mise à jour : [à compléter].</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PolitiqueConfidentialite;

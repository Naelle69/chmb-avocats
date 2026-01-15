import React from "react";
import PageHeader from "../components/shared/PageHeader";
import ContactInfoPanel from "../components/contact/ContactInfoPanel";
import ContactFormPanel from "../components/contact/ContactFormPanel";
import { useAccessibility } from "../components/common/accessibility/use-accessibility";

const Contact: React.FC = () => {
  const { settings } = useAccessibility();

  const pageBg = settings.darkMode ? "bg-[#081120]" : "bg-white";

  return (
    <div className={`pt-12 md:pt-20 pb-16 md:pb-32 ${pageBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-40 md:mt-30 ">
        <div className="mb-10 md:mb-16">
          <PageHeader
            eyebrow="Communication"
            title="Contactez le Cabinet"
            subtitle="Nous vous répondons sous 24h ouvrées pour toute demande d'information ou prise de rendez-vous."
            align="left"
            subtitleClassName={
              settings.darkMode ? "text-white" : "text-gray-500"
            }
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ContactInfoPanel />
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ContactFormPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

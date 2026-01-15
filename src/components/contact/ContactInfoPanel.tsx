import React from "react";
import { Clock, InfoIcon, Mail, MapPin, Phone } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

const ContactInfoPanel: React.FC = () => {
  const { settings } = useAccessibility();

  const hoursCardBg = settings.darkMode ? "bg-[#0a1930]" : "bg-[#f9fafc]";
  const hoursBorder = settings.darkMode ? "border-white/5" : "border-gray-100";
  const hoursText = settings.darkMode ? "text-gray-400" : "text-gray-600";

  return (
    <div className="space-y-6 lg:col-span-1">
      {/* Informations */}
      <div className="bg-[#081120] text-white p-4 md:p-8  shadow-xl border border-white/5">
        <h2 className="text-xl font-bold serif mb-8 border-b border-[#cb9966] pb-2 flex gap-4">
          <InfoIcon className="text-[#cb9966] shrink-0" /> Coordonnées
        </h2>

        <ul className="space-y-8">
          <li className="flex gap-4">
            <MapPin className="text-[#cb9966] shrink-0" />
            <div>
              <p className="font-bold text-sm">Cabinet Perpignan</p>
              <p className="text-xs text-gray-400">
                4 Rue des Juristes, 66000 Perpignan, France
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <MapPin className="text-[#cb9966] shrink-0" />
            <div>
              <p className="font-bold text-sm">Cabinet Libreville</p>
              <p className="text-xs text-gray-400">
                Boulevard Triomphal, Libreville, Gabon
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <Phone className="text-[#cb9966] shrink-0" />
            <div>
              <p className="font-bold text-sm">Téléphone</p>
              <p className="text-xs text-gray-400">+33 04 XX XX XX XX</p>
            </div>
          </li>

          <li className="flex gap-4">
            <Mail className="text-[#cb9966] shrink-0" />
            <div>
              <p className="font-bold text-sm">Email</p>
              <p className="text-xs text-gray-400">contact@chmb-avocats.com</p>
            </div>
          </li>
        </ul>
      </div>

      {/* Horaires */}
      <div className={`${hoursCardBg} p-4 md:p-8 border ${hoursBorder}`}>
        <h2
        className={`text-xl font-bold serif mb-8 border-b border-[#cb9966] pb-2 flex items-center gap-3 ${
          settings.darkMode ? "text-white" : "text-[#081120]"
        }`}
        >
          <Clock size={20} className="text-[#cb9966]" /> Horaires
        </h2>

        <ul className={`text-sm space-y-2 ${hoursText}`}>
          <li className="flex justify-between">
            <span>Lun - Ven :</span> <span className="font-bold">09:00 - 18:00</span>
          </li>
          <li className="flex justify-between">
            <span>Samedi :</span> <span className="font-bold">Sur RDV</span>
          </li>
          <li className="flex justify-between">
            <span>Dimanche :</span> <span className="font-bold">Fermé</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ContactInfoPanel;

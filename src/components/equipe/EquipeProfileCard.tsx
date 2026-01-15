import React from "react";
import { Mail, Phone, Linkedin } from "lucide-react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

type EquipeProfileCardProps = {
  imageUrl: string;
  name: string;
  mailto: string;
  phoneHref: string;
  linkedinHref?: string;
};

const EquipeProfileCard: React.FC<EquipeProfileCardProps> = ({
  imageUrl,
  name,
  mailto,
  phoneHref,
  linkedinHref = "#",
}) => {
  const { settings } = useAccessibility();

  const btnBase = settings.darkMode ? "bg-[#0a1930] text-white" : "bg-gray-100 text-[#081120]";
  const btnHover = "hover:bg-[#cb9966] hover:text-white";

  return (
    <div className="sticky top-28 hidden lg:block">
      <img
        src={imageUrl}
        alt={name}
        className="shadow-2xl border-b-8 border-[#cb9966] w-full"
      />

      <div className="mt-8 flex justify-center gap-6">
        <a
          href={`mailto:${mailto}`}
          className={`p-4 ${btnBase} ${btnHover} transition-all rounded-full`}
          aria-label="Envoyer un email"
        >
          <Mail size={24} />
        </a>

        <a
          href={phoneHref}
          className={`p-4 ${btnBase} ${btnHover} transition-all rounded-full`}
          aria-label="Appeler"
        >
          <Phone size={24} />
        </a>

        <a
          href={linkedinHref}
          className={`p-4 ${btnBase} ${btnHover} transition-all rounded-full`}
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
      </div>
    </div>
  );
};

export default EquipeProfileCard;

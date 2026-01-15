import React from "react";
import { useAccessibility } from "../common/accessibility/use-accessibility";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  subtitleClassName?: string;
};

const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  subtitleClassName = "",
}) => {
  const { settings } = useAccessibility();

  const alignment = align === "center" ? "text-center" : "text-left";
  const titleColor = settings.darkMode ? "text-white" : "text-[#081120]";
  const subtitleDefault = "text-[#081120] font-bold tracking-widest uppercase text-xs mt-2";

  return (
    <header className={`${alignment} space-y-3 md:space-y-4`}>
      <span className="text-[#cb9966] font-bold text-xs tracking-widest uppercase">
        {eyebrow}
      </span>

      <h1 className={`text-2xl md:text-5xl font-bold serif mt-4 ${titleColor}`}>
        {title}
      </h1>

      {subtitle ? (
        <p
          className={[
            "max-w-2xl  mb-6 ",
            align === "center" ? "mx-auto" : "",
            subtitleDefault,
            subtitleClassName,
          ].join(" ")}
        >
          {subtitle}
        </p>
      ) : null}

      <div className={`h-1 w-24 bg-[#cb9966] ${align === "center" ? "mx-auto" : ""}`} />
    </header>
  );
};

export default PageHeader;

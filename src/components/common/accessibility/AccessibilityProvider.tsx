import React, { useEffect, useMemo, useState } from "react";
import { AccessibilityContext } from "./AccessibilityContext";
import type {
  AccessibilitySettings,
  AccessibilityContextValue,
  FontSize,
} from "./AccessibilityContext";

const FONT_CLASS: Record<FontSize, string> = {
  small: "font-small",
  medium: "font-medium",
  large: "font-large",
};

export const AccessibilityProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    darkMode: false,
    highContrast: false,
    underlineLinks: false,
    daltonismMode: false,
    fontSize: "medium",
  });

  const toggleDarkMode = () =>
    setSettings((s) => ({ ...s, darkMode: !s.darkMode }));

  const toggleHighContrast = () =>
    setSettings((s) => ({ ...s, highContrast: !s.highContrast }));

  const toggleUnderlineLinks = () =>
    setSettings((s) => ({ ...s, underlineLinks: !s.underlineLinks }));

  const toggleDaltonism = () =>
    setSettings((s) => ({ ...s, daltonismMode: !s.daltonismMode }));

  const setFontSize = (size: FontSize) =>
    setSettings((s) => ({ ...s, fontSize: size }));

  useEffect(() => {
    const root = document.documentElement;

    // Dark mode (déjà OK)
    root.classList.toggle("dark", settings.darkMode);

    // High contrast
    root.classList.toggle("a11y-contrast", settings.highContrast);

    // Underline links
    root.classList.toggle("a11y-underline", settings.underlineLinks);

    // Daltonism mode
    root.classList.toggle("a11y-daltonism", settings.daltonismMode);

    // Font size classes (on enlève les autres, puis on ajoute la bonne)
    root.classList.remove("font-small", "font-medium", "font-large");
    root.classList.add(FONT_CLASS[settings.fontSize]);
  }, [
    settings.darkMode,
    settings.highContrast,
    settings.underlineLinks,
    settings.daltonismMode,
    settings.fontSize,
  ]);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      settings,
      toggleDarkMode,
      toggleHighContrast,
      toggleUnderlineLinks,
      toggleDaltonism,
      setFontSize,
    }),
    [settings]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};

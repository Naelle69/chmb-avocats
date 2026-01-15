import { createContext } from "react";

export type FontSize = "small" | "medium" | "large";

export type AccessibilitySettings = {
  darkMode: boolean;
  highContrast: boolean;
  underlineLinks: boolean;
  daltonismMode: boolean;
  fontSize: FontSize;
};

export type AccessibilityContextValue = {
  settings: AccessibilitySettings;
  toggleDarkMode: () => void;
  toggleHighContrast: () => void;
  toggleUnderlineLinks: () => void;
  toggleDaltonism: () => void;
  setFontSize: (size: FontSize) => void;
};

export const AccessibilityContext =
  createContext<AccessibilityContextValue | null>(null);

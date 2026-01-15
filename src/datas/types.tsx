
export type FontSize = 'small' | 'medium' | 'large';

export interface AccessibilitySettings {
  darkMode: boolean;
  highContrast: boolean;
  fontSize: FontSize;
  underlineLinks: boolean;
  daltonismMode: boolean;
}

export interface Domain {
  id: string;
  title: string;
  description: string;
  icon: string;
  slug: string;
}

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  theme: string; // <-- AJOUT
};


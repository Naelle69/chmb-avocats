export type PracticeAreaListItem = {
  id: number;
  title: string;
  slug: string;
  isActive: boolean;
  position: number;
  cardIntro: string | null;
  iconKey: string | null;
  cardImagePath: string | null;
  cardImageUrl: string | null;
};

export type PracticeAreaDetail = PracticeAreaListItem & {
  presentationTitle: string | null;
  subtitle: string | null;
  introText: string | null;
  interventions: string[];
  detailCards: PracticeAreaDetailCard[];
};

export type PracticeAreaDetailCard = {
  label: string;
  icon?: string | null;
  items: string[];
};

export type PracticeAreaDTO = {
  id: number;
  title: string;
  slug: string;
  isActive: boolean;
  position: number;

  // Card list
  iconKey: string | null;
  cardIntro: string | null;
  cardImagePath: string | null;

  // Detail
  subtitle: string | null;
  introText: string | null;
  interventions: string[];
  detailCards: PracticeAreaDetailCard[];
  presentationTitle: string | null;
};

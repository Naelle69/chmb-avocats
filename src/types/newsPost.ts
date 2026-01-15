export type NewsListItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  theme: string;
  publishedAt: string; // ISO
  position: number;
  isActive: boolean;
  coverImagePath: string | null;
  coverImageUrl: string | null;
};

export type NewsDetail = NewsListItem & {
  content: string;
};

export type BlogPost = {
  id: number | string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  theme: string;
};

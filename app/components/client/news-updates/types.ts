export type HeroData = {
  title: string;
  description: string;
  video: string;
  poster: string;
  button: { link: string; label: string };
};

export type NewsStory = {
  category: string;
  date: string;
  title: string;
  image: string;
  imageAlt: string;
  slug: string;
  article: { heading: string; text: string; bullets?: string[] }[];
};

export type FeaturedNewsData = NewsStory & {
  heading: string;
  excerpt: string;
  detailTitle: string;
};

export type NewsItemData = NewsStory & { id: number };

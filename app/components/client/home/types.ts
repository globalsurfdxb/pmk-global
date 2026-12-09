export type HeroData = {
  title: string;
  description: string;
  video: string;
  poster: string;
  button: { link: string; label: string };
};

export type WhoWeAreData = {
  label: string;
  description: string;
  /** CMS editor HTML; styling via class attributes in the content */
  statement: string;
  stats: { value: string; suffix: string; label: string }[];
  button: { link: string; label: string };
};

export type WhatWeDoData = {
  title: string;
  items: { title: string; image: string; link: string }[];
};

export type MarketsData = {
  /** CMS editor HTML; styling via class attributes in the content */
  title: string;
  items: { title: string; image: string; list: string[] }[];
};

export type WhyPmkData = {
  title: string;
  logo: string;
  /** CMS editor HTML; styling via class attributes in the content */
  description: string;
  tabs: { label: string; title: string; description: string; image: string }[];
};

export type ProjectsData = {
  title: string;
  items: { title: string; location: string; image: string; link: string }[];
  button: { link: string; label: string };
};

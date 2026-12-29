import type { Stat } from "../common/Stats";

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
  /** CMS HTML */
  statement: string;
  stats: Stat[];
  button: { link: string; label: string };
};

export type WhatWeDoData = {
  title: string;
  items: { title: string; image: string; link: string }[];
};

export type MarketsData = {
  /** CMS HTML */
  title: string;
  items: { title: string; image: string; list: string[] }[];
};

export type WhyPmkData = {
  title: string;
  logo: string;
  /** CMS HTML */
  description: string;
  tabs: { label: string; title: string; description: string; image: string }[];
};

export type ProjectsData = {
  title: string;
  items: { title: string; location: string; image: string; link: string }[];
  button: { link: string; label: string };
};

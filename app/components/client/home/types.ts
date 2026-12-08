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
  /** Editor HTML: one <p> per line, <strong> for bold */
  statement: string;
  stats: { value: string; suffix: string; label: string }[];
  button: { link: string; label: string };
};

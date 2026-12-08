import type { HeroData, WhoWeAreData } from "./types";

export const heroData: HeroData = {
  title: "Building What’s Next.",
  description:
    "Advancing construction through innovative thinking, digital solutions, and exceptional project delivery.",
  video: "/assets/videos/hero.mp4",
  poster: "/assets/images/home/hero/hero-poster.jpeg",
  button: { link: "#", label: "Explore PMK Group" },
};

export const whoWeAreData: WhoWeAreData = {
  label: "Who We Are",
  description:
    "We deliver world-class solutions through highly skilled teams and diverse project experience across public and private sectors.",
  statement:
    "<p>We’re a <strong>technology-driven</strong></p><p>construction company built to deliver</p><p><strong>better, smarter, and more efficient</strong></p><p>ways to build.</p>",
  stats: [
    { value: "20", suffix: "+", label: "Years in operation" },
    { value: "500", suffix: "+", label: "Workforce" },
    { value: "400", suffix: "+", label: "Projects Delivered" },
  ],
  button: { link: "#", label: "Read More" },
};

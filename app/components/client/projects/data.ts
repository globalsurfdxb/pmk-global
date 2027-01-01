import type { HeroInnerData } from "../common/HeroInner";
import type { Project } from "./types";

export const heroData: HeroInnerData = {
  title: "Projects",
  image: "/assets/images/projects/banner.jpg",
};

export const introData = {
  title: "Your projects, our people, delivered across the UAE.",
  description:
    "We have delivered a diverse portfolio of high-impact projects across the UAE, spanning luxury villas, mission-critical facilities, industrial developments, large-scale civil works and premium fit-out packages. Our work with leading developers, global consultants and Tier 1 contractors shows our ability to deliver complex scopes on landmark projects consistently, with technical excellence and disciplined delivery.",
};

// Sample service assignments until the project scopes are confirmed.
export const projects: Project[] = [
  {
    title: "Expo 2020 · Motiongate",
    sector: "Commercial",
    slug: "expo-2020-motiongate",
    services: ["Civil Works"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-01.jpg",
    banner: "/assets/images/projects/project-01.jpg",
  },
  {
    title: "USA Pavilion, Expo 2020",
    sector: "Commercial",
    slug: "usa-pavilion-expo-2020",
    services: ["Civil Works", "Fit-Out"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-02.jpg",
    banner: "/assets/images/projects/project-02-banner.jpg",
  },
  {
    title: "Motion Gate",
    sector: "Commercial",
    slug: "motion-gate",
    services: ["Fit-Out"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-03.jpg",
    banner: "/assets/images/projects/project-03.jpg",
  },
  {
    title: "Sobha Hartland 12 Luxury Villas",
    sector: "Commercial",
    slug: "sobha-hartland-12-luxury-villas",
    services: ["Turnkey Construction"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-04.jpg",
    banner: "/assets/images/projects/project-04.jpg",
  },
  {
    title: "MERAAS Outlet Village",
    sector: "Commercial",
    slug: "meraas-outlet-village",
    services: ["Fit-Out"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-05.jpg",
    banner: "/assets/images/projects/project-05.jpg",
  },
  {
    title: "flydubai Headquarters",
    sector: "Commercial",
    slug: "flydubai-headquarters",
    services: ["Civil Works"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-06-thumb.jpg",
    banner: "/assets/images/projects/project-06-banner.jpg",
  },
  {
    title: "UAE Pavilion",
    sector: "Commercial",
    slug: "uae-pavilion",
    services: ["Structural Steel"],
    location: "Dubai",
    thumbnail: "/assets/images/projects/project-07.jpg",
    banner: "/assets/images/projects/project-07.jpg",
  },
];

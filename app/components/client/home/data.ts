import type { CtaData } from "../common/Cta";
import type { HeroData, MarketsData, ProjectsData, WhatWeDoData, WhoWeAreData, WhyPmkData } from "./types";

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
    `<p>We’re a <strong class="font-bold">technology-driven</strong></p><p class="text-[#9A9A9A]">construction company built to deliver</p><p><strong class="font-bold">better, smarter, and more efficient</strong></p><p class="text-[#9A9A9A]">ways to build.</p>`,
  stats: [
    { value: "20", suffix: "+", label: "Years in operation" },
    { value: "500", suffix: "+", label: "Workforce" },
    { value: "400", suffix: "+", label: "Projects Delivered" },
  ],
  button: { link: "#", label: "Read More" },
};

export const whatWeDoData: WhatWeDoData = {
  title: "What We Do",
  items: [
    { title: "Contracting", image: "/assets/images/home/whatWeDo/contracting.jpg", link: "#" },
    { title: "Technical Services", image: "/assets/images/home/whatWeDo/technical-services.jpg", link: "#" },
    { title: "Modular Transport", image: "/assets/images/home/whatWeDo/modular-transport.jpg", link: "#" },
    { title: "Joinery Industry", image: "/assets/images/home/whatWeDo/joinery-industry.jpg", link: "#" },
  ],
};

export const marketsData: MarketsData = {
  title: `Do We Work in Your Market<span class="text-primary">?</span><br />Almost Certainly`,
  items: [
    {
      title: "Turnkey Construction Sectors",
      image: "/assets/images/home/market/1.jpg",
      list: [
        "Data Centers & Mission-Critical Facilities",
        "Residential & Mixed-Use Developments",
        "Commercial & Retail Developments",
        "Refurbishment & Remedial Works",
        "Industrial & Logistics Facilities",
      ],
    },
    {
      title: "Specialist Business Divisions",
      image: "/assets/images/home/market/2.jpg",
      list: [
        "Precast Concrete Works",
        "Transportation & Fleet Services",
        "Structural Steel & Metal Works",
        "Joinery & Interior Woodworks",
      ],
    },
  ],
};

export const whyPmkData: WhyPmkData = {
  title: "Why",
  logo: "/assets/logos/logo-color.svg",
  description: `We <strong class="font-semibold">don't subcontract</strong> our reputation — the workforce, the plant and the <strong class="font-semibold">accountability</strong> are ours`,
  tabs: [
    {
      label: "In-house workforce",
      title: "In-house workforce",
      description:
        "Skilled engineers, supervisors and trades employed directly by PMK. One team, trained to our standards, on every site we run.",
      image: "/assets/images/home/why-pmk/in-house-workforce.jpg",
    },
    {
      label: "Self-performed delivery",
      title: "Self-performed delivery",
      description:
        "Structure, joinery, MEP coordination and finishes by our own teams. Fewer interfaces, fewer claims, one line of responsibility.",
      image: "/assets/images/home/why-pmk/why-pmk-bg.jpg",
    },
    {
      label: "Owned plant & fleet",
      title: "Owned plant & fleet",
      description:
        "Our own machinery and transport fleet keeps programmes moving — no waiting on hire availability, no third-party delays.",
      image: "/assets/images/home/why-pmk/owned-plant-fleet.jpg",
    },
  ],
};

// mixed-use-development / logistics-warehouse are placeholder (dummy) projects with Unsplash images
export const projectsData: ProjectsData = {
  title: "Your Projects, Our People — Delivered Across the UAE",
  items: [
    { title: "USA Pavilion, EXPO 2020", location: "Dubai", image: "/assets/images/home/projects/pr-1.jpg", link: "#" },
    { title: "Motion Gate", location: "Dubai", image: "/assets/images/home/projects/pr-2.jpg", link: "#" },
    { title: "Mixed-Use Development", location: "Abu Dhabi", image: "/assets/images/home/projects/mixed-use-development.jpg", link: "#" },
    { title: "Logistics Warehouse", location: "Sharjah", image: "/assets/images/home/projects/logistics-warehouse.jpg", link: "#" },
  ],
  button: { link: "#", label: "See All Projects" },
};

export const ctaData: CtaData = {
  title: "Tell Us What You're Building",
  description: "Share your vision with us, and let’s explore the right way to bring it to life.",
  button: { label: "Connect With Us", link: "#" },
};

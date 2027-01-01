import type { HeroInnerData } from "../common/HeroInner";

export const heroData: HeroInnerData = {
  title: "Careers",
  image: "/assets/images/careers/banner.jpg",
};

export const introData = {
  title: "Great companies are built by great people.",
  description:
    "by great people. create a paragrph for this Great companies are built by talented people who share a vision, embrace collaboration, and strive for excellence. We believe in empowering individuals, encouraging growth, and creating an environment where every contribution makes a difference.",
};

export const openings = [
  {
    slug: "civil-engineer",
    title: "Civil Engineer",
    department: "Engineering",
    location: "UAE",
    jobType: "Full-time",
    about:
      "We are looking for a Civil Engineer to coordinate site work and review construction plans. You will work with supervisors, consultants, and contractors to resolve technical issues and keep the project on schedule.",
    responsibilities: [
      "Review drawings and specifications before work begins.",
      "Coordinate site inspections with contractors and consultants.",
      "Check material quantities and track deliveries.",
      "Document progress and report technical issues to the project manager.",
    ],
    requirements: [
      "Bachelor’s degree in Civil Engineering.",
      "Experience working on construction sites.",
      "Ability to interpret technical drawings and specifications.",
      "Strong communication and coordination skills.",
    ],
  },
  {
    slug: "site-supervisor",
    title: "Site Supervisor",
    department: "Site Operations",
    discipline: "Engineering",
    city: "Dubai",
    location: "UAE",
    jobType: "Full-time",
    about:
      "We are looking for an experienced Site Supervisor to oversee daily construction site activities, coordinate with project teams, and ensure all work is completed safely, efficiently, and according to project specifications. The ideal candidate will have strong leadership skills and practical knowledge of construction operations.",
    responsibilities: [
      "Supervise daily construction activities and monitor site progress.",
      "Coordinate with engineers, contractors, and site workers.",
      "Ensure work is completed according to project plans and specifications.",
      "Monitor material usage, manpower, and site resources.",
    ],
    requirements: [
      "Diploma or Bachelor's degree in Civil Engineering or a related field.",
      "3–5 years of experience in construction site supervision.",
      "Strong knowledge of construction methods and site operations.",
      "Ability to work in a fast-paced construction environment.",
    ],
  },
];

export type Opening = (typeof openings)[number];

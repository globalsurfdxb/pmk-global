import type { Project } from "./types";

type Details = {
  hero?: string;
  gallery: string[];
  facts: Record<string, string>;
  overview: string;
  scope: Record<string, string[]>;
};

// Shared sample content until project details are supplied by the backend.
export function getProjectDetails(project: Project): Details {
  if (project.slug === "usa-pavilion-expo-2020") return usaPavilion;

  return {
    gallery: [project.image, "/assets/images/home/projects/pr-2.jpg"],
    facts: {
      Client: "Lorem Ipsum",
      "Lead Consultant": "Dolor Sit Amet",
      "Main Contractor": "Lorem Ipsum Dolor Sit Amet",
      Location: project.location,
    },
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    scope: {
      Civil: [
        "lorem ipsum",
        "dolor sit amet consectetur adipiscing elit",
        "sed do eiusmod tempor incididunt",
      ],
      "Fit-out": [
        "ut labore et dolore magna aliqua",
        "enim ad minim",
        "quis nostrud",
        "exercitation ullamco laboris",
        "nisi ut aliquip",
        "commodo",
      ],
    },
  };
}

const usaPavilion: Details = {
  hero: "/assets/images/projects/project-02-banner.jpg",
  gallery: [
    "/assets/images/projects/project-02-gallery/gallery-img-1-img.jpg",
    "/assets/images/projects/project-02-gallery/gallery-img-2-img.jpg",
    "/assets/images/projects/project-02-gallery/gallery-img-3-img.jpg",
    "/assets/images/projects/project-02-gallery/gallery-img-4-img.jpg",
  ],
  facts: {
    Client: "Bureau Expo 2020",
    "Lead Consultant": "Khatib & Alami",
    "Main Contractor": "PMK Group & Electra Exhibitions LLC (JV)",
    Location: "USA Pavilion, Expo 2020 Dubai",
  },
  overview:
    "The USA Pavilion at Expo 2020 celebrated America’s greatest export: innovation. It showcased the country’s achievements and its spirit of mobility. PMK was awarded the civil and fit-out packages for this fast-track project, and delivered on time without compromising quality or safety.",
  scope: {
    Civil: [
      "earthworks",
      "substructure concrete works and waterproofing",
      "superstructure concrete works",
    ],
    "Fit-out": [
      "full package of masonry walls and plaster",
      "doors, tiling",
      "toilet cubicles",
      "gypsum walls and ceilings",
      "paint and wallpaper",
      "joinery",
    ],
  },
};

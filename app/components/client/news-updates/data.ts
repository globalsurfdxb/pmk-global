import type { HeroInnerData } from "../common/HeroInner";
import type { FeaturedNewsData, NewsItemData } from "./types";

export const heroData: HeroInnerData = {
  title: "News & Updates",
  image: "/assets/images/news-updates/banner.jpg",
};

export const featuredNewsData: FeaturedNewsData = {
  heading: "Featured News",
  slug: "pmk-group-now-g-unlimited",
  detailTitle: "PMK Group Now G+Unlimited:\nA New Era Begins",
  category: "Company News",
  date: "2026-11-26",
  title: "PMK Group now G+Unlimited: a new era begins.",
  image: "/assets/images/news-updates/featured-news.jpg",
  imageAlt: "PMK Group team celebrating a safety milestone at a construction site",
  excerpt:
    "At the end of 2025, PMK Group expanded its contracting licence to include G+Unlimited, authorising us to build full-scale high-rise towers. The milestone marks our move from villas to high-rise developments.",
  article: [
    {
      heading: "A New Chapter in Our Journey",
      text: "PMK Group is proud to announce a new chapter in its journey with G+Unlimited. This milestone represents an important step forward in our continued growth, strengthening our capabilities and reinforcing our commitment to delivering exceptional construction solutions across the UAE and the wider Middle East.\nSince beginning our journey in Ireland in 2001 and bringing our business to the UAE in 2006, we have continued to evolve into a respected multi-discipline contractor, built on experience, technical expertise and a commitment to quality.",
    },
    {
      heading: "Building on a Strong Foundation",
      text: "With more than 20 years of industry experience and a dedicated in-house workforce of over 500 professionals, PMK Group has established a strong foundation for delivering complex construction projects.\nOur approach combines:",
      bullets: [
        "Multi-discipline construction expertise.",
        "Skilled in-house professionals.",
        "ISO-aligned management systems.",
        "Efficient project execution.",
        "Consistent quality and safety standards.",
      ],
    },
    {
      heading: "Looking Ahead: Unlimited Possibilities",
      text: "The G+Unlimited milestone reflects our ambition to keep moving forward, embrace new opportunities and deliver greater value to our clients and partners.\nAs we enter this new era, our focus remains on building lasting partnerships, strengthening our capabilities and shaping the future of construction through innovation, precision and excellence.",
    },
  ],
};

// Sample article bodies pending final editorial copy.
export const newsListData: NewsItemData[] = [
  {
    id: 1,
    article: [
      {
        heading: "From drawings to site work",
        text: "A project drawing can bring several trades together around one decision. Before work starts, engineers and site teams review dimensions, access routes and the order of installation. Catching a conflict at this stage can prevent costly changes later.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Delivering Complex Projects Across the UAE",
    image: "/assets/images/news-updates/news-01.jpg",
    imageAlt: "Construction team reviewing project drawings",
    slug: "delivering-complex-projects-across-the-uae",
  },
  {
    id: 2,
    article: [
      {
        heading: "Checking the details",
        text: "An inspection starts with a clear understanding of what the team is building. Engineers compare the drawings with the work on site, record any differences and agree on what needs to change before the next stage begins.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Recognising Our Commitment to Quality and Excellence",
    image: "/assets/images/news-updates/news-02.jpg",
    imageAlt: "Engineers discussing construction site requirements",
    slug: "recognising-our-commitment-to-quality-and-excellence",
  },
  {
    id: 3,
    article: [
      {
        heading: "Sharing experience on site",
        text: "When experienced team members walk a site with new colleagues, they can point out details that a drawing alone cannot show. Those conversations help crews understand the work ahead and raise questions early.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Building Stronger Communities Through Our People",
    image: "/assets/images/news-updates/news-03.jpg",
    imageAlt: "Construction team working together on site",
    slug: "building-stronger-communities-through-our-people",
  },
  {
    id: 4,
    article: [
      {
        heading: "Planning a high-rise build",
        text: "On a residential tower, several floors can be at different stages of construction at the same time. Planning deliveries and lift access helps crews move between structural work, services and interior finishes.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Delivering Complex Projects Across the UAE",
    image: "/assets/images/news-updates/news-04.jpg",
    imageAlt: "High-rise residential buildings under construction",
    slug: "delivering-complex-projects-across-the-uae-2",
  },
  {
    id: 5,
    article: [
      {
        heading: "Preparing the ground",
        text: "Before excavation begins, site teams review ground conditions, existing utilities and access for machinery. A clear plan for moving people and equipment helps keep the work area safe.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Delivering Complex Projects Across the UAE",
    image: "/assets/images/news-updates/news-05.jpg",
    imageAlt: "Construction workers and excavation machinery on site",
    slug: "delivering-complex-projects-across-the-uae-3",
  },
  {
    id: 6,
    article: [
      {
        heading: "Quality at every level",
        text: "Once a concrete slab is poured, much of the work underneath is hidden. Checking reinforcement, openings and service routes before the pour gives the team a chance to correct issues while they are still accessible.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Recognising Our Commitment to Quality and Excellence",
    image: "/assets/images/news-updates/news-06.jpg",
    imageAlt: "Aerial view of a high-rise construction project",
    slug: "recognising-our-commitment-to-quality-and-excellence-2",
  },
  {
    id: 7,
    article: [
      {
        heading: "Working across disciplines",
        text: "A site walk brings designers, engineers and supervisors together to review progress. Comparing observations helps each team understand how its decisions affect the people who will work in the same space next.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Building Stronger Communities Through Our People",
    image: "/assets/images/news-updates/news-07.jpg",
    imageAlt: "Construction professionals reviewing project plans",
    slug: "building-stronger-communities-through-our-people-2",
  },
  {
    id: 8,
    article: [
      {
        heading: "Coordinating work at height",
        text: "As a tower rises, the route for each delivery changes. Coordinating crane time, loading areas and access to upper floors helps crews receive materials when they need them.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Delivering Complex Projects Across the UAE",
    image: "/assets/images/news-updates/news-08.jpg",
    imageAlt: "High-rise towers under construction",
    slug: "delivering-complex-projects-across-the-uae-4",
  },
  {
    id: 9,
    article: [
      {
        heading: "Connecting the site and design teams",
        text: "On a high-rise project, a small change to one floor can affect the floors above it. Sharing updated drawings and reviewing changes with site supervisors helps teams plan the next phase of work.",
      },
    ],
    category: "Company News",
    date: "2026-11-26",
    title: "Delivering Complex Projects Across the UAE",
    image: "/assets/images/news-updates/news-08.jpg",
    imageAlt: "High-rise towers under construction",
    slug: "delivering-complex-projects-across-the-uae-5",
  },
];

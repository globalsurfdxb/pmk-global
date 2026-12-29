import { companyStats } from "../common/companyStats";
import type { HeroInnerData } from "../common/HeroInner";
import type { FeaturesData } from "./sections/FeaturesSection";
import type { LegacyData } from "./sections/Legacy";
import type { MainData } from "./sections/Main";
import type { OurJourneyData } from "./sections/OurJourney";
import type { OurStoryData } from "./sections/OurStory";
import type { SQSData } from "./sections/SQS";
import type { VisionMissionData } from "./sections/VisionMission";

export const heroData: HeroInnerData = {
  title: "Company Overview",
  image: "/assets/images/about-us/bnr.jpg",
};

export const legacyData: LegacyData = {
  title: "Proven UAE Legacy",
  video: "/assets/videos/about-us-vdo.mp4",
  introduction:
    "For over two decades we have delivered key scopes on some of the UAE's most iconic developments: landmark destinations, high-security facilities, industrial complexes and major community projects.",
  description:
    "We work alongside renowned developers, global consultants and Tier 1 main contractors, and our reputation has brought us repeat business and long-lasting partnerships. Our clients include government departments, local authorities, multinational organisations and private clients.",
};

export const featuresData: FeaturesData = {
  title: "Why the Market Trusts PMK",
  items: [
    {
      title: "On-time delivery",
      description: "disciplined planning and rapid response to site challenges.",
      icon: "/assets/images/about-us/icons/one-time-delivery.svg",
    },
    {
      title: "Cost integrity",
      description: "transparent cost control and honest reporting, backed by strong commercial management.",
      icon: "/assets/images/about-us/icons/cost-integrity.svg",
    },
    {
      title: "Technical confidence",
      description: "high-rise engineering capability, now part of our team.",
      icon: "/assets/images/about-us/icons/technical-confidence.svg",
    },
    {
      title: "A client-first approach",
      description: "we listen, we adapt, and we deliver what we promise.",
      icon: "/assets/images/about-us/icons/a-client-first-approach.svg",
    },
  ],
};

export const sqsData: SQSData = {
  title: "SQS: Safety, Quality, Speed",
  description: "Our core values, trained into every team.",
  items: [
    {
      title: "Quality",
      description: "a zero-incident mindset across all operations.",
      image: "/assets/images/about-us/sqs.jpg",
    },
    // Placeholder copy and images for Safety and Speed.
    {
      title: "Safety",
      description: "daily safety checks before work begins.",
      image: "/assets/images/home/why-pmk/in-house-workforce.jpg",
    },
    {
      title: "Speed",
      description: "coordinated crews keep projects on schedule.",
      image: "/assets/images/home/why-pmk/owned-plant-fleet.jpg",
    },
  ],
};

export const visionMissionData: VisionMissionData = {
  title: "Vision and Mission",
  image: "/assets/images/about-us/mission-vision-bg.png",
  items: [
    {
      title: "Vision",
      icon: "/assets/images/about-us/icons/vision.svg",
      description: "to be a recognised leader in the delivery, innovation\n and quality of construction.",
    },
    {
      title: "Mission",
      icon: "/assets/images/about-us/icons/mission.svg",
      description:
        "to work with clients from concept to completion, advising on and providing the best ways to complete projects successfully and achieve the greatest benefit for all our stakeholders.",
    },
  ],
};

// Placeholder milestones and images until the final timeline is available.
export const ourJourneyData: OurJourneyData = {
  title: "Our Journey",
  milestones: [
    {
      year: "2006",
      title: "Entered the UAE market.",
      focus: "Fit-out and joinery",
      description: "Expanded into full interior fit-out and joinery services.",
      image: "/assets/images/about-us/journey-2026.jpg",
    },
    {
      year: "2025",
      title: "Expanded our project portfolio.",
      focus: "Industrial construction",
      description: "Delivered larger logistics and warehouse projects across the UAE.",
      image: "/assets/images/home/projects/logistics-warehouse.jpg",
    },
    {
      year: "2001",
      title: "Started in Ireland.",
      focus: "Our first team",
      description: "Brought together a small team of builders for our first projects.",
      image: "/assets/images/about-us/story.jpg",
    },
  ],
};

export const ourStoryData: OurStoryData = {
  title: "Our story",
  image: "/assets/images/about-us/story.jpg",
  imageAlt: "PMK Group team in hard hats and work uniforms",
  description:
    "PMK Group's journey began in Ireland in 2001. In 2006 we brought the business to the United Arab Emirates, and over the years that followed we dedicated ourselves to serving the Middle East market. Today we are a respected multi-discipline contractor, with more than 20 years of experience, a 500+ in-house workforce and ISO-aligned management systems. We execute complex projects with discipline, speed and uncompromising quality.",
  stats: [...companyStats, { value: "04", suffix: "", label: "Group Companies" }],
};

export const mainData: MainData = {
  title: "About PMK Group",
  introduction:
    "We deliver end-to-end construction solutions across the UAE, combining technical expertise, innovative approaches, and skilled execution.",
  description:
    "A multi-discipline construction company delivering turnkey villas, data centres, civil and structural steel works, and premium fit-out and joinery across the UAE.",
};

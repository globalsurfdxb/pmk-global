import Cta from "../common/Cta";
import HeroInner from "../common/HeroInner";
import { ctaData } from "../home/data";
import { featuresData, heroData, legacyData, mainData, ourJourneyData, ourStoryData, sqsData, visionMissionData } from "./data";
import FeaturesSection from "./sections/FeaturesSection";
import Legacy from "./sections/Legacy";
import Main from "./sections/Main";
import OurJourney from "./sections/OurJourney";
import OurStory from "./sections/OurStory";
import SQS from "./sections/SQS";
import VisionMission from "./sections/VisionMission";

const Index = () => (
  <>
    <HeroInner data={heroData} />
    <Main data={mainData} />
    <OurStory data={ourStoryData} />
    <OurJourney data={ourJourneyData} />
    <VisionMission data={visionMissionData} />
    <SQS data={sqsData} />
    <FeaturesSection data={featuresData} />
    <Legacy data={legacyData} />
    <Cta data={ctaData} />
  </>
);

export default Index;

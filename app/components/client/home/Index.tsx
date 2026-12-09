import Hero from "./sections/Hero";
import WhoWeAre from "./sections/WhoWeAre";
import WhatWeDo from "./sections/WhatWeDo";
import Markets from "./sections/Markets";
import WhyPmk from "./sections/WhyPmk";
import Projects from "./sections/Projects";
import Cta from "../common/Cta";
import { ctaData, heroData, marketsData, projectsData, whatWeDoData, whoWeAreData, whyPmkData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <WhoWeAre data={whoWeAreData} />
      <WhatWeDo data={whatWeDoData} />
      <Markets data={marketsData} />
      <WhyPmk data={whyPmkData} />
      <Projects data={projectsData} />
      <Cta data={ctaData} />
    </>
  );
};

export default Index;

import Hero from "./sections/Hero";
import WhoWeAre from "./sections/WhoWeAre";
import { heroData, whoWeAreData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <WhoWeAre data={whoWeAreData} />
    </>
  );
};

export default Index;

import HeroInner from "../common/HeroInner";
import PageIntro from "../common/PageIntro";
import { heroData, introData, projects } from "./data";
import ProjectCardList from "./sections/ProjectCardList";

const Index = () => {
  return (
    <>
      <HeroInner data={heroData} />
      <PageIntro {...introData} />
      <ProjectCardList data={projects} />
    </>
  );
};
 
export default Index;

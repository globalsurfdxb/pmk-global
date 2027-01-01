import HeroInner from "../common/HeroInner";
import { heroData, projects } from "./data";
import Main from "./sections/Main";
import ProjectCardList from "./sections/ProjectCardList";

const Index = () => {
  return (
    <>
      <HeroInner data={heroData} />
      <Main />
      <ProjectCardList data={projects} />
    </>
  );
};
 
export default Index;

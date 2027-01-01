import HeroInner from "../common/HeroInner";
import PageIntro from "../common/PageIntro";
import { heroData, introData } from "./data";
import DirectorMessage from "./sections/DirectorMessage";
import LeadershipTeam from "./sections/LeadershipTeam";

const Index = () => {
  return ( 
    <main>
      <HeroInner data={heroData}/>
      <PageIntro {...introData} titleMaxWidth="20ch" />
      <DirectorMessage />
      <LeadershipTeam />
    </main>
   );
}
 
export default Index;

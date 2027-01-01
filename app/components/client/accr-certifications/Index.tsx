import HeroInner from "../common/HeroInner";
import { heroData, introData } from "./data";
import PageIntro from "../common/PageIntro";
import CertificatesGrid from "./sections/CertificatesGrid";

const Index = () => {
  return ( 
    <>
    <HeroInner data={heroData}/>
    <PageIntro {...introData} titleMaxWidth="20ch" />
    <CertificatesGrid />
    </>
   );
}
 
export default Index;

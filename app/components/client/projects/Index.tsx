import  Main  from "./sections/Main";
import HeroInner from "../common/HeroInner";
import { heroData } from "./data";

const Index = () => {
  return (
    <>
      <HeroInner data={heroData} />
      <Main/>
    </>
  )
}
 
export default Index;

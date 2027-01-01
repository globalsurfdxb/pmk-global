import HeroInner from "../common/HeroInner";
import PageIntro from "../common/PageIntro";
import { heroData, introData } from "./data";
import Gallery from "./sections/Gallery";
import CurrentOpenings from "./sections/CurrentOpenings";

export default function Careers() {
  return (
    <main>
      <HeroInner data={heroData} />
      <PageIntro {...introData} titleMaxWidth="20ch" />
      <Gallery />
      <CurrentOpenings />
    </main>
  );
}

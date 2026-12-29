import HeroInner from "../common/HeroInner";
import { featuredNewsData, heroData, newsListData } from "./data";
import FeaturedNews from "./sections/FeaturedNews";
import NewsCardList from "./sections/NewsCardList";

const Index = () => (
  <>
    <HeroInner data={heroData} />
    <FeaturedNews data={featuredNewsData} />
    <NewsCardList data={newsListData} />
  </>
);

export default Index;

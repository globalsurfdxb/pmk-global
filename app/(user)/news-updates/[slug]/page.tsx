import { notFound } from "next/navigation";
import { featuredNewsData, newsListData } from "@/app/components/client/news-updates/data";
import NewsDetails from "@/app/components/client/news-updates/NewsDetails";

type Props = { params: Promise<{ slug: string }> };

async function getStory({ params }: Props) {
  const { slug } = await params;
  if (slug === featuredNewsData.slug) {
    return { ...featuredNewsData, title: featuredNewsData.detailTitle };
  }
  return newsListData.find((story) => story.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const story = await getStory(props);
  return { title: story.title.replace("\n", " ") + " | PMK Group" };
}

export default async function Page(props: Props) {
  return <NewsDetails data={await getStory(props)} />;
}

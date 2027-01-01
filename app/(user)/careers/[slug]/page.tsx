import { notFound } from "next/navigation";
import CareerDetails from "@/app/components/client/careers/CareerDetails";
import { openings } from "@/app/components/client/careers/data";

type Props = { params: Promise<{ slug: string }> };

async function getOpening({ params }: Props) {
  const { slug } = await params;
  return openings.find((job) => job.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const job = await getOpening(props);
  return { title: `${job.title} | Careers | PMK Group` };
}

export default async function Page(props: Props) {
  return <CareerDetails job={await getOpening(props)} />;
}

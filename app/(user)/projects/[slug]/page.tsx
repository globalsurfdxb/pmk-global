import { notFound } from "next/navigation";
import { projects } from "@/app/components/client/projects/data";
import ProjectDetails from "@/app/components/client/projects/ProjectDetails";

type Props = { params: Promise<{ slug: string }> };

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return { title: `${project.title}. ${project.location} | PMK Group` };
}

export default async function Page(props: Props) {
  return <ProjectDetails project={await getProject(props)} />;
}

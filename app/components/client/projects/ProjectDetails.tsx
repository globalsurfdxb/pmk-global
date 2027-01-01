import Image from "next/image";
import RoundButton from "../common/RoundButton";
import { projects } from "./data";
import { getProjectDetails } from "./details";
import ProjectCard from "./sections/ProjectCard";
import ProjectGallery from "./sections/ProjectGallery";
import type { Project } from "./types";

export default function ProjectDetails({ project }: { project: Project }) {
  const { facts, overview, scope, gallery } = getProjectDetails(project);
  const related = projects
    .filter((item) => item.slug !== project.slug && item.sector === project.sector)
    .slice(-3);

  return (
    <main className="tracking-[-0.025em]">
      <article>
        <header className="container pt-[clamp(120px,11.25vw,216px)] pb-50">
          <h1 className="section-title text-secondary">{project.title}. {project.location}</h1>
          <p className="mt-30 cmn-tracking">
            {project.sector} <span className="mx-4">-</span> {project.location}
          </p>
        </header>
        <Image
          src={project.banner}
          width={1920}
          height={770}
          sizes="100vw"
          alt={project.title}
          className="aspect-[3/2] w-full object-cover md:aspect-[1920/770]"
        />

        <div className="bg-cream-background py-40">
          <dl className="container grid gap-y-30 sm:grid-cols-2 lg:grid-cols-[258fr_425fr_552fr_585fr]">
            {Object.entries(facts).map(([label, value]) => (
              <div key={label} className="pr-20 sm:even:border-l sm:even:border-border-color sm:even:pl-40 lg:not-first:border-l lg:not-first:border-border-color lg:not-first:pl-[min(5.2vw,100px)]">
                <dt className="text-description font-semibold text-secondary uppercase cmn-tracking">{label}</dt>
                <dd className="mt-[10px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="container section-spacing grid gap-50 lg:grid-cols-[1.12fr_1fr] lg:gap-120">
          <section>
            <h2 className="section-title mb-30 text-secondary">Project Overview</h2>
            <p>{overview}</p>
          </section>
          <section>
            <h2 className="mb-30 text-35 leading-tight text-black">Scope of works</h2>
            <div className="divide-y divide-border-color rounded-10 bg-cream-background px-30 py-[10px]">
              {Object.entries(scope).map(([heading, tasks]) => (
                <div key={heading} className="py-20">
                  <h3 className="text-subtitle mb-[10px] font-medium text-black">{heading}</h3>
                  <ul className="flex flex-wrap gap-y-2 overflow-hidden">
                    {tasks.map((task) => (
                      <li key={task} className="relative pr-40 before:absolute before:top-1/4 before:-left-20 before:h-1/2 before:w-px before:bg-border-color">
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        <ProjectGallery key={project.slug} title={project.title} images={gallery} />
      </article>

      <section className="container section-spacing">
        <div className="mb-50 flex flex-wrap items-center justify-between gap-20">
          <h2 className="section-title text-secondary">Related Projects</h2>
          <RoundButton
            link="/projects"
            label="View All Projects"
            showLabel
            variant="dark"
            size="sm"
          />
        </div>
        <ul className="grid gap-50 [container-type:inline-size] md:grid-cols-3 md:[--image-height:30.715cqw]">
          {related.map((item) => (
            <li key={item.slug}>
              <ProjectCard project={item} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

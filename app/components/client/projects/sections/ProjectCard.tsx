import Image from "next/image";
import RoundButton from "../../common/RoundButton";
import type { Project } from "../types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group/card relative">
      <div className="relative aspect-[1049/637] overflow-hidden rounded-[7px] md:aspect-auto md:h-[var(--image-height)]">
        <Image
          src={project.thumbnail}
          alt=""
          fill
          sizes="(min-width: 1900px) 1049px, (min-width: 768px) 58vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover/card:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="mt-20 flex items-center justify-between gap-20">
        <h3 className="text-description text-black cmn-tracking">{project.title}</h3>
        <RoundButton
          label={`View ${project.title}`}
          variant="dark"
          size="sm"
          link={`/projects/${project.slug}`}
          btnClass="after:absolute after:inset-0 after:rounded-[7px]"
        />
      </div>
      <div className="mt-[10px] flex flex-wrap gap-[10px] text-16 leading-none tracking-[-0.025em] text-secondary">
        {[project.sector, project.location].map((tag) => (
          <span key={tag} className="rounded-full bg-[#f2f2f2] pl-20 pr-20 3xl:pr-[21px] pt-[11px] pb-[9px] cmn-tracking leading-[1]">{tag}</span>
        ))}
      </div>
    </article>
  );
}

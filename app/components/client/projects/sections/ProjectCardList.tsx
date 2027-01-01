"use client";

import { useRef, useState } from "react";
import NavButton from "../../common/NavButton";
import type { Project } from "../types";
import ProjectCard from "./ProjectCard";
import ProjectFilters, { emptyFilters, type Filters } from "./ProjectFilters";

const pageSize = 7;

export default function ProjectCardList({ data }: { data: Project[] }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  const matches = data.filter((project) =>
    (!filters.sector || filters.sector === project.sector) &&
    (!filters.service || project.services.includes(filters.service)) &&
    (!filters.location || filters.location === project.location)
  );
  const items = matches.slice(page * pageSize, (page + 1) * pageSize);
  const pages = Math.ceil(matches.length / pageSize);

  function applyFilters(next: Filters) {
    setFilters(next);
    setPage(0);
  }

  function changePage(next: number) {
    setPage(next);
    list.current?.scrollIntoView({ block: "start" });
  }

  return (
    <section aria-label="Project portfolio" className="container section-bottom-spacing">
      <ProjectFilters data={data} filters={filters} onChange={applyFilters} />
      <div ref={list} className="scroll-mt-[110px] [container-type:inline-size]">
        <p role="status" className={items.length ? "sr-only" : "text-center"}>
          {items.length ? `${matches.length} projects, page ${page + 1} of ${pages}` : "No projects match these filters."}
        </p>
        <ul className="flex flex-col gap-y-90 md:flex-row md:flex-wrap md:gap-x-[3%]">
          {items.map((project, index) => {
            // Two mirrored pairs followed by three equal cards.
            const width = index >= 4
              ? "md:w-[31.333%] [--image-height:30.715cqw]"
              : index === 0 || index === 3
                ? "md:w-[57.64%] [--image-height:35cqw]"
                : "md:w-[39.36%] [--image-height:35cqw]";

            return (
              <li key={project.image} className={width}>
                <ProjectCard project={project} />
              </li>
            );
          })}
        </ul>
      </div>
      {items.length > 0 && (
        <nav aria-label="Project pages" className="mt-80 flex justify-center gap-[10px]">
          <NavButton direction="prev" label="Previous projects" disabled={page === 0} onClick={() => changePage(page - 1)} />
          <NavButton direction="next" label="Next projects" disabled={page + 1 >= pages} onClick={() => changePage(page + 1)} />
        </nav>
      )}
    </section>
  );
}

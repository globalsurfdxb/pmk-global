import { openings, type Opening } from "./data";
import ApplicationDialog from "./sections/ApplicationDialog";
import JobIcon from "./sections/JobIcon";

function JobList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-subtitle mb-20 text-black">{heading}</h2>
      <ul className="space-y-[10px]">
        {items.map((item) => (
          <li
            key={item}
            className="relative pl-30 before:absolute before:top-[0.5lh] before:left-0 before:size-[10px] before:-translate-y-1/2 before:rounded-full before:bg-primary"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CareerDetails({ job }: { job: Opening }) {
  return (
    <main className="container pt-[clamp(120px,11vw,216px)] pb-120">
      <article className="cmn-tracking mx-auto max-w-[1282px]">
        <header className="flex flex-wrap items-end justify-between gap-30 border-b border-border-color pb-60">
          <div>
            <span className="inline-block rounded-full bg-black/5 px-20 py-2 text-16 leading-[1.25] text-black">
              {job.discipline ?? job.department}
            </span>
            <h1 className="section-title my-30 text-secondary">{job.title}</h1>
            <div className="text-description flex flex-wrap gap-x-40 gap-y-3 font-semibold text-secondary uppercase">
              <p className="flex items-center gap-20">
                <JobIcon label="Location" />
                {job.city ?? job.location}
              </p>
              <p className="flex items-center gap-20">
                <JobIcon label="Job Type" />
                {job.jobType.replace("-", " ")}
              </p>
            </div>
          </div>
          <ApplicationDialog key={job.slug} title={job.title} positions={openings.map((item) => item.title)} />
        </header>
        <div className="space-y-40 pt-60">
          <section>
            <h2 className="text-subtitle mb-20 text-black">About the Role</h2>
            <p>{job.about}</p>
          </section>
          <JobList heading="Key Responsibilities" items={job.responsibilities} />
          <JobList heading="Requirements & Qualifications" items={job.requirements} />
        </div>
      </article>
    </main>
  );
}

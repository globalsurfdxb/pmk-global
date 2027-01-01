import RoundButton from "../../common/RoundButton";
import SectionTitle from "../../common/SectionTitle";
import JobIcon from "./JobIcon";
import { openings } from "../data";

function JobFact({ label, value }: { label: "Location" | "Job Type"; value: string }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-description font-semibold text-secondary uppercase sm:gap-20">
        <JobIcon label={label} />
        {label}
      </dt>
      <dd className="mt-[5px] pl-7 sm:pl-[calc(24px+var(--space-20))] 3xl:pl-50">{value}</dd>
    </div>
  );
}

export default function CurrentOpenings() {
  return (
    <section className="container section-spacing grid items-start gap-y-50 lg:grid-cols-2 lg:gap-x-30">
      <div className="max-w-[740px] lg:pr-40 3xl:pr-0">
        <SectionTitle title="Current Openings" className="section-title text-secondary" />
        <p className="cmn-tracking mt-30">
          Explore exciting career opportunities and become part of a team that values creativity,
          collaboration, and continuous growth. Find a role where your skills make an impact and grow with us.
        </p>
      </div>
      <ul className="grid gap-20">
        {openings.map(({ slug, title, department, location, jobType }) => (
          <li key={slug} className="rounded-10 bg-cream-background p-20 sm:p-40">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-color pb-40 text-black">
              <h3 className="text-35 leading-[1.2] tracking-[-0.025em]">{title}</h3>
              <span className="rounded-full bg-black/5 px-20 py-2 text-16 leading-[1.25] tracking-[-0.025em]">
                {department}
              </span>
            </div>
            <dl className="cmn-tracking mt-30 flex flex-wrap gap-x-30 gap-y-20 sm:gap-x-70">
              <JobFact label="Location" value={location} />
              <JobFact label="Job Type" value={jobType} />
            </dl>
            <RoundButton
              label="Apply Now"
              link={`/careers/${slug}`}
              variant="dark"
              size="sm"
              showLabel
              btnClass="mt-50"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

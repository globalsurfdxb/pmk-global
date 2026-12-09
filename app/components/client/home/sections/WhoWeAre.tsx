import SectionTitle from "../../common/SectionTitle";
import Statement from "../sub-sections/Statement";
import type { WhoWeAreData } from "../types";

export default function WhoWeAre({ data }: { data: WhoWeAreData }) {
  return (
    <section className="overflow-x-clip bg-white text-secondary">
      <div className="container">
        <div className="section-spacing grid gap-y-30 lg:gap-y-50 3xl:gap-x-60 border-b border-border-color lg:grid-cols-12 3xl:flex 3xl:justify-between">
          <div className="lg:col-span-4 mt-2.5">
            <SectionTitle title={data.label} className="text-23 font-semibold leading-[1.30434783] uppercase -tracking-[0.025em]" />
            <SectionTitle
              as="p"
              title={data.description}
              delay={300}
              stagger={6}
              className="mt-20 text-18 leading-[1.55555556] lg:mt-80 max-w-[40ch] 3xl:max-w-[35ch] tracking-[-0.025em] text-text-color"
            />
          </div>

          <div className="lg:col-span-7 lg:col-start-6 3xl:max-w-[1049px]">
            <Statement statement={data.statement} stats={data.stats} button={data.button} />
          </div>
        </div>
      </div>
    </section>
  );
}

import RoundButton from "../../common/RoundButton";
import type { WhoWeAreData } from "../types";

export default function WhoWeAre({ data }: { data: WhoWeAreData }) {
  return (
    <section className="bg-white text-secondary">
      <div className="container">
        <div className="section-spacing grid gap-y-50 3xl:gap-x-60 border-b border-border-color lg:grid-cols-12 3xl:flex 3xl:justify-between">
          <div className="lg:col-span-4">
            <h2 className="text-23 font-semibold leading-[1.30434783] uppercase -tracking-[0.025em]">{data.label}</h2>
            <p className="mt-20 text-18 leading-[1.55555556] lg:mt-80 max-w-[40ch] 3xl:max-w-[40ch] tracking-[0.025em] text-text-color">
              {data.description}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 3xl:max-w-[1049px]">
            {/* editor <p>s flow inline as one paragraph; odd #333 (regular + bold), even #9A9A9A regular */}
            <div
              className="section-title font-normal text-secondary [&_p]:inline [&_p+p]:before:content-['_'] [&_p:nth-child(even)]:text-[#9A9A9A] [&_strong]:font-bold [&_strong]:text-secondary"
              dangerouslySetInnerHTML={{ __html: data.statement }}
            />

            <ul className="mt-60 flex gap-120">
              {data.stats.map((stat) => (
                <li key={stat.label} className="border-l border-border-color pl-20">
                  <p className="section-title">
                    {stat.value}
                    <span className="text-primary">{stat.suffix}</span>
                  </p>
                  <p className="text-18 -tracking-[0.025em] leading-[1.44444444] text-text-color">{stat.label}</p>
                </li>
              ))}
            </ul>

            <RoundButton
              label={data.button.label}
              link={data.button.link}
              variant="dark"
              showLabel
              btnClass="mt-60 lg:mt-120"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

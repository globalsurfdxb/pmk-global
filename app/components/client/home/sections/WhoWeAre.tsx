import RoundButton from "../../common/RoundButton";
import type { WhoWeAreData } from "../types";

export default function WhoWeAre({ data }: { data: WhoWeAreData }) {
  return (
    <section className="bg-white text-secondary">
      <div className="container">
        <div className="section-spacing grid gap-y-50 3xl:gap-x-60 border-b border-border-color lg:grid-cols-12 3xl:flex 3xl:justify-between">
          <div className="lg:col-span-4 mt-2.5">
            <h2 className="text-23 font-semibold leading-[1.30434783] uppercase -tracking-[0.025em]">{data.label}</h2>
            <p className="mt-20 text-18 leading-[1.55555556] lg:mt-80 max-w-[40ch] 3xl:max-w-[35ch] tracking-[-0.025em] text-text-color">
              {data.description}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 3xl:max-w-[1049px]">
            {/* CMS editor HTML: styling comes from classes in the content; <p>s flow as one paragraph */}
            <div
              className="section-title text-secondary [&_p]:inline [&_p+p]:before:content-['_']"
              dangerouslySetInnerHTML={{ __html: data.statement }}
            />

            <ul className="mt-60 flex gap-120">
              {data.stats.map((stat) => (
                <li key={stat.label} className="relative pl-20 before:absolute before:top-[clamp(6px,13px-(1920px-100vw)/152,13px)] before:left-0 before:h-[calc(100%-13px)] before:max-h-[71px] before:w-px before:bg-border-color last:after:pointer-events-none last:after:absolute last:after:inset-y-0 last:after:right-0 last:after:left-20 last:after:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)]">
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

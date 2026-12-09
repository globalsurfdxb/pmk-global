"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { WhyPmkData } from "../types";

const ease = "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]";

export default function WhyPmk({ data }: { data: WhyPmkData }) {
  // One tab is always active (2nd by default, as in the design); hovering another makes it active
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="relative overflow-hidden text-white max-h-[910px]">
      {/* full-width backgrounds, cross-faded per tab */}
      {data.tabs.map((tab, index) => (
        <Image
          key={tab.image}
          src={tab.image}
          alt=""
          fill
          sizes="100vw"
          className={cn(
            "object-cover transition-opacity",
            ease,
            index === activeIndex ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.5)_27.5%,rgba(0,0,0,0.15)_72.63%)]" />

      <div className="pt-100 container relative">
        <div className="lg:px-80">
          <h2 className="section-title flex flex-wrap items-baseline gap-x-4 3xl:gap-x-[17px]">
            {data.title}
            <Image
              src={data.logo}
              alt="PMK Group"
              width={328}
              height={30}
              className="h-auto w-[clamp(170px,17.1vw,328px)]"
            />
          </h2>
          <div
            className="text-description mt-20 max-w-[620px]"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />
        </div>
      </div>

      <div className="relative mt-[clamp(80px,14.3vw,272px)] bg-black/60">
        <div className="container">
          <div className="grid gap-50 py-90 3xl:pb-[clamp(50px,5.2vw,99px)] lg:grid-cols-12 lg:px-80">
            <div role="tablist" aria-label="Why PMK" className="lg:col-span-5 xl:col-span-4 min-[1900px]:w-[527px]">
              {data.tabs.map((tab, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    id={`why-pmk-tab-${index}`}
                    aria-selected={active}
                    aria-controls={`why-pmk-panel-${index}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "relative flex w-full items-center justify-between border-t border-white/30 py-[15.5px] text-left text-23 leading-[1.56521739] tracking-[-0.025em] transition-[padding]",
                      "last:border-b",
                      "before:absolute before:top-1/2 before:left-0 before:h-[clamp(26px,2.625vw,42px)] before:w-[3px] before:-translate-y-1/2 before:origin-top before:bg-primary before:transition-[scale] before:duration-700 before:ease-[cubic-bezier(0.65,0,0.35,1)]",
                      ease,
                      active ? "pl-[clamp(16px,1.35vw,26px)] font-semibold before:scale-y-100" : "before:scale-y-0",
                    )}
                  >
                    {tab.label}
                    <Image
                      src="/assets/icons/right-arrow.svg"
                      alt=""
                      width={26}
                      height={23}
                      aria-hidden
                      className={cn("mr-[9.71px] shrink-0 transition-opacity", ease, active ? "opacity-100" : "opacity-0")}
                    />
                  </button>
                );
              })}
            </div>

            {/* panels share one grid cell and cross-fade */}
            <div className="grid lg:col-span-5 lg:col-start-8 ml-0.5">
              {data.tabs.map((tab, index) => {
                const active = index === activeIndex;
                return (
                  <div
                    key={tab.label}
                    role="tabpanel"
                    id={`why-pmk-panel-${index}`}
                    aria-labelledby={`why-pmk-tab-${index}`}
                    aria-hidden={!active}
                    className={cn(
                      "[grid-area:1/1] transition-opacity",
                      ease,
                      active ? "opacity-100" : "pointer-events-none opacity-0",
                    )}
                  >
                    <h3 className="text-35 leading-[1.22857143] text-white -tracking-[0.025em] font-semibold">{tab.title}</h3>
                    <p className="mt-20 3xl:mt-[23px] max-w-[36ch] text-18 leading-[1.55555556] -tracking-[0.025em]">{tab.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

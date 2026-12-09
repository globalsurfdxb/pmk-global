"use client";

import { useCallback, useState, type CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import SectionTitle from "../../common/SectionTitle";
import type { MarketsData } from "../types";

const reduce = "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

export default function Markets({ data }: { data: MarketsData }) {
  const [shown, setShown] = useState(false);
  const show = useCallback(() => setShown(true), []);

  return (
    <section data-shown={shown} className="group/mk section-spacing overflow-x-clip bg-white">
      <div className="@container container">
        <SectionTitle title={data.title} onReveal={show} lead={1400} className="section-title text-secondary max-w-[22ch]" />

        {/* full width with no gap while the cards open, then settles into the container */}
        <div className="mx-[calc(50%-50vw)] mt-40 lg:mt-60 grid gap-0 transition-[margin,gap] delay-500 duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[shown=true]/mk:mx-0 group-data-[shown=true]/mk:gap-30 lg:group-data-[shown=true]/mk:gap-y-0 motion-reduce:mx-0 motion-reduce:gap-30 motion-reduce:transition-none lg:motion-reduce:gap-y-0 lg:min-h-[calc((100cqw-var(--space-30))/2*339/467)] lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto] min-[1900px]:min-h-[650px]">
          {data.items.map((item, i) => (
            <article
              key={item.title}
              className={cn(
                "relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[10px] p-40 3xl:p-50 text-white md:aspect-[467/339] lg:row-span-3 lg:grid lg:aspect-auto lg:grid-cols-1 lg:grid-rows-subgrid lg:justify-normal transition-[clip-path] duration-900 ease-[cubic-bezier(0.77,0,0.175,1)] group-data-[shown=true]/mk:[clip-path:inset(0_0_0_0_round_10px)] motion-reduce:[clip-path:none] motion-reduce:transition-none",
                i % 2 ? "[clip-path:inset(0_0_100%_0_round_10px)]" : "[clip-path:inset(100%_0_0_0_round_10px)]",
              )}
            >
              {/* wipe reveal like What We Do, alternating from bottom and top */}
              <span className="absolute inset-0 scale-125 transition-[scale] duration-1300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/mk:scale-100 motion-reduce:scale-100 motion-reduce:transition-none">
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </span>
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.2)_27.46%,rgba(0,0,0,0.9)_70.23%)]" />

              <h3 className="relative flex flex-col justify-end pb-[clamp(16px,1.37vw,26px)] text-subtitle lg:row-start-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white/50 after:transition-transform after:delay-650 after:duration-900 after:ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[shown=true]/mk:after:scale-x-100 motion-reduce:after:scale-x-100 motion-reduce:after:transition-none">
                <span className={`block translate-y-[40px] opacity-0 transition-[translate,opacity] delay-500 duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/mk:translate-y-0 group-data-[shown=true]/mk:opacity-100 ${reduce}`}>
                  {item.title}
                </span>
              </h3>
              <ul className="relative mt-[clamp(20px,1.84vw,35px)] grid content-start gap-x-30 3xl:gap-x-50 text-16 3xl:text-18 leading-[1.94444444] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 tracking-[-0.025em] lg:row-start-3">
                {item.list.map((point, j) => (
                  <li
                    key={point}
                    style={{ "--j": j } as CSSProperties}
                    className={`flex gap-[14px] translate-y-[16px] opacity-0 transition-[translate,opacity] delay-[calc(750ms+var(--j)*60ms)] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/mk:translate-y-0 group-data-[shown=true]/mk:opacity-100 ${reduce}`}
                  >
                    {/* centres dash on first line */}
                    <span aria-hidden className="flex h-[1lh] shrink-0 items-center">
                      <span className="h-[2px] w-[7px] origin-left scale-x-0 bg-primary transition-transform delay-[calc(850ms+var(--j)*60ms)] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[shown=true]/mk:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import type { CSSProperties } from "react";
import Counter from "./Counter";

export type Stat = { value: string; suffix: string; label: string };

const STEP = 180;

type Props = {
  stats: Stat[];
  play: boolean;
  variant?: "home" | "story";
};

export default function Stats({ stats, play, variant = "home" }: Props) {
  const story = variant === "story";
  return (
    <ul data-shown={play} className={story
        ? "group/stats grid grid-cols-2 gap-y-30 sm:flex sm:justify-between sm:gap-x-2 lg:grid min-[1200px]:flex"
        : "group/stats mt-60 flex flex-col gap-30 sm:flex-row sm:gap-60 xl:gap-120"}>
      {stats.map((stat, i) => (
        <li
          key={stat.label}
          style={{ "--delay": `${i * STEP}ms` } as CSSProperties}
          className={`relative translate-y-[24px] pl-20 opacity-0 transition-[translate,opacity] delay-(--delay) duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/stats:translate-y-0 group-data-[shown=true]/stats:opacity-100 before:absolute before:top-[clamp(6px,13px-(1920px-100vw)/152,13px)] before:left-0 before:h-[calc(100%-13px)] before:max-h-[71px] before:w-px before:origin-top before:scale-y-0 before:bg-border-color before:transition-transform before:delay-(--delay) before:duration-900 before:ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[shown=true]/stats:before:scale-y-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:before:scale-y-100 motion-reduce:before:transition-none ${story ? "" : "max-sm:flex max-sm:items-baseline max-sm:gap-[12px] sm:last:after:pointer-events-none sm:last:after:absolute sm:last:after:inset-y-0 sm:last:after:right-0 sm:last:after:left-20 sm:last:after:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)]"}`}
        >
          <p className="section-title">
            <Counter value={stat.value} play={play} delay={i * STEP} />
            <span className="text-primary">{stat.suffix}</span>
          </p>
          <p className="text-18 -tracking-[0.025em] leading-[1.44444444] text-text-color">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}

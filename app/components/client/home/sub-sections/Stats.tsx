"use client";

import type { CSSProperties } from "react";
import Counter from "../../common/Counter";
import type { WhoWeAreData } from "../types";

const STEP = 180;

export default function Stats({ stats, play }: { stats: WhoWeAreData["stats"]; play: boolean }) {
  return (
    <ul data-shown={play} className="group/stats mt-60 flex gap-120">
      {stats.map((stat, i) => (
        <li
          key={stat.label}
          style={{ "--delay": `${i * STEP}ms` } as CSSProperties}
          className="relative translate-y-[24px] pl-20 opacity-0 transition-[translate,opacity] delay-(--delay) duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/stats:translate-y-0 group-data-[shown=true]/stats:opacity-100 before:absolute before:top-[clamp(6px,13px-(1920px-100vw)/152,13px)] before:left-0 before:h-[calc(100%-13px)] before:max-h-[71px] before:w-px before:origin-top before:scale-y-0 before:bg-border-color before:transition-transform before:delay-(--delay) before:duration-900 before:ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[shown=true]/stats:before:scale-y-100 last:after:pointer-events-none last:after:absolute last:after:inset-y-0 last:after:right-0 last:after:left-20 last:after:bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:before:scale-y-100 motion-reduce:before:transition-none"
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

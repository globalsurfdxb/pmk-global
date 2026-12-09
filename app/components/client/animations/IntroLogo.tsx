"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";

const INTRO_ENABLED = process.env.NEXT_PUBLIC_ENABLE_INTRO !== "false";

// 0 hidden, 1 PMK at centre, 2 PMK moves left + GROUP slides in, 3 exit
const STEPS: [number, number][] = [
  [1, 150],
  [2, 1150],
  [3, 2500],
];
const DONE_AT = 3600;

// columns lift at different speeds
const COLUMNS = [
  { duration: 900, delay: 0 },
  { duration: 960, delay: 40 },
  { duration: 880, delay: 20 },
  { duration: 940, delay: 60 },
];

declare global {
  interface Window {
    __introComplete?: boolean;
  }
}

const complete = () => {
  window.__introComplete = true;
  window.dispatchEvent(new Event("introComplete"));
};

export default function IntroLogo() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(!INTRO_ENABLED);
  const lenis = useLenis();

  useEffect(() => {
    if (!INTRO_ENABLED) return complete();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const timers = reduced ? [] : STEPS.map(([s, at]) => setTimeout(() => setStep(s), at));
    timers.push(
      setTimeout(() => {
        root.style.overflow = "";
        setDone(true);
        complete();
      }, reduced ? 0 : DONE_AT),
    );
    return () => {
      timers.forEach(clearTimeout);
      root.style.overflow = "";
    };
  }, []);

  // keep smooth scroll paused while the intro plays
  useEffect(() => {
    if (!lenis) return;
    if (done) lenis.start();
    else lenis.stop();
  }, [lenis, done]);

  if (done) return null;

  return (
    <div data-step={step} aria-hidden className="group/intro fixed inset-0 z-[100] flex motion-reduce:hidden">
      {COLUMNS.map((col, i) => (
        <span
          key={i}
          style={{ "--dur": `${col.duration}ms`, "--delay": `${col.delay}ms` } as CSSProperties}
          className="h-full flex-1 border-l border-black/[0.06] bg-white transition-[translate] duration-(--dur) ease-[cubic-bezier(0.87,0,0.13,1)] first:border-l-0 group-data-[step=3]/intro:-translate-y-full group-data-[step=3]/intro:delay-(--delay)"
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        {/* whole logo box; PMK and GROUP sit at their real positions inside it */}
        <div className="relative aspect-[230/21] w-[clamp(220px,22vw,420px)] transition-[translate,opacity] duration-600 ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[step=3]/intro:-translate-y-[20px] group-data-[step=3]/intro:opacity-0">
          {/* PMK: rises in at the centre, then moves left */}
          <span className="absolute inset-y-0 left-0 w-[41.986%] translate-x-[69.09%] overflow-hidden transition-[translate] duration-1100 ease-[cubic-bezier(0.76,0,0.24,1)] group-data-[step=2]/intro:translate-x-0 group-data-[step=3]/intro:translate-x-0">
            <Image
              src="/assets/logos/logo-pmk.svg"
              alt=""
              width={97}
              height={21}
              priority
              className="block size-full translate-y-full transition-[translate] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[step=1]/intro:translate-y-0 group-data-[step=2]/intro:translate-y-0 group-data-[step=3]/intro:translate-y-0"
            />
          </span>
          {/* GROUP: slides out from behind PMK, clipped at its left edge so they never overlap */}
          <span className="absolute inset-y-0 left-[45.304%] w-[54.696%] [clip-path:inset(0_-100vw_0_0)]">
            <Image
              src="/assets/logos/logo-group.svg"
              alt=""
              width={126}
              height={21}
              priority
              className="block size-full -translate-x-full opacity-0 transition-[translate,opacity] delay-100 duration-1100 ease-[cubic-bezier(0.76,0,0.24,1)] group-data-[step=2]/intro:translate-x-0 group-data-[step=2]/intro:opacity-100 group-data-[step=3]/intro:translate-x-0 group-data-[step=3]/intro:opacity-100"
            />
          </span>
        </div>
      </div>
    </div>
  );
}

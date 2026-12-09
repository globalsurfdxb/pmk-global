"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { expandClass, useExpandOnView } from "@/lib/useExpandOnView";
import { stripMask } from "@/lib/stripMask";
import SectionTitle from "../../common/SectionTitle";
import type { WhyPmkData } from "../types";

const ease = "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]";
const INITIAL = 1;
const SWAP_MS = 1100;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const setMask = (img: HTMLImageElement, value: string) => {
  img.style.maskImage = value;
  img.style.webkitMaskImage = value;
};

export default function WhyPmk({ data }: { data: WhyPmkData }) {
  const [activeIndex, setActiveIndex] = useState(INITIAL);
  const { ref, containerRef, expanded } = useExpandOnView<HTMLElement>();
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const shownIndex = useRef(INITIAL);

  // new background reveals through rising strips over the current one, settling from zoom
  useEffect(() => {
    const imgs = imgRefs.current;
    const base = shownIndex.current;
    const next = activeIndex;
    if (next === base) return;
    shownIndex.current = next;

    imgs.forEach((img, i) => {
      if (!img) return;
      img.style.zIndex = i === next ? "2" : i === base ? "1" : "0";
      img.style.visibility = i === next || i === base ? "visible" : "hidden";
      if (i !== next) {
        setMask(img, "none");
        img.style.scale = "1";
      }
    });

    const img = imgs[next];
    if (!img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMask(img, "none");
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / SWAP_MS, 1);
      const e = easeInOut(t);
      setMask(img, t < 1 ? stripMask(e) : "none");
      img.style.scale = String(1.25 - 0.25 * e);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  return (
    <section
      ref={ref}
      data-expanded={expanded}
      style={{ "--s": 1 } as CSSProperties}
      className={cn("relative max-h-[910px] text-white", expandClass)}
    >
      {/* own stacking layer, so the swap z-index stays below the content */}
      <div className="absolute inset-0 isolate">
        {data.tabs.map((tab, index) => (
          <Image
            key={tab.image}
            ref={(el) => {
              imgRefs.current[index] = el;
            }}
            src={tab.image}
            alt=""
            fill
            sizes="100vw"
            className={cn("object-cover", index !== INITIAL && "invisible")}
          />
        ))}
      </div>
      <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.5)_27.5%,rgba(0,0,0,0.15)_72.63%)]" />

      <div ref={containerRef} className="pt-100 container relative">
        <div className="lg:px-80">
          <SectionTitle title={data.title} className="section-title flex flex-wrap items-baseline gap-x-4 3xl:gap-x-[17px]">
            <Image
              src={data.logo}
              alt="PMK Group"
              width={328}
              height={30}
              className="h-auto w-[clamp(170px,17.1vw,328px)]"
            />
          </SectionTitle>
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
                      "relative flex w-full items-center justify-between border-t border-white/30 py-[15.5px] text-left text-23 leading-[1.56521739] tracking-[-0.025em] transition-[padding,font-weight]",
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
                      className={cn(
                        "mr-[9.71px] shrink-0 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.34,1.8,0.64,1)] motion-reduce:transition-none",
                        active ? "translate-x-0 opacity-100" : "-translate-x-[14px] opacity-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>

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
                    data-active={active}
                    className={cn("group/panel [grid-area:1/1]", !active && "pointer-events-none")}
                  >
                    {/* old text leaves first, new text rises in after it, so they never overlap */}
                    <h3 className="translate-y-[16px] opacity-0 transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.4,0,1,1)] group-data-[active=true]/panel:translate-y-0 group-data-[active=true]/panel:opacity-100 group-data-[active=true]/panel:delay-300 group-data-[active=true]/panel:duration-700 group-data-[active=true]/panel:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none text-35 leading-[1.22857143] text-white -tracking-[0.025em] font-semibold">{tab.title}</h3>
                    <p className="translate-y-[16px] opacity-0 transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.4,0,1,1)] group-data-[active=true]/panel:translate-y-0 group-data-[active=true]/panel:opacity-100 group-data-[active=true]/panel:delay-400 group-data-[active=true]/panel:duration-700 group-data-[active=true]/panel:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none mt-20 3xl:mt-[23px] max-w-[36ch] text-18 leading-[1.55555556] -tracking-[0.025em]">{tab.description}</p>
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

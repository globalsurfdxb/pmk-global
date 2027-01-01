"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { useIntroComplete } from "@/lib/useIntroComplete";
import RoundButton from "../../common/RoundButton";
import SectionTitle from "../../common/SectionTitle";
import type { HeroData } from "../types";

export default function Hero({ data }: { data: HeroData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const introDone = useIntroComplete();
  // title, then description, then button
  const [contentShown, setContentShown] = useState(false);
  const showContent = useCallback(() => setContentShown(true), []);
  const [buttonShown, setButtonShown] = useState(false);
  const showButton = useCallback(() => setButtonShown(true), []);
  const pin = useRef(1);
  // shrink-on-scroll is md+ only; phones get a plain full-height hero
  const shrink = useRef(false);
  const progress = useRef(-1);

  // writes the shrink progress only when it changes
  const update = (scroll: number) => {
    const p = shrink.current ? Math.min(Math.max(scroll / pin.current, 0), 1) : 0;
    if (p === progress.current) return;
    progress.current = p;
    sectionRef.current?.style.setProperty("--p", p.toFixed(4));
  };

  // sizes read once per resize, never while scrolling
  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const container = containerRef.current;
    if (!section || !sticky || !container) return;

    const measure = () => {
      shrink.current = window.matchMedia("(min-width: 768px)").matches;
      pin.current = Math.max(section.offsetHeight - sticky.offsetHeight, 1);
      const left = container.getBoundingClientRect().left + parseFloat(getComputedStyle(container).paddingLeft);
      section.style.setProperty("--side", `${left}px`);
      progress.current = -1;
      update(window.scrollY);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // video waits for the intro, then only plays while the hero is on screen
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    let inView = false;
    const play = () => {
      if (inView && window.__introComplete) video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) play();
      else video.pause();
    });
    observer.observe(section);
    window.addEventListener("introComplete", play);
    return () => {
      observer.disconnect();
      window.removeEventListener("introComplete", play);
    };
  }, []);

  useLenis(({ scroll }) => update(scroll));

  return (
    <section
      ref={sectionRef}
      style={{ "--p": 0, "--side": "0px" } as CSSProperties}
      className="relative h-svh min-h-[560px] md:h-[140svh] md:min-h-[800px] [--inset:clamp(16px,16px+(100vw-390px)*34/1530,50px)] [--radius:clamp(10px,10px+(100vw-390px)*40/1530,50px)]"
    >
      <div ref={stickyRef} className="sticky top-0 h-svh min-h-[560px] overflow-hidden">
        {/* shrinks into the container as you scroll */}
        <div className="absolute inset-0 transform-gpu [clip-path:inset(calc(var(--p)*var(--inset))_calc(var(--p)*var(--side))_round_calc(var(--p)*var(--radius)))]">
          {data.poster && (
            <Image
              src={data.poster}
              alt=""
              fill
              sizes="100vw"
              fetchPriority="high"
              loading="eager"
              className="object-cover"
            />
          )}
          {data.video && (
            <video
              ref={videoRef}
              onPlaying={(e) => {
                e.currentTarget.dataset.playing = "true";
              }}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1200 ease-[cubic-bezier(0.45,0,0.55,1)] data-[playing=true]:opacity-100"
              src={data.video}
              poster={data.poster}
              muted
              loop
              playsInline
              aria-hidden
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div ref={containerRef} className="container relative z-10 flex h-full flex-col justify-end pb-120 text-white">
          <div data-shown={buttonShown} className="group/hero pr-[calc(clamp(24px,4.2vw,80px)*2)] translate-x-[calc(var(--p)*clamp(24px,4.2vw,80px))] translate-y-[calc(var(--p)*var(--inset)*-1)] transform-gpu">
            <SectionTitle
              as="h1"
              title={data.title}
              ready={introDone}
              onReveal={showContent}
              lead={850}
              className="text-title mb-[clamp(16px,0.68vw+13px,26px)]"
            />
            <SectionTitle
              as="p"
              title={data.description}
              ready={contentShown}
              stagger={8}
              onReveal={showButton}
              lead={1100}
              className="text-description max-w-[53ch]"
            />
            <div className="mt-60 w-fit translate-y-[30px] opacity-0 transition-[translate,opacity] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/hero:translate-y-0 group-data-[shown=true]/hero:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
              <RoundButton label={data.button.label} link={data.button.link} icon="/assets/icons/red-arrow.svg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

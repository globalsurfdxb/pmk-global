"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./OurJourney.module.css";

import NavButton from "../../common/NavButton";
import SectionTitle from "../../common/SectionTitle";

export type OurJourneyData = {
  title: string;
  milestones: {
    year: string;
    title: string;
    focus: string;
    description: string;
    image: string;
  }[];
};

function TimelineMarker() {
  return (
    <span aria-hidden className={styles.marker}>
      <span className="size-(--dot) rounded-full bg-primary" />
      <span className="w-px grow bg-gradient-to-b from-primary to-transparent" />
    </span>
  );
}

export default function OurJourney({ data }: { data: OurJourneyData }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [position, setPosition] = useState(0);
  const { milestones } = data;
  const count = milestones.length;
  if (!count) return null;

  const active = position % count;
  const move = (step: number) => setPosition((current) => current + (step + count) % count);

  // Keep two positions on either side so a jump to either preview can wrap offscreen.
  const visible = Math.min(count, 3);
  const slots = count === 1 ? [0] : Array.from({ length: visible + 4 }, (_, i) => i - 2);

  return (
    <section
      aria-label={data.title}
      aria-roledescription="carousel"
      className="section-spacing scroll-mt-[90px] bg-black text-white"
    >
      <div className="container">
        <div className="mb-80 flex flex-wrap items-center justify-between gap-20">
          <SectionTitle title={data.title} className="section-title" />
          {milestones.length > 1 && (
            <div className="flex gap-[10px]">
              <NavButton direction="prev" label="Previous milestone" onClick={() => move(-1)}
                btnClass="[&_img]:brightness-0 [&_img]:invert hover:[&_img]:invert-0 hover:[&_img]:brightness-100" />
              <NavButton direction="next" label="Next milestone" onClick={() => move(1)}
                btnClass="[&_img]:brightness-100" />
            </div>
          )}
        </div>

        <div
          className="grid touch-pan-y touch-pinch-zoom select-none gap-y-30 md:grid-cols-[42.78%_1fr] lg:grid-cols-[31.92%_minmax(0,1fr)]"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("button")) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            start.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={(event) => {
            if (!event.isPrimary || !start.current) return;
            const dx = event.clientX - start.current.x;
            const dy = event.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}
        >
          <h3 className="grid self-center text-[clamp(72px,18vw,110px)] leading-none tracking-[-0.025em] md:text-[clamp(84px,8.85vw,170px)]">
            {milestones.map(({ year }, index) => (
              <span
                key={year}
                aria-hidden={index !== active}
                className="col-start-1 row-start-1 bg-[linear-gradient(133deg,#fff_10.5%,#383838_79%)] bg-clip-text text-transparent transition-opacity duration-700 ease-in-out aria-hidden:opacity-0 motion-reduce:transition-none"
              >
                {year}
              </span>
            ))}
          </h3>

          <div className={styles.track}>
            {slots.map((slot) => {
              const key = position + slot;
              const item = milestones[(key + count) % count];
              const preview = slot > 0 && slot < visible;
              return (
                <article key={key} data-slot={slot} aria-hidden={slot < 0 || slot >= visible} className={styles.panel}>
                  <div className={styles.rail}>
                    <TimelineMarker />
                    <button
                      type="button"
                      className={`${styles.preview} text-subtitle`}
                      aria-label={`Show ${item.year} milestone`}
                      disabled={!preview}
                      aria-hidden={!preview}
                      onClick={() => move(slot)}
                    >
                      {item.year}
                    </button>
                  </div>
                  <div className={styles.content} aria-hidden={slot !== 0}>
                    <p className="text-subtitle mb-30">{item.title}</p>
                    <p className="mb-[10px] font-bold leading-[1.6667] tracking-[-0.02em] text-white/70">{item.focus}</p>
                    <p className="mb-40 max-w-[350px] leading-[1.5556] tracking-[-0.02em] text-white/70">{item.description}</p>
                    <div className="relative mt-auto aspect-[712/358] overflow-hidden rounded-10">
                      <Image src={item.image} alt="" fill sizes="(min-width: 1900px) 712px, (min-width: 1024px) 39vw, (min-width: 768px) 52vw, 92vw" className="object-cover grayscale sepia-[0.35]" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {milestones[active].year} {milestones[active].title}
        </span>
      </div>
    </section>
  );
}

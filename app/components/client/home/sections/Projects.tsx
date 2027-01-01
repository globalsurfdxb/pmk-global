"use client";

import { useCallback, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper/types";
import NavButton from "../../common/NavButton";
import RoundButton from "../../common/RoundButton";
import SectionTitle from "../../common/SectionTitle";
import type { ProjectsData } from "../types";

export default function Projects({ data }: { data: ProjectsData }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [shown, setShown] = useState(false);
  const show = useCallback(() => setShown(true), []);

  const syncEdges = (s: SwiperType) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  return (
    <section data-shown={shown} className="group/pr section-spacing bg-white overflow-hidden">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-30">
          <SectionTitle title={data.title} onReveal={show} lead={1400} className="section-title max-w-[30ch] text-secondary" />
          <div className="flex gap-[10px] pb-[13px]">
            <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={atStart} />
            <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={atEnd} />
          </div>
        </div>

        <Swiper
          className="mt-40 lg:mt-60 max-lg:!overflow-visible"
          spaceBetween={15}
          slidesPerView={1.1}
          speed={800}
          breakpoints={{
            768: { slidesPerView: 1.5, spaceBetween: 20 },
            1024: { slidesPerView: 2, spaceBetween: 28 },
          }}
          onSwiper={(s) => {
            setSwiper(s);
            syncEdges(s);
          }}
          // progress fires on every position change (drag, nav, resize, breakpoint), so the buttons never go stale
          onProgress={syncEdges}
        >
          {data.items.map((item, i) => (
            // pre-sized to match Swiper (no flash before init)
            <SwiperSlide
              key={item.title}
              className="mr-[15px] w-[calc((100%-1.5px)/1.1)] md:mr-[20px] md:w-[calc((100%-10px)/1.5)] lg:mr-[28px] lg:w-[calc((100%-28px)/2)]"
            >
              <Link
                href={item.link}
                // block every native drag (link, image, selected text): Chrome cancels the pointer for it,
                // and Swiper ignores pointercancel outside Safari, so the slider would stay stuck mid-drag
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                style={{ "--i": i } as CSSProperties}
                className="group/card relative block select-none aspect-[485/351] max-md:aspect-auto max-md:before:block max-md:before:pt-[calc(100%*351/485+15px)] overflow-hidden rounded-[10px] text-white translate-y-[140px] scale-[0.9] opacity-0 transition-[translate,scale,opacity] delay-[calc(var(--i)*160ms)] ease-[cubic-bezier(0.16,1,0.3,1)] [transition-duration:1400ms,1400ms,700ms] group-data-[shown=true]/pr:translate-y-0 group-data-[shown=true]/pr:scale-100 group-data-[shown=true]/pr:opacity-100 min-[1900px]:min-h-[650px] motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none"
              >
                {/* card rises and scales up into place, photo settles from a deeper zoom */}
                <span className="absolute inset-0 scale-[1.35] transition-[scale] delay-[calc(var(--i)*160ms)] duration-1800 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[shown=true]/pr:scale-100 motion-reduce:scale-100 motion-reduce:transition-none">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 90vw"
                    className="object-cover transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-106 motion-reduce:transition-none"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_36.08%,rgba(0,0,0,0.7)_100%)]" />
                </span>
                <div className="absolute inset-x-0 bottom-0 translate-y-[40px] px-50 pb-40 opacity-0 transition-[translate,opacity] delay-[calc(var(--i)*160ms+500ms)] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/pr:translate-y-0 group-data-[shown=true]/pr:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
                  <h3 className="text-subtitle">{item.title}</h3>
                  <p className="mt-[2px] md:mt-2 text-18 leading-[1.55555556] tracking-[-0.025em]">{item.location}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <RoundButton
          icon="/assets/icons/red-arrow.svg"
          label={data.button.label}
          link={data.button.link}
          variant="dark"
          size="sm"
          showLabel
          btnClass="mt-40"
        />
      </div>
    </section>
  );
}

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
    <section data-shown={shown} className="group/pr section-spacing bg-white">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-30">
          <SectionTitle title={data.title} onReveal={show} lead={1400} className="section-title max-w-[30ch] text-secondary" />
          <div className="flex gap-[10px] pb-[13px]">
            <NavButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={atStart} />
            <NavButton direction="next" onClick={() => swiper?.slideNext()} disabled={atEnd} />
          </div>
        </div>

        <Swiper
          className="mt-60"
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
          onSlideChange={syncEdges}
          onResize={syncEdges}
        >
          {data.items.map((item, i) => (
            // pre-sized to match Swiper (no flash before init)
            <SwiperSlide
              key={item.title}
              className="mr-[15px] w-[calc((100%-1.5px)/1.1)] md:mr-[20px] md:w-[calc((100%-10px)/1.5)] lg:mr-[28px] lg:w-[calc((100%-28px)/2)]"
            >
              <Link
                href={item.link}
                style={{ "--i": i } as CSSProperties}
                className="relative block aspect-[485/351] overflow-hidden rounded-[10px] text-white [clip-path:inset(0_100%_0_0_round_10px)] transition-[clip-path] delay-[calc(var(--i)*150ms)] duration-1200 ease-[cubic-bezier(0.77,0,0.175,1)] group-data-[shown=true]/pr:[clip-path:inset(0_0_0_0_round_10px)] min-[1900px]:min-h-[650px] motion-reduce:[clip-path:none] motion-reduce:transition-none"
              >
                {/* wipes open from the left, photo settles */}
                <span className="absolute inset-0 scale-[1.2] transition-[scale] delay-[calc(var(--i)*150ms)] duration-1600 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[shown=true]/pr:scale-100 motion-reduce:scale-100 motion-reduce:transition-none">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 90vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_36.08%,rgba(0,0,0,0.7)_100%)]" />
                </span>
                <div className="absolute inset-x-0 bottom-0 translate-y-[40px] px-50 pb-40 opacity-0 transition-[translate,opacity] delay-[calc(var(--i)*150ms+600ms)] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/pr:translate-y-0 group-data-[shown=true]/pr:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
                  <h3 className="text-subtitle">{item.title}</h3>
                  <p className="mt-2 text-18 leading-[1.55555556] tracking-[-0.025em]">{item.location}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <RoundButton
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

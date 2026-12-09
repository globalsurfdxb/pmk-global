"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper/types";
import NavButton from "../../common/NavButton";
import RoundButton from "../../common/RoundButton";
import type { ProjectsData } from "../types";

export default function Projects({ data }: { data: ProjectsData }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = (s: SwiperType) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  return (
    <section className="section-spacing bg-white">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-30">
          <h2 className="section-title max-w-[30ch] text-secondary">{data.title}</h2>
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
          {data.items.map((item) => (
            // pre-sized to Swiper's own maths, (100% − (perView − 1) × gap) / perView, so there is no
            // full-width flash before Swiper initialises; Swiper's inline sizes take over after that
            <SwiperSlide
              key={item.title}
              className="mr-[15px] w-[calc((100%-1.5px)/1.1)] md:mr-[20px] md:w-[calc((100%-10px)/1.5)] lg:mr-[28px] lg:w-[calc((100%-28px)/2)]"
            >
              <Link
                href={item.link}
                className="relative block aspect-[485/351] overflow-hidden rounded-[10px] text-white min-[1900px]:min-h-[650px]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 90vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_36.08%,rgba(0,0,0,0.7)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 px-50 pb-40">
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

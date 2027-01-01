"use client";

import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper/types";
import NavButton from "../../common/NavButton";
import SectionTitle from "../../common/SectionTitle";
import { leadershipTeam } from "../data";

// Looping needs an extra slide when all four portraits fit on desktop.
const slides = leadershipTeam.length === 4 ? [...leadershipTeam, ...leadershipTeam] : leadershipTeam;

export default function LeadershipTeam() {
  const slider = useRef<SwiperInstance | null>(null);

  return (
    <section aria-label="Leadership team" className="overflow-hidden pb-120">
      <div className="container">
        <div className="mb-50 flex flex-wrap items-center justify-between gap-20 ">
          <SectionTitle title="Our Leadership team" className="section-title text-secondary" />
          <div className="flex gap-[10px]">
            <NavButton direction="prev" label="Previous team member" onClick={() => slider.current?.slidePrev()} />
            <NavButton direction="next" label="Next team member" onClick={() => slider.current?.slideNext()} />
          </div>
        </div>
        <Swiper
          onSwiper={(instance) => { slider.current = instance; }}
          onBeforeInit={(instance) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              instance.params.speed = 0;
            }
          }}
          className="overflow-visible! [clip-path:inset(0_-100vw_0_0)]"
          loop
          grabCursor
          speed={650}
          slidesPerView={1.2}
          spaceBetween={16}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1280: { slidesPerView: 4, spaceBetween: 30 },
          }}
        >
          {slides.map((member, index) => (
            <SwiperSlide
              key={`${member.image}-${index}`}
              className="group/card mr-4 w-[calc((100%-3.2px)/1.2)] sm:mr-[20px] sm:w-[calc((100%-20px)/2)] lg:mr-[24px] lg:w-[calc((100%-48px)/3)] xl:mr-[30px] xl:w-[calc((100%-90px)/4)]"
            >
              <div className="relative aspect-[433/496] overflow-hidden rounded-10 bg-cream-background">
                <div className="absolute inset-0 bg-linear-to-b from-[#ffdcdf] to-cream-background opacity-0 transition-opacity duration-500 group-[.swiper-slide-active]/card:opacity-100 group-hover/card:opacity-100 motion-reduce:transition-none" />
                <Image
                  src={member.image}
                  alt=""
                  fill
                  draggable={false}
                  sizes="(min-width: 1900px) 433px, (min-width: 1280px) 24vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 84vw"
                  className="object-contain object-bottom"
                />
              </div>
              <h3 className="text-subtitle mt-30 text-black">{member.name}</h3>
              <p className="cmn-tracking mt-[10px]">{member.designation}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { cn } from "@/lib/utils";
import SectionTitle from "../../common/SectionTitle";
import type { WhatWeDoData } from "../types";

type Item = WhatWeDoData["items"][number];

const ease = "ease-[cubic-bezier(0.77,0,0.175,1)]";

function Card({
  item,
  index,
  active = false,
  className = "",
  onActivate,
}: {
  item: Item;
  index: number;
  active?: boolean;
  className?: string;
  onActivate?: () => void;
}) {
  return (
    <Link
      href={item.link}
      // block every native drag (link, image, selected text): Chrome cancels the pointer for it,
      // and Swiper ignores pointercancel outside Safari, so the slider would stay stuck mid-drag
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      style={{ "--i": index } as CSSProperties}
      className={cn("relative block cursor-default select-none overflow-hidden rounded-[10px]", className)}
    >
      {/* wipe reveal, alternating from bottom and top */}
      <span
        className={cn(
          "absolute inset-0 transition-[clip-path] duration-1100 delay-[calc(var(--i)*130ms)] group-data-[shown=true]/wwd:[clip-path:inset(0_0_0_0)] motion-reduce:[clip-path:none] motion-reduce:transition-none",
          ease,
          index % 2 ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(100%_0_0_0)]",
        )}
      >
        <span className="absolute inset-0 scale-125 transition-[scale] delay-[calc(var(--i)*130ms)] duration-1600 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/wwd:scale-100 motion-reduce:scale-100 motion-reduce:transition-none">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width: 1280px) 35vw, (min-width: 768px) 45vw, 85vw"
            className="object-cover"
          />
        </span>
        {/* gradient cross-fade */}
        <span
          className={cn(
            "absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_48.64%,rgba(0,0,0,0.75)_100%)] transition-opacity duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
            active && "opacity-0",
          )}
        />
        <span
          className={cn(
            "absolute inset-0 bg-[linear-gradient(180deg,rgba(227,6,19,0)_37.99%,rgba(227,6,19,0.75)_100%)] transition-opacity duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
            active ? "opacity-100" : "opacity-0",
          )}
        />
        <h3 className="absolute inset-x-0 bottom-0 translate-y-[30px] p-40 text-subtitle text-white opacity-0 transition-[translate,opacity] delay-[calc(var(--i)*130ms+650ms)] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/wwd:translate-y-0 group-data-[shown=true]/wwd:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
          {item.title}
        </h3>
      </span>
    </Link>
  );
}

export default function WhatWeDo({ data }: { data: WhatWeDoData }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [shown, setShown] = useState(false);
  const show = useCallback(() => setShown(true), []);

  return (
    <section data-shown={shown} className="group/wwd bg-white pt-30 overflow-hidden">
      <div className="container">
        <SectionTitle title={data.title} onReveal={show} lead={1000} className="section-title text-secondary" />
      </div>

      {/* xl+ */}
      <div className="mt-30 hidden h-[clamp(440px,34.5vw,662px)] xl:flex">
        {data.items.map((item, index) => (
          <Card
            key={item.title}
            item={item}
            index={index}
            active={index === activeIndex}
            onActivate={() => setActiveIndex(index)}
            className={cn(
              "flex-1 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
              index === activeIndex && "grow-[1.447]",
            )}
          />
        ))}
      </div>

      {/* below xl */}
      <div className="container mt-40 lg:mt-30 xl:hidden">
        <Swiper
        className="!overflow-visible"
          spaceBetween={10}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 1.8 },
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
        >
          {data.items.map((item, index) => (
            <SwiperSlide
              key={item.title}
              className="mr-[10px] w-[calc((100%-2px)/1.2)] sm:w-[calc((100%-8px)/1.8)] md:w-[calc((100%-12px)/2.2)] lg:w-[calc((100%-22px)/3.2)]"
            >
              <Card
                item={item}
                index={index}
                className="max-md:before:block max-md:before:pt-[calc(100%*1.2/1.1*351/485+15px)] md:h-[clamp(340px,calc(330px+9vw),440px)]"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

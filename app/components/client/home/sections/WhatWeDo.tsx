"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { cn } from "@/lib/utils";
import type { WhatWeDoData } from "../types";

type Item = WhatWeDoData["items"][number];

function Card({
  item,
  active = false,
  className = "",
  onActivate,
}: {
  item: Item;
  active?: boolean;
  className?: string;
  onActivate?: () => void;
}) {
  return (
    <Link
      href={item.link}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn("relative block overflow-hidden rounded-[10px]", className)}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(min-width: 1280px) 35vw, (min-width: 768px) 45vw, 85vw"
        className="object-cover"
      />
      {/* gradients can't transition, so the two overlays cross-fade */}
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
      <h3 className="absolute inset-x-0 bottom-0 p-40 text-subtitle text-white">{item.title}</h3>
    </Link>
  );
}

export default function WhatWeDo({ data }: { data: WhatWeDoData }) {
  // xl+: one card is always active (2nd by default, as in the design); hovering another makes it active
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="bg-white pt-30">
      <div className="container">
        <h2 className="section-title text-secondary">{data.title}</h2>
      </div>

      {/* xl+: full width, no gaps; active card expands (625 vs 432 at 1920), the rest shrink */}
      <div className="mt-30 hidden h-[clamp(440px,34.5vw,662px)] xl:flex">
        {data.items.map((item, index) => (
          <Card
            key={item.title}
            item={item}
            active={index === activeIndex}
            onActivate={() => setActiveIndex(index)}
            className={cn(
              "flex-1 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
              index === activeIndex && "grow-[1.447]",
            )}
          />
        ))}
      </div>

      {/* below xl: slider inside the container */}
      <div className="container mt-30 xl:hidden">
        <Swiper
          spaceBetween={10}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 1.8 },
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
        >
          {data.items.map((item) => (
            <SwiperSlide
              key={item.title}
              className="mr-[10px] w-[calc((100%-2px)/1.2)] sm:w-[calc((100%-8px)/1.8)] md:w-[calc((100%-12px)/2.2)] lg:w-[calc((100%-22px)/3.2)]"
            >
              <Card item={item} className="aspect-[432/662]" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

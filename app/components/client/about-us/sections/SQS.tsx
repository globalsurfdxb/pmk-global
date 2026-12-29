"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import SectionTitle from "../../common/SectionTitle";

export type SQSData = {
  title: string;
  description: string;
  items: { title: string; description: string; image: string }[];
};

export default function SQS({ data }: { data: SQSData }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const gallery = useRef<HTMLDivElement>(null);

  function select(index: number) {
    if (index === active) return;
    if (gallery.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Retarget every layer together so interrupted fades keep the same brightness.
      const images = Array.from(gallery.current.querySelectorAll("img"));
      const opacity = images.map((image) => getComputedStyle(image).opacity);
      images.forEach((image, i) => {
        image.animate(
          [{ opacity: opacity[i] }, { opacity: i === index ? 1 : 0 }],
          { duration: 700, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
        );
      });
    }
    setActive(index);
  }

  return (
    <section className="section-spacing bg-white">
      <div className="container grid items-center gap-y-40 lg:grid-cols-[43%_53.19%] lg:justify-between">
        <div>
          <SectionTitle title={data.title} className="section-title text-secondary tracking-[-0.025em]" />
          
          <p className="mt-20 leading-[1.55556] tracking-[-0.025em]">{data.description}</p>

          <div className="mt-40 divide-y divide-border-color border-y border-border-color lg:mt-[clamp(40px,11vw-110px,100px)] lg:max-w-[433px]">
            {data.items.map((item, index) => {
              const open = active === index;
              const panelId = id + "-panel-" + index;

              return (
                <div key={item.title} >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      aria-disabled={open}
                      onClick={() => select(index)}
                      className="group text-subtitle flex w-full cursor-pointer items-center justify-between py-[14.5px] pr-[10px] text-left text-black focus-visible:outline-primary"
                    >
                      {item.title}
                      <Image
                        src="/assets/icons/red-right-nav-arrow.svg"
                        alt=""
                        width={27}
                        height={27}
                        className="size-[23px]  -translate-x-3 opacity-0 transition-[translate,opacity] duration-500 ease-out group-aria-expanded:translate-x-0 group-aria-expanded:opacity-100 motion-reduce:transition-none"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    aria-hidden={!open}
                    className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] aria-hidden:grid-rows-[0fr] aria-hidden:opacity-0 motion-reduce:transition-none"
                  >
                    <div className="overflow-hidden">
                      <p className="pb-[15px] leading-[1.55556] tracking-[-0.025em]">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div ref={gallery} className="relative isolate aspect-[968/593] overflow-hidden rounded-10">
          {data.items.map((item, index) => (
            <Image
              key={item.title}
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1900px) 968px, (min-width: 1024px) 51vw, 100vw"
              aria-hidden={active !== index}
              className="object-cover mix-blend-plus-lighter transition-[scale] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] aria-hidden:scale-105 aria-hidden:opacity-0 motion-reduce:transition-none"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

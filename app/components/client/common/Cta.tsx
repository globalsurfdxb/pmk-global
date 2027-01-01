"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { expandClass, useExpandOnView } from "@/lib/useExpandOnView";
import RoundButton from "./RoundButton";
import SectionTitle from "./SectionTitle";

export type CtaData = {
  title: string;
  description: string;
  button: { label: string; link: string; icon?: string };
};

export default function Cta({ data }: { data: CtaData }) {
  const { ref, containerRef, expanded } = useExpandOnView<HTMLElement>();

  return (
    <section
      ref={ref}
      data-expanded={expanded}
      style={{ "--s": 1 } as CSSProperties}
      className={cn("bg-black py-100 3xl:pt-[113px] 3xl:pb-[112px] text-white", expandClass)}
    >
      <div ref={containerRef} className="container grid items-center gap-50 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionTitle title={data.title} className="section-title" />
          <p className="text-description max-w-[520px] text-white/70 mt-30">{data.description}</p>
        </div>
        <RoundButton
          label={data.button.label}
          link={data.button.link}
          icon={data.button.icon}
          showLabel
          ringClass="border-border-color"
          btnClass="lg:col-span-4 lg:col-start-9 min-[1900px]:ml-[-13px]"
        />
      </div>
    </section>
  );
}

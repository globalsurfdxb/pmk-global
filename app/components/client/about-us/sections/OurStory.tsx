"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import SectionTitle from "../../common/SectionTitle";
import Stats, { type Stat } from "../../common/Stats";

export type OurStoryData = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: Stat[];
};

export default function OurStory({ data }: { data: OurStoryData }) {
  const [statsShown, setStatsShown] = useState(false);
  const showStats = useCallback(() => setStatsShown(true), []);

  return (
    <section className="section-spacing text-secondary">
      <div className="container grid gap-y-40 lg:grid-cols-[34%_1fr] lg:gap-x-[8.5%]">
        <Image
          src={data.image}
          alt={data.imageAlt}
          width={1234}
          height={1054}
          sizes="(min-width: 1900px) 617px, (min-width: 1024px) 34vw, 100vw"
          className="w-full self-center rounded-10"
        />
        <div className="flex flex-col justify-between gap-40 lg:py-30 xl:max-w-[82%]">
          <div>
            <SectionTitle title={data.title} onReveal={showStats} className="section-title mb-30" />
            <p className="xl:max-w-[91%] text-18 leading-[1.55556] tracking-[-0.025em] text-text-color">
              {data.description}
            </p>
          </div>
          <Stats stats={data.stats} play={statsShown} variant="story" />
        </div>
      </div>
    </section>
  );
}

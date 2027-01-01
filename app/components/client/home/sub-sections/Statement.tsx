"use client";

import { useCallback, useState } from "react";
import RoundButton from "../../common/RoundButton";
import SectionTitle from "../../common/SectionTitle";
import Stats from "../../common/Stats";
import type { WhoWeAreData } from "../types";

// stats follow the statement, then the button slides in from the right
export default function Statement({ statement, stats, button }: Pick<WhoWeAreData, "statement" | "stats" | "button">) {
  const [statsShown, setStatsShown] = useState(false);
  const showStats = useCallback(() => setStatsShown(true), []);

  return (
    <>
      <SectionTitle
        as="div"
        title={statement}
        stagger={12}
        onReveal={showStats}
        lead={1500}
        className="section-title text-secondary [&_p]:inline [&_p+p]:before:content-['_']"
      />
      <Stats stats={stats} play={statsShown} />
      <div
        data-shown={statsShown}
        className="mt-60 w-fit translate-x-[100px] opacity-0 transition-[translate,opacity] delay-500 duration-1200 ease-[cubic-bezier(0.16,1,0.3,1)] data-[shown=true]:translate-x-0 data-[shown=true]:opacity-100 lg:mt-120 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none"
      >
        <RoundButton label={button.label} link={button.link} icon="/assets/icons/red-arrow.svg" variant="dark" showLabel />
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import NavButton from "../../common/NavButton";
import type { NewsItemData } from "../types";
import NewsCard from "./NewsCard";

export default function NewsCardList({ data }: { data: NewsItemData[] }) {
  const [pageSize, setPageSize] = useState(8);
  const [offset, setOffset] = useState(0);
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Keep the first story in view even when the page size changes across breakpoints.
    const restoreOffset = () => {
      const value = Number(new URLSearchParams(window.location.search).get("offset"));
      setOffset(Number.isSafeInteger(value) && value > 0 && value < data.length ? value : 0);
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const tablet = window.matchMedia("(min-width: 640px)");
    const resize = () => setPageSize(desktop.matches ? 8 : tablet.matches ? 4 : 2);
    resize();
    restoreOffset();
    window.addEventListener("popstate", restoreOffset);
    desktop.addEventListener("change", resize);
    tablet.addEventListener("change", resize);
    return () => {
      window.removeEventListener("popstate", restoreOffset);
      desktop.removeEventListener("change", resize);
      tablet.removeEventListener("change", resize);
    };
  }, [data.length]);

  if (!data.length) return null;

  const start = Math.floor(offset / pageSize) * pageSize;
  const changePage = (direction: number) => {
    const next = start + direction * pageSize;
    const url = new URL(window.location.href);
    if (next === 0) url.searchParams.delete("offset");
    else url.searchParams.set("offset", String(next));
    window.history.replaceState(null, "", url);
    setOffset(next);
    if (grid.current && grid.current.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      grid.current.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
    }
  };

  return (
    <section aria-label="News list" className="pt-100 pb-120">
      <div className="container">
        <ul ref={grid} className="grid scroll-mt-[110px] gap-x-30 gap-y-40 sm:grid-cols-2 xl:grid-cols-4">
          {data.slice(start, start + pageSize).map((item) => (
            <li key={item.id} className="transition-opacity duration-500 starting:opacity-0 motion-reduce:transition-none">
              <NewsCard item={item} />
            </li>
          ))}
        </ul>
        <nav aria-label="News pages" className="mt-80 flex justify-center gap-[10px]">
          <NavButton direction="prev" label="Previous news page" disabled={start === 0} onClick={() => changePage(-1)} />
          <span className="sr-only" aria-live="polite">
            Page {start / pageSize + 1} of {Math.ceil(data.length / pageSize)}
          </span>
          <NavButton direction="next" label="Next news page" disabled={start + pageSize >= data.length} onClick={() => changePage(1)} />
        </nav>
      </div>
    </section>
  );
}

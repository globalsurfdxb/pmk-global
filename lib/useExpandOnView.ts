"use client";

import { useEffect, useRef, useState } from "react";

// classes for the section: whole section scaled down to the container width with round corners, full size once expanded
export const expandClass =
  "overflow-hidden rounded-[clamp(10px,10px+(100vw-390px)*40/1530,50px)] scale-(--s) transition-[scale,border-radius] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform data-[expanded=true]:scale-100 data-[expanded=true]:rounded-none motion-reduce:transition-none";

/**
 * Section is scaled down to the container width, then expands to full size once its top is 30% into the screen;
 * contracts again when scrolled back below. Put `ref` on the section and `containerRef` on a `.container` in it.
 */
export function useExpandOnView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  // scale that fits the section to the container content width
  useEffect(() => {
    const section = ref.current;
    const container = containerRef.current;
    if (!section || !container) return;
    const measure = () => {
      const styles = getComputedStyle(container);
      const inner = container.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      section.style.setProperty("--s", `${Math.min(inner / section.offsetWidth, 1)}`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setExpanded(true);
        else if (entry.boundingClientRect.top > 0) setExpanded(false);
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return { ref, containerRef, expanded };
}

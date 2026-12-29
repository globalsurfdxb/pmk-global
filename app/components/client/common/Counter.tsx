"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: string;
  play: boolean;
  /** ms before counting starts */
  delay?: number;
  className?: string;
};

// large numbers count only their last 100
const COUNT_SPAN = 100;
const DURATION = 1400;
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export default function Counter({ value, play, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = parseInt(value.replace(/,/g, ""), 10);
  const from = Math.max(0, target - COUNT_SPAN);

  useEffect(() => {
    const el = ref.current;
    if (!el || !play || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start = 0;
    const digits = value.startsWith("0") ? value.length : 0;
    const format = (n: number) => String(n).padStart(digits, "0");
    el.textContent = format(from);
    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min((now - start) / DURATION, 1);
      el.textContent = format(Math.round(from + (target - from) * easeOutExpo(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => (frame = requestAnimationFrame(tick)), delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [play, delay, from, target, value]);

  // the hidden final value keeps the width steady while counting; no tabular-nums, so the
  // digits keep their natural spacing and the heading's tight tracking reads as designed
  return (
    <span className={`inline-grid ${className}`}>
      <span className="invisible col-start-1 row-start-1">{value}</span>
      <span ref={ref} className="col-start-1 row-start-1" aria-hidden>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

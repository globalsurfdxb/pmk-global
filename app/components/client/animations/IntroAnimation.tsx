"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

const INTRO_ENABLED = process.env.NEXT_PUBLIC_ENABLE_INTRO !== "false";

const HERO = "/assets/images/home/hero/hero-poster.jpeg";
// centre tile is the full hero poster, which expands into the real hero underneath;
// side tiles are 420px square WebP thumbnails made from the section images
const TILES = [
  "/assets/images/intro/contracting.webp",
  "/assets/images/intro/technical-services.webp",
  "/assets/images/intro/pr-1.webp",
  "/assets/images/intro/pr-2.webp",
  HERO,
  "/assets/images/intro/mixed-use-development.webp",
  "/assets/images/intro/logistics-warehouse.webp",
  "/assets/images/intro/modular-transport.webp",
  "/assets/images/intro/joinery-industry.webp",
];
const CENTER = 4;

// 1 tiles glide in, 2 hero opens to full screen while side tiles shrink slightly and move out, 3 fades into the real hero
// each step starts when the previous animation ends, so slow first paints never cut a step short
const HOLD = 150; // pause after the tiles settle
const SAFETY = 8000; // finishes anyway if an animation event never fires

declare global {
  interface Window {
    __introComplete?: boolean;
  }
}

// plays once per visit: coming back to the home page from another page skips it
const played = () => typeof window !== "undefined" && !!window.__introComplete;

const complete = () => {
  window.__introComplete = true;
  window.dispatchEvent(new Event("introComplete"));
};

// slight overshoot for an elastic settle
const glide = "transition-[translate] duration-1500 ease-[cubic-bezier(0.25,1.2,0.4,1)]";
// gaps start wide and close in to the set gap while the row glides; an even curve keeps the
// closing visible on screen instead of finishing while the row is still off to the right
const breathe = "transition-[translate] duration-1500 ease-[cubic-bezier(0.33,0,0.2,1)]";
// side tiles move out and shrink slightly with the hero opening, as if pushed out by it
const push = "transition-[translate,scale] duration-1100 ease-[cubic-bezier(0.76,0,0.24,1)]";

export default function IntroAnimation() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(() => !INTRO_ENABLED || played());
  const lenis = useLenis();
  const rootRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLSpanElement>(null);

  // scale that fits the full-screen hero image into the tile, so the tile shows the whole picture
  useEffect(() => {
    const root = rootRef.current;
    const tile = tileRef.current;
    if (!root || !tile) return;
    const measure = () =>
      root.style.setProperty("--hs", String(tile.offsetWidth / Math.min(window.innerWidth, window.innerHeight)));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [done]);

  const finish = useCallback(() => {
    document.documentElement.style.overflow = "";
    setDone(true);
    complete();
  }, []);

  useEffect(() => {
    if (!INTRO_ENABLED) return complete();
    if (played()) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const start = setTimeout(() => setStep(1), 100);
    const end = setTimeout(finish, reduced ? 0 : SAFETY);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
      root.style.overflow = "";
    };
  }, [finish]);

  // keep smooth scroll paused while the intro plays
  useEffect(() => {
    if (!lenis) return;
    if (done) return lenis.start();
    lenis.stop();
    // leaving the home page mid-intro must not leave scrolling paused
    return () => lenis.start();
  }, [lenis, done]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && step === 3) finish();
      }}
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-white transition-opacity duration-500 [--gap:clamp(16px,2.4vw,46px)] [--w:clamp(111px,calc(8.4vw+15px),183px)] motion-reduce:hidden",
        step >= 3 && "opacity-0",
      )}
    >
      {/* PMK wordmark across the screen in black at 3%; portrait screens get P/M/K stacked so it clears the card row */}
      <Image
        src="/assets/logos/logo-pmk.svg"
        alt=""
        width={97}
        height={21}
        priority
        className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[92vw] max-w-none -translate-1/2 opacity-[0.03] brightness-0 portrait:hidden"
      />
      <Image
        src="/assets/logos/logo-pmk-stacked.svg"
        alt=""
        width={32}
        height={71}
        priority
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(84svh,190vw)] w-auto max-w-none -translate-1/2 opacity-[0.03] brightness-0 landscape:hidden"
      />

      {/* row starts fully past the window's right edge (first tile included), so nothing shows at first */}
      {/* window with faded edges, cutting into the outer tiles */}
      <div className="w-[calc(var(--w)*4.6+var(--gap)*4)] max-w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_16%,black_84%,transparent)]">
        <div
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && step === 1) setTimeout(() => setStep(2), HOLD);
          }}
          className={cn("flex justify-center gap-(--gap)", glide, step >= 1 ? "translate-x-0" : "translate-x-[calc(var(--w)*11.3+var(--gap)*6)]")}
        >
          {TILES.map((src, i) => (
            <span
              key={src}
              style={{ "--i": i, "--c": CENTER, "--side": Math.sign(i - CENTER) } as CSSProperties}
              className={cn(
                "size-(--w) shrink-0",
                breathe,
                step >= 1 ? "translate-x-0" : "translate-x-[calc((var(--i)-var(--c))*var(--w))]",
              )}
            >
              <span
                className={cn(
                  "relative block size-full overflow-hidden rounded-[6px]",
                  push,
                  step >= 2 && i !== CENTER && "translate-x-[calc(var(--side)*50vw)] scale-85",
                )}
              >
                {i === CENTER ? (
                  // screen-sized, centred and scaled to fit, so it matches the opening layer pixel for pixel
                  <span ref={tileRef} className="absolute inset-0">
                    <span className="absolute top-1/2 left-1/2 h-svh w-screen -translate-1/2 scale-(--hs)">
                      <Image src={src} alt="" fill sizes="100vw" priority className="object-cover" />
                    </span>
                  </span>
                ) : (
                  <Image src={src} alt="" fill unoptimized loading="eager" className="object-cover" />
                )}
                {/* same bottom shade as the project cards */}
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_20%,rgba(0,0,0,0.85)_100%)]" />
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* hero layer: starts as the centre tile, opens to full screen with corners rounding up then settling square (globals.css) */}
      <div
        data-open={step >= 2}
        onAnimationEnd={(e) => {
          if (e.animationName === "intro-open") setStep(3);
        }}
        className={cn("intro-open absolute inset-0", step < 2 && "invisible")}
      >
        {/* starts at the tile's fit scale and grows to full size as it opens */}
        <span
          className={cn(
            "absolute inset-0 transition-[scale] duration-1100 ease-[cubic-bezier(0.76,0,0.24,1)]",
            step >= 2 ? "scale-100" : "scale-(--hs)",
          )}
        >
          <Image src={HERO} alt="" fill sizes="100vw" priority className="object-cover" />
          {/* the tile's shade, sized to match the tile at fit scale, fading out as the hero opens */}
          <span
            className={cn(
              "absolute top-1/2 left-1/2 size-[min(100vw,100svh)] -translate-1/2 bg-[linear-gradient(180deg,rgba(0,0,0,0)_20%,rgba(0,0,0,0.85)_100%)] transition-opacity duration-1100",
              step >= 2 && "opacity-0",
            )}
          />
        </span>
        {/* darkens to match the hero overlay as it opens */}
        <span
          className={cn(
            "absolute inset-0 bg-black/60 transition-opacity duration-1100",
            step >= 2 ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    </div>
  );
}

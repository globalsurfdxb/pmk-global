"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import { CONTACT_LINK, FOOTER_CONTACT, NAV_ITEMS } from "./data";

const ease = "ease-[cubic-bezier(0.76,0,0.24,1)]";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 80) setHidden(false);
        else if (delta > 4) setHidden(true);
        else if (delta < -4) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const lenis = useLenis();

  // page stays put behind the open menu; Escape closes it
  useEffect(() => {
    if (!menuOpen) return;
    // lenis covers wheel; overflow covers native touch scrolling
    lenis?.stop();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, lenis]);

  return (
    <>
    {/* dims the page behind the menu; tap to close */}
    <div
      aria-hidden
      onClick={closeMenu}
      className={cn(
        "fixed inset-0 z-40 bg-black/40 transition-opacity duration-500 xl:hidden",
        ease,
        menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    />
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-[clamp(16px,2.1vw,40px)] z-50 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
        hidden && !menuOpen && "-translate-y-[calc(100%+clamp(16px,2.1vw,40px))]",
      )}
    >
      {/* the hidden mobile menu still takes up height here, so this box would sit invisibly over the
          page and swallow clicks and drags; only the bar and the open menu take pointer events */}
      <div className="container">
        <div className="pointer-events-auto relative flex items-center justify-between rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] py-[5px] pr-[6px] pl-[clamp(16px,1.58vw,30px)]">
          <Link href="/" onClick={closeMenu} aria-label="PMK Group home" className="shrink-0">
            <Image
              src="/assets/logos/logo-color.svg"
              alt="PMK Group"
              width={230}
              height={21}
              priority
              className="h-auto w-[clamp(140px,12.1vw,230px)]"
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:block 3xl:absolute 3xl:inset-x-0 3xl:mx-auto 3xl:w-fit">
            <ul className="flex items-center gap-[clamp(18px,2.9vw-19px,36px)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-block whitespace-nowrap text-16 leading-[1.25] tracking-[-0.02em] uppercase text-black transition-[color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-103 hover:text-primary active:scale-97"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={CONTACT_LINK.href}
              onClick={closeMenu}
              className="hidden xl:inline-flex max-h-[46px] min-h-[38px] md:min-h-[40px] xl:min-h-[42px] 2xl:min-h-[44px] 3xl:min-h-[46px] items-center justify-center whitespace-nowrap rounded-full bg-black px-[clamp(18px,1.42vw,27px)] py-[clamp(10px,0.74vw,14px)] text-16 leading-[1.25] tracking-[-0.02em] uppercase text-white group/cta relative isolate overflow-hidden transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95"
            >
              {/* primary fill closes in from top and bottom on hover, as on RoundButton */}
              <span aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full -translate-y-[101%] rounded-b-[40%] bg-primary transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/cta:-translate-y-[15%]" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-full translate-y-[101%] rounded-t-[40%] bg-primary transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/cta:translate-y-[15%]" />
              <span className="text-trim">{CONTACT_LINK.label}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              data-open={menuOpen}
              className="group/burger relative flex size-[38px] cursor-pointer items-center justify-center transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-90 xl:hidden"
            >
              {/* opening: lines meet in the middle, then turn into an X; closing runs the other way */}
              {[-1, 1].map((dir) => (
                <span
                  key={dir}
                  style={{ "--dir": dir } as CSSProperties}
                  className={cn(
                    "absolute h-[1.5px] w-[18px] rounded-full bg-black",
                    "translate-y-[calc(var(--dir)*4px)] transition-[translate,rotate,background-color,width] duration-300",
                    ease,
                    "[transition-delay:250ms,0ms,0ms,0ms]",
                    "group-data-[open=true]/burger:translate-y-0 group-data-[open=true]/burger:rotate-[calc(var(--dir)*45deg)]",
                    "group-data-[open=true]/burger:[transition-delay:0ms,250ms,0ms,0ms]",
                    "last:w-[12px] last:translate-x-[3px] group-data-[open=true]/burger:last:w-[18px] group-data-[open=true]/burger:last:translate-x-0",
                    "first:bg-primary",
                  )}
                />
              ))}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Mobile"
          data-open={menuOpen}
          className={cn(
            "group/menu invisible mt-2 max-h-[calc(100svh-clamp(16px,2.1vw,40px)-70px)] overflow-y-auto overscroll-contain rounded-[10px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] xl:hidden",
            "[clip-path:inset(0_0_100%_0_round_10px)] transition-[clip-path,visibility] duration-700",
            ease,
            "data-[open=true]:pointer-events-auto data-[open=true]:visible data-[open=true]:[clip-path:inset(0_0_0_0_round_10px)]",
          )}
        >
          <ul className="px-[clamp(20px,5vw,32px)] pt-[clamp(10px,2vw,18px)]">
            {NAV_ITEMS.map((item, i) => (
              <li
                key={item.label}
                style={{ "--i": i } as CSSProperties}
                className="relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-black/10 after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.76,0,0.24,1)] group-data-[open=true]/menu:after:scale-x-100 group-data-[open=true]/menu:after:delay-[calc(200ms+var(--i)*45ms)] last:after:hidden"
              >
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                  className="group/item flex items-center justify-between gap-20 py-[clamp(12px,2.6vw,18px)]"
                >
                  {/* label rises out of its own line */}
                  <span className="flex items-center gap-[12px] overflow-hidden">
                    <span
                      aria-hidden
                      className="block h-[0.9em] w-[2px] shrink-0 origin-bottom scale-y-0 bg-primary text-[clamp(17px,4.4vw,24px)] transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/menu:scale-y-100 group-data-[open=true]/menu:duration-700 group-data-[open=true]/menu:delay-[calc(260ms+var(--i)*45ms)]"
                    />
                    <span className="block translate-y-full text-[clamp(17px,4.4vw,24px)] font-medium leading-[1.15] tracking-[-0.03em] text-black transition-[translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:text-primary group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:duration-700 group-data-[open=true]/menu:delay-[calc(200ms+var(--i)*45ms),0ms]">
                      {item.label}
                    </span>
                  </span>
                  <span className="flex size-[34px] shrink-0 scale-50 items-center justify-center rounded-full border border-black/10 opacity-0 transition-[scale,opacity,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:border-primary group-hover/item:bg-primary group-data-[open=true]/menu:scale-100 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:duration-600 group-data-[open=true]/menu:delay-[calc(300ms+var(--i)*45ms),calc(300ms+var(--i)*45ms),0ms,0ms]">
                    <Image
                      src="/assets/icons/footer-btn-arrow.svg"
                      alt=""
                      width={12}
                      height={12}
                      aria-hidden
                      className="size-[11px] brightness-0 transition-[rotate,filter] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/item:rotate-45 group-hover/item:invert"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="m-[6px] mt-[clamp(10px,2vw,16px)] flex translate-y-[16px] flex-wrap items-center justify-between gap-x-20 gap-y-[12px] rounded-[8px] bg-cream-background p-[clamp(14px,3.6vw,22px)] opacity-0 transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:duration-700 group-data-[open=true]/menu:delay-[550ms]">
            <div className="grid gap-[2px] text-16 tracking-[-0.02em]">
              <a href={`tel:${FOOTER_CONTACT.phone.replace(/\s/g, "")}`} tabIndex={menuOpen ? 0 : -1} className="font-semibold text-secondary transition-colors duration-300 hover:text-primary">
                {FOOTER_CONTACT.phone}
              </a>
              <a href={`mailto:${FOOTER_CONTACT.email}`} tabIndex={menuOpen ? 0 : -1} className="text-text-color/70 transition-colors duration-300 hover:text-primary">
                {FOOTER_CONTACT.email}
              </a>
            </div>
            <Link
              href={CONTACT_LINK.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-black px-[27px] text-16 leading-[1.25] tracking-[-0.02em] uppercase text-white group/cta relative isolate overflow-hidden transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95"
            >
              {/* primary fill closes in from top and bottom on hover, as on RoundButton */}
              <span aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full -translate-y-[101%] rounded-b-[40%] bg-primary transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/cta:-translate-y-[15%]" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-full translate-y-[101%] rounded-t-[40%] bg-primary transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/cta:translate-y-[15%]" />
              <span className="text-trim">{CONTACT_LINK.label}</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
    </>
  );
}

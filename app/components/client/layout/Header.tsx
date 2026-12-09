"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CONTACT_LINK, NAV_ITEMS } from "./data";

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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-[clamp(16px,2.1vw,40px)] z-50 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
        hidden && !menuOpen && "-translate-y-[calc(100%+clamp(16px,2.1vw,40px))]",
      )}
    >
      <div className="container">
        <div className="relative flex items-center justify-between rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] py-[5px] pr-[6px] pl-[clamp(16px,1.58vw,30px)]">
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

          <nav aria-label="Main" className="hidden xl:block 2xl:absolute 2xl:inset-x-0 2xl:mx-auto 2xl:w-fit">
            <ul className="flex items-center gap-[clamp(18px,2.9vw-19px,36px)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="whitespace-nowrap text-16 leading-[1.25] tracking-[-0.02em] uppercase text-black transition-colors duration-300 hover:text-primary"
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
              className="hidden xl:inline-flex max-h-[46px] min-h-[38px] md:min-h-[40px] xl:min-h-[42px] 2xl:min-h-[44px] 3xl:min-h-[46px] items-center justify-center whitespace-nowrap rounded-full bg-black px-[clamp(18px,1.42vw,27px)] py-[clamp(10px,0.74vw,14px)] text-16 leading-[1.25] tracking-[-0.02em] uppercase text-white transition-[background-color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary active:scale-95"
            >
              <span className="text-trim">{CONTACT_LINK.label}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative flex size-[38px] cursor-pointer items-center justify-center transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 xl:hidden"
            >
              <span className={cn("absolute h-[1.5px] w-[20px] bg-black", menuOpen ? "rotate-45" : "-translate-y-[4px]")} />
              <span className={cn("absolute h-[1.5px] w-[20px] bg-black", menuOpen ? "-rotate-45" : "translate-y-[4px]")} />
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className={cn(
            "mt-2 grid overflow-hidden rounded-[24px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] xl:hidden",
            menuOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="border-b border-black/10 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                    className="block px-6 py-4 text-16 leading-[1.25] tracking-[-0.02em] uppercase text-black transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-6 pt-2 pb-6">
              <Link
                href={CONTACT_LINK.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-black px-[27px] text-16 leading-[1.25] tracking-[-0.02em] uppercase text-white transition-[background-color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary active:scale-95"
              >
                <span className="text-trim">{CONTACT_LINK.label}</span>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

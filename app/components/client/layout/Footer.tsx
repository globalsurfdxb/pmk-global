"use client";

import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  FOOTER_ADDRESSES,
  FOOTER_CONTACT,
  FOOTER_LEGAL_LINKS,
  FOOTER_MENUS,
  SOCIAL_LINKS,
  VENDOR_LINK,
} from "./data";

const headingClass = "text-23 font-semibold uppercase leading-[1.30434783] tracking-[-0.025em] text-secondary";
const labelClass = "text-18 font-semibold uppercase leading-[1.66666667] tracking-[-0.025em] text-text-color";

const columns = "lg:grid lg:grid-cols-[55fr_45fr] min-[1900px]:grid-cols-[calc(56%+10px)_1fr]";
const rightColumn = "lg:pl-[clamp(30px,2.9vw,56px)]";
const ease = "duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]";

export default function Footer() {
  const [user, domain] = FOOTER_CONTACT.email.split("@");
  // open accordion menu below lg
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lenis = useLenis();
  const follow = useRef(0);

  // while a menu opens, lift the page with it if its links would land below the screen
  const toggle = (index: number, open: boolean) => {
    setOpenIndex(open ? null : index);
    cancelAnimationFrame(follow.current);
    if (open) return;
    const panel = document.getElementById(`footer-menu-${index}`);
    if (!panel) return;
    let start = 0;
    const step = (time: number) => {
      start ||= time;
      const overflow = panel.getBoundingClientRect().bottom + 24 - window.innerHeight;
      if (overflow > 0) {
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(lenis.scroll + overflow, { immediate: true });
        } else {
          window.scrollBy(0, overflow);
        }
      }
      if (time - start < 500) follow.current = requestAnimationFrame(step); // panel transition (400ms) + margin
    };
    follow.current = requestAnimationFrame(step);
  };

  return (
    <footer className="bg-white text-text-color">
      <div className="container">
        <div className={`pt-100 pb-80 max-lg:flex max-lg:flex-col ${columns}`}>
          <div className="flex flex-col lg:grid lg:content-between lg:gap-x-80 lg:gap-y-100 lg:grid-cols-[repeat(3,max-content)] lg:pr-[clamp(30px,2.9vw,56px)] 3xl:gap-x-90 min-[1900px]:grid-cols-[306px_max-content_max-content] min-[1900px]:gap-y-[109px]">
            {/* below lg each menu is an accordion (one open at a time); lg+ shows plain columns */}
            {FOOTER_MENUS.map((menu, index) => {
              const open = openIndex === index;
              const panelId = `footer-menu-${index}`;
              return (
                <nav
                  key={menu.heading}
                  aria-label={menu.heading}
                  className="max-lg:border-b max-lg:border-border-color/50 max-lg:first:border-t lg:w-fit"
                >
                  <h2 className={headingClass}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => toggle(index, open)}
                      className="flex w-full cursor-pointer items-center justify-between gap-20 py-20 text-left uppercase lg:hidden"
                    >
                      {menu.heading}
                      {/* plus that turns into a minus */}
                      <span aria-hidden className="relative size-3.5 shrink-0">
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-secondary" />
                        <span
                          className={cn(
                            "absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-secondary transition-transform",
                            ease,
                            open && "rotate-90",
                          )}
                        />
                      </span>
                    </button>
                    <span className="max-lg:hidden">{menu.heading}</span>
                  </h2>
                  {/* 0fr → 1fr animates the height; invisible keeps closed links out of the tab order */}
                  <div
                    id={panelId}
                    className={cn(
                      "grid transition-[grid-template-rows,visibility] lg:visible lg:grid-rows-[1fr]",
                      ease,
                      open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                    )}
                  >
                    {/* clips only while the accordion animates; lg+ columns are fit to their longest link,
                        so clipping there would cut off the hover scale */}
                    <div className="overflow-hidden lg:overflow-visible">
                      <ul className="text-18 leading-[2] tracking-[-0.025em] max-lg:pb-20 lg:mt-[clamp(16px,1.37vw,26px)]">
                        {menu.items.map((item) => (
                          <li key={item.label}>
                            <Link href={item.href} className="inline-block origin-left transition-[color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-103 hover:text-primary active:scale-97">
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </nav>
              );
            })}

            {/* subgrid row; w-0 keeps it from widening columns */}
            <div className="col-span-full flex flex-wrap items-center gap-30 max-lg:mt-40 lg:grid lg:grid-cols-subgrid lg:gap-x-80 3xl:gap-x-90">
              <ul className="flex gap-[6.44px] lg:w-0">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      aria-label={social.label}
                      className="group flex size-[40px] items-center justify-center rounded-full border border-border-color transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 3xl:size-[46px]"
                    >
                      {/* SVG as mask for hover colour */}
                      <span
                        aria-hidden
                        style={{ maskImage: `url(${social.icon})`, WebkitMaskImage: `url(${social.icon})` }}
                        className="size-[20px] bg-text-color mask-contain mask-center mask-no-repeat transition-colors duration-300 group-hover:bg-primary 3xl:size-[24px]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="lg:w-0">
                <Link
                  href={VENDOR_LINK.href}
                  className="group/vendor inline-flex max-h-[46px] w-max items-center gap-[10px] rounded-full border border-border-color transition-[border-color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary active:scale-95 py-[2.5px] pr-[3px] pl-[14px] text-16 leading-[1.25] tracking-[-0.02em] uppercase text-secondary"
                >
                  <span className="text-trim whitespace-nowrap">{VENDOR_LINK.label}</span>
                  <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-primary md:size-[35px] 3xl:size-[39px]">
                    <Image
                      src="/assets/icons/footer-btn-arrow.svg"
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden
                      className="size-[12px] transition-[rotate,scale] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/vendor:rotate-45 group-hover/vendor:scale-85 md:size-[13px] 3xl:size-[15px]"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* below lg the logo + contact block leads, the menus follow */}
          <div className={`flex flex-col max-lg:order-first max-lg:mb-60 lg:border-l lg:border-border-color/50 ${rightColumn}`}>
            <Link href="/" aria-label="PMK Group home">
              <Image
                src="/assets/logos/logo-color.svg"
                alt="PMK Group"
                width={279}
                height={26}
                className="h-auto min-[1900px]:min-h-[26px] w-[clamp(180px,14.5vw,279px)]"
              />
            </Link>

            <div className="mt-50 grid gap-30 3xl:gap-60 min-[1900px]:gap-[68px] sm:grid-cols-[repeat(2,auto)] sm:justify-start lg:grid-cols-1 xl:grid-cols-[repeat(2,auto)]">
              {FOOTER_ADDRESSES.map((item) => (
                <div key={item.heading}>
                  <h2 className={headingClass}>{item.heading}</h2>
                  <div
                    className="mt-4 text-18 leading-[1.55555556] tracking-[-0.025em] text-text-color/70"
                    dangerouslySetInnerHTML={{ __html: item.address }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-40 lg:mt-auto lg:pt-40">
              <h2 className={labelClass}>Telephone</h2>
              <a
                href={`tel:${FOOTER_CONTACT.phone.replace(/\s/g, "")}`}
                className="mt-[5px] inline-block text-subtitle font-semibold text-secondary transition-colors duration-300 hover:text-primary"
              >
                {FOOTER_CONTACT.phone}
              </a>

              <h2 className={`${labelClass} mt-30 3xl:mt-[34px]`}>Email</h2>
              <a
                href={`mailto:${FOOTER_CONTACT.email}`}
                className="group mt-[5px] inline-block text-subtitle font-semibold text-secondary transition-colors duration-300 hover:text-primary"
              >
                {user}
                <span className="text-primary transition-colors duration-300 group-hover:text-secondary">@</span>
                {domain}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-cream-background">
        <div className={`container flex flex-col gap-[10px] lg:gap-0 py-[23px] text-16 leading-[1.25] tracking-[-0.025em] ${columns}`}>
          <ul className="flex flex-wrap gap-x-50 gap-y-[6px]">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors duration-300 hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={`lg:border-l lg:border-transparent ${rightColumn}`}>©{new Date().getFullYear()} PMK Group. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import { RiFacebookBoxFill, RiInstagramLine, RiLinkedinBoxFill, RiYoutubeFill } from "react-icons/ri";
import {
  FOOTER_ADDRESSES,
  FOOTER_CONTACT,
  FOOTER_LEGAL_LINKS,
  FOOTER_MENUS,
  SOCIAL_LINKS,
  VENDOR_LINK,
} from "./data";

const SOCIAL_ICONS = {
  linkedin: RiLinkedinBoxFill,
  instagram: RiInstagramLine,
  facebook: RiFacebookBoxFill,
  youtube: RiYoutubeFill,
};

const headingClass = "text-23 font-semibold uppercase leading-[1.30434783] tracking-[-0.025em] text-secondary";
const labelClass = "text-18 font-semibold uppercase leading-[1.25] tracking-[-0.025em] text-secondary";

/* Left (menus) and right (contact) columns; the bottom bar reuses the same split */
const columns = "lg:grid lg:grid-cols-[56fr_44fr]";
const rightColumn = "lg:pl-[clamp(30px,2.9vw,56px)]";

export default function Footer() {
  const [user, domain] = FOOTER_CONTACT.email.split("@");

  return (
    <footer className="bg-white text-text-color">
      <div className="container">
        <div className={`section-top-spacing pb-90 ${columns}`}>
          {/* menus + socials + vendor registration */}
          <div className="flex flex-col justify-between gap-60 lg:pr-[clamp(30px,2.9vw,56px)]">
            <div className="grid grid-cols-2 gap-x-30 gap-y-50 sm:grid-cols-[1.25fr_1fr_1fr]">
              {FOOTER_MENUS.map((menu) => (
                <nav key={menu.heading} aria-label={menu.heading}>
                  <h2 className={headingClass}>{menu.heading}</h2>
                  <ul className="mt-30 text-18 leading-[1.94444444] tracking-[-0.025em]">
                    {menu.items.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} className="transition-colors duration-300 hover:text-primary">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            <div className="grid grid-cols-1 items-center gap-30 sm:grid-cols-[1.25fr_2fr]">
              <ul className="flex gap-[clamp(6px,0.52vw,10px)]">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICONS[social.type];
                  return (
                    <li key={social.type}>
                      <Link
                        href={social.href}
                        aria-label={social.label}
                        className="flex size-[40px] items-center justify-center rounded-full border border-border-color text-black transition-colors duration-300 hover:text-primary 3xl:size-[46px]"
                      >
                        <Icon aria-hidden className="size-[18px] 3xl:size-[20px]" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <Link
                href={VENDOR_LINK.href}
                className="inline-flex w-fit items-center gap-[10px] rounded-full border border-border-color py-[4px] pr-[4px] pl-[18px] text-16 leading-[1.25] tracking-[-0.02em] uppercase text-secondary"
              >
                <span className="text-trim whitespace-nowrap">{VENDOR_LINK.label}</span>
                <span className="flex size-[32px] items-center justify-center rounded-full bg-primary 3xl:size-[38px]">
                  {/* red arrow icon turned white */}
                  <Image
                    src="/assets/icons/red-arrow.svg"
                    alt=""
                    width={30}
                    height={30}
                    aria-hidden
                    className="size-[11px] brightness-0 invert 3xl:size-[13px]"
                  />
                </span>
              </Link>
            </div>
          </div>

          {/* logo + addresses + contact */}
          <div className={`mt-60 border-t border-border-color pt-60 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 ${rightColumn}`}>
            <Link href="/" aria-label="PMK Group home" className="inline-block">
              <Image
                src="/assets/logos/logo-color.svg"
                alt="PMK Group"
                width={279}
                height={26}
                className="h-auto w-[clamp(180px,14.5vw,279px)]"
              />
            </Link>

            <div className="mt-[clamp(30px,4.2vw,80px)] grid gap-30 sm:grid-cols-2">
              {FOOTER_ADDRESSES.map((item) => (
                <div key={item.heading}>
                  <h2 className={headingClass}>{item.heading}</h2>
                  <p className="mt-20 max-w-[320px] text-18 leading-[1.55555556] tracking-[-0.025em] text-[#9A9A9A]">
                    {item.address}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-[clamp(40px,4.2vw,80px)]">
              <h2 className={labelClass}>Telephone</h2>
              <a
                href={`tel:${FOOTER_CONTACT.phone.replace(/\s/g, "")}`}
                className="mt-[clamp(8px,0.6vw,12px)] inline-block text-subtitle font-medium text-secondary transition-colors duration-300 hover:text-primary"
              >
                {FOOTER_CONTACT.phone}
              </a>
            </div>

            <div className="mt-[clamp(30px,3.2vw,60px)]">
              <h2 className={labelClass}>Email</h2>
              <a
                href={`mailto:${FOOTER_CONTACT.email}`}
                className="mt-[clamp(8px,0.6vw,12px)] inline-block text-subtitle font-medium text-secondary"
              >
                {user}
                <span className="text-primary">@</span>
                {domain}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar: 66px tall at full size */}
      <div className="bg-cream-background">
        <div className={`container flex flex-col gap-[10px] py-[23px] text-16 leading-[1.25] tracking-[-0.02em] ${columns}`}>
          <ul className="flex flex-wrap gap-x-[clamp(20px,2.6vw,50px)] gap-y-[6px]">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors duration-300 hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={rightColumn}>©{new Date().getFullYear()} PMK Group. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

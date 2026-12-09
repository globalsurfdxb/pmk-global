import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface RoundButtonProps {
  /** Visible text when showLabel is set, otherwise the accessible name */
  label: string;
  showLabel?: boolean;
  /** light: white ring for dark backgrounds, dark: muted ring for light backgrounds */
  variant?: "light" | "dark";
  /** lg: 133px circle (hero, Read More), sm: 47px circle (inline links like See All Projects) */
  size?: "lg" | "sm";
  link?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  icon?: string;
  btnClass?: string;
  /** Extra classes for the circle, e.g. border-border-color to change the ring colour */
  ringClass?: string;
  iconClass?: string;
}

export default function RoundButton({
  label,
  showLabel = false,
  variant = "light",
  size = "lg",
  link,
  onClick,
  type = "button",
  icon = "/assets/icons/red-arrow.svg",
  btnClass = "",
  ringClass = "",
  iconClass = "",
}: RoundButtonProps) {
  const content = (
    <>
      {/* lg: 133px circle / 30px arrow from 3xl, sm: 47px / 15px; both scaled down per breakpoint */}
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border",
          size === "lg"
            ? "size-[64px] sm:size-[72px] md:size-[84px] lg:size-[96px] xl:size-[110px] 2xl:size-[120px] 3xl:size-[133px]"
            : "size-[38px] md:size-[42px] xl:size-[44px] 3xl:size-[47px]",
          variant === "light" ? "border-white" : "border-border-color",
          ringClass,
        )}
      >
        <Image
          src={icon}
          alt=""
          width={30}
          height={30}
          aria-hidden
          className={cn(
            size === "lg"
              ? "size-[16px] sm:size-[18px] md:size-[20px] lg:size-[22px] xl:size-[25px] 2xl:size-[27px] 3xl:size-[30px]"
              : "size-[12px] md:size-[13px] xl:size-[14px] 3xl:size-[15px]",
            iconClass,
          )}
        />
      </span>
      {showLabel && (
        <span
          className={cn(
            "whitespace-nowrap text-16 leading-[1.25] tracking-[-0.02em] uppercase text-trim",
            variant === "light" ? "text-white" : "text-[#333333]",
          )}
        >
          {label}
        </span>
      )}
    </>
  );

  const className = cn(
    "inline-flex w-fit items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4",
    size === "lg" ? "gap-4 3xl:gap-[17px]" : "gap-[10px]",
    variant === "light" ? "focus-visible:outline-white" : "focus-visible:outline-secondary",
    btnClass,
  );

  if (link) {
    return (
      <Link href={link} aria-label={showLabel ? undefined : label} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={showLabel ? undefined : label}
      className={cn(className, "cursor-pointer")}
    >
      {content}
    </button>
  );
}

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const defaultArrow = "/assets/icons/project-arrow.svg";

interface RoundButtonProps {
  label: string;
  showLabel?: boolean;
  variant?: "light" | "dark";
  size?: "lg" | "sm";
  link?: string;
  download?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  icon?: string;
  btnClass?: string;
  /** extra classes for the circle */
  ringClass?: string;
  iconClass?: string;
}

export default function RoundButton({
  label,
  showLabel = false,
  variant = "light",
  size = "lg",
  link,
  download,
  ariaLabel,
  onClick,
  type = "button",
  icon = defaultArrow,
  btnClass = "",
  ringClass = "",
  iconClass = "",
}: RoundButtonProps) {
  const content = (
    <>
      <span
        className={cn(
          "relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border transition-[scale,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:border-primary group-active/btn:scale-95 motion-reduce:transition-none",
          size === "lg"
            ? "size-[64px] sm:size-[72px] md:size-[84px] lg:size-[96px] xl:size-[110px] 2xl:size-[120px] 3xl:size-[133px]"
            : "size-[38px] md:size-[42px] xl:size-[44px] 3xl:size-[47px]",
          variant === "light" ? "border-white" : "border-border-color",
          ringClass,
        )}
      >
        {/* primary fill closes in from top and bottom on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-full -translate-y-[101%] rounded-b-[40%] bg-primary transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-[15%]"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-full translate-y-[101%] rounded-t-[40%] bg-primary transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:translate-y-[15%]"
        />
        <Image
          src={icon}
          alt=""
          width={30}
          height={30}
          aria-hidden
          className={cn(
            "transition-[filter,rotate] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:rotate-45 group-hover/btn:brightness-0 group-hover/btn:invert",
            size === "lg"
              ? "size-[16px] sm:size-[18px] md:size-[20px] lg:size-[22px] xl:size-[25px] 2xl:size-[27px] 3xl:size-[30px]"
              : "size-[12px] md:size-[13px] xl:size-[14px] 3xl:size-[15px]",
            size === "sm" && icon === defaultArrow && "size-[15px]!",
            iconClass,
          )}
        />
      </span>
      {showLabel && (
        <span
          className={cn(
            "whitespace-nowrap text-16 leading-[1.25] tracking-[-0.02em] uppercase text-trim transition-[translate] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:translate-x-1",
            variant === "light" ? "text-white" : "text-[#333333]",
          )}
        >
          {label}
        </span>
      )}
    </>
  );

  const className = cn(
    "group/btn inline-flex w-fit items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4",
    size === "lg" ? "gap-4 3xl:gap-[17px]" : "gap-[10px]",
    variant === "light" ? "focus-visible:outline-white" : "focus-visible:outline-secondary",
    btnClass,
  );

  if (link && download) {
    return (
      <a href={link} download aria-label={ariaLabel ?? label} className={className}>
        {content}
      </a>
    );
  }

  if (link) {
    return (
      <Link href={link} aria-label={ariaLabel ?? (showLabel ? undefined : label)} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel ?? (showLabel ? undefined : label)}
      className={cn(className, "cursor-pointer")}
    >
      {content}
    </button>
  );
}

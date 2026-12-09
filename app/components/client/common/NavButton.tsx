import Image from "next/image";
import { cn } from "@/lib/utils";

interface NavButtonProps {
  direction: "prev" | "next";
  onClick?: () => void;
  disabled?: boolean;
  label?: string;
  btnClass?: string;
}

export default function NavButton({
  direction,
  onClick,
  disabled = false,
  label,
  btnClass = "",
}: NavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label ?? (direction === "prev" ? "Previous" : "Next")}
      className={cn(
        "group inline-flex cursor-pointer items-center justify-center rounded-full border border-border-color",
        "min-h-[34px] min-w-[64px] md:min-h-[38px] md:min-w-[74px] 3xl:min-h-[42px] 3xl:min-w-[85px]",
        "transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none",
        btnClass,
      )}
    >
      <Image
        src="/assets/icons/red-right-nav-arrow.svg"
        alt=""
        width={27}
        height={27}
        aria-hidden
        className={cn(
          "size-[20px] md:size-[23px] 3xl:size-[27px] brightness-0 transition-[filter] duration-300 ease-out group-enabled:group-hover:brightness-100",
          direction === "prev" && "rotate-180",
        )}
      />
    </button>
  );
}

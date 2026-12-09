import Image from "next/image";
import RoundButton from "./RoundButton";

/** 404 content in the home hero style; used by app/global-not-found.tsx and app/(user)/not-found.tsx */
export default function NotFoundContent() {
  return (
    <main className="relative h-svh min-h-[560px] w-full overflow-hidden">
      <Image
        src="/assets/images/home/hero/hero-poster.jpeg"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="pointer-events-none object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="container relative z-10 flex h-full flex-col justify-end pb-120 text-white">
        <p className="text-23 font-semibold uppercase leading-[1.30434783] tracking-[-0.025em] text-primary">
          Error 404
        </p>
        <h1 className="text-title mt-20 mb-[clamp(16px,0.68vw+13px,26px)]">Page Not Found</h1>
        <p className="text-description max-w-[53ch]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <RoundButton label="Back to Home" link="/" showLabel btnClass="mt-60" />
      </div>
    </main>
  );
}

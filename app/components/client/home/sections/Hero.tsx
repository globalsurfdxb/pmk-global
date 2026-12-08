import Image from "next/image";
import RoundButton from "../../common/RoundButton";
import type { HeroData } from "../types";

export default function Hero({ data }: { data: HeroData }) {
  return (
    <section className="relative h-svh min-h-[560px] w-full overflow-hidden">
      {data.poster && (
        <Image
          src={data.poster}
          alt=""
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
          className="pointer-events-none object-cover"
        />
      )}
      {data.video && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={data.video}
          poster={data.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
      )}

      <div className="absolute inset-0 bg-black/60" />

      <div className="container relative z-10 flex h-full flex-col justify-end pb-120 text-white">
        <h1 className="text-title mb-[clamp(16px,0.68vw+13px,26px)]">
          {data.title}
        </h1>
        <p className="text-description max-w-[53ch]">{data.description}</p>
        <RoundButton
          label={data.button.label}
          link={data.button.link}
          btnClass="mt-60"
        />
      </div>
    </section>
  );
}

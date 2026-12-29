"use client";

import { useEffect, useRef } from "react";
import SectionTitle from "../../common/SectionTitle";

export type LegacyData = {
  title: string;
  introduction: string;
  description: string;
  video: string;
};

export default function Legacy({ data }: { data: LegacyData }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const updatePlayback = () => {
      if (visible && !reducedMotion.matches) {
        void video.play().catch(() => {
          // The first frame remains visible if the browser blocks autoplay.
        });
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    reducedMotion.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <section className="relative isolate flex min-h-[clamp(480px,34.43vw,661px)] items-center bg-secondary text-white">
      <video
        ref={videoRef}
        src={data.video}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/65 lg:bg-linear-to-r lg:from-black/55 lg:to-black/75 lg:bg-transparent" />
      <div className="container grid gap-y-30 py-80 lg:grid-cols-[1fr_46%] xl:grid-cols-[1fr_43.96%]">
        <SectionTitle title={data.title} className="section-title" />
        <div>
          <p className="text-subtitle">{data.introduction}</p>
          <p className="mt-20 leading-[1.55556] tracking-[-0.025em] text-white/70">{data.description}</p>
        </div>
      </div>
    </section>
  );
}

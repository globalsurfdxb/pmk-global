"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <section aria-label={`${title} photos`} className="relative aspect-[3/2] md:aspect-[1920/900]">
      <Image
        src={images[active]}
        alt={`${title}, photo ${active + 1} of ${images.length}`}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_40.36%,rgba(0,0,0,0.8)_100%)]"
      />
      {images.length > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-[10px] pb-60">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className="group/thumb relative aspect-[5/3] w-[clamp(64px,5.7vw,110px)] cursor-pointer overflow-hidden rounded-10 border-[0.5px] border-white/30 transition-[scale,border-color] focus-visible:outline-white aria-pressed:scale-110 aria-pressed:border-2 aria-pressed:border-white motion-reduce:transition-none"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="144px"
                className="object-cover opacity-70 transition-opacity group-hover/thumb:opacity-100 group-aria-pressed/thumb:opacity-100 motion-reduce:transition-none"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

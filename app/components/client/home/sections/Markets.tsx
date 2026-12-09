import Image from "next/image";
import type { MarketsData } from "../types";

export default function Markets({ data }: { data: MarketsData }) {
  return (
    <section className="section-spacing bg-white">
      <div className="@container container">
        <h2
          className="section-title text-secondary"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        <div className="mt-60 grid gap-30 lg:min-h-[calc((100cqw-var(--space-30))/2*339/467)] lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto] lg:gap-y-0 min-[1900px]:min-h-[650px]">
          {data.items.map((item) => (
            <article
              key={item.title}
              className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[10px] p-40 3xl:p-50 text-white md:aspect-[467/339] lg:row-span-3 lg:grid lg:aspect-auto lg:grid-cols-1 lg:grid-rows-subgrid lg:justify-normal"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.2)_27.46%,rgba(0,0,0,0.9)_70.23%)]" />

              <h3 className="relative flex flex-col justify-end border-b border-white/50 pb-[clamp(16px,1.37vw,26px)] text-subtitle lg:row-start-2">
                {item.title}
              </h3>
              <ul className="relative mt-[clamp(20px,1.84vw,35px)] grid content-start gap-x-30 3xl:gap-x-50 text-16 3xl:text-18 leading-[1.94444444] sm:grid-cols-2 tracking-[-0.025em] lg:row-start-3">
                {item.list.map((point) => (
                  <li key={point} className="flex gap-[14px]">
                    {/* box one line tall (1lh), so the 7px dash centres on the first line at any line-height */}
                    <span aria-hidden className="flex h-[1lh] shrink-0 items-center">
                      <span className="h-[2px] w-[7px] bg-primary" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

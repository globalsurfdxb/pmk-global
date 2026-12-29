import Image from "next/image";
import RoundButton from "../../common/RoundButton";
import SectionTitle from "../../common/SectionTitle";
import type { FeaturedNewsData } from "../types";

export default function FeaturedNews({ data }: { data: FeaturedNewsData }) {
  return (
    <section className="section-top-spacing">
      <div className="container">
        <div className="border-b border-border-color pb-100">
          <SectionTitle title={data.heading} className="section-title mb-50 text-secondary" />
          <article className="grid items-center gap-y-30 rounded-10 bg-cream-background p-[15px] lg:grid-cols-[48.04%_1fr] lg:gap-x-[4.19%]">
            <Image
              src={data.image}
              alt={data.imageAlt}
              width={860}
              height={579}
              sizes="(min-width: 1900px) 860px, (min-width: 1024px) 46vw, 95vw"
              className="aspect-[860/579] w-full rounded-10 object-cover"
            />
            <div className="flex flex-col items-start pb-20 lg:py-20 lg:pr-[7.37%]">
              <p className="mb-30 rounded-full bg-text-color/7 px-20 py-1 leading-[1.55556] tracking-[-0.025em] xl:mb-70 3xl:mb-[72px]">
                {data.category} <span className="mx-[9px]">-</span> <time dateTime={data.date}>{data.date.split("-").reverse().join("/")}</time>
              </p>
              <h3 className="section-title mb-30 text-secondary">{data.title}</h3>
              <p className="mb-40 line-clamp-3 max-w-[785px] leading-[1.55556] tracking-[-0.025em] xl:line-clamp-2">
                {data.excerpt}
              </p>
              <RoundButton label="View News" size="sm" variant="dark" showLabel link={`/news-updates/${data.slug}`} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

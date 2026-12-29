import Image from "next/image";
import RoundButton from "../common/RoundButton";
import ShareNews from "./sections/ShareNews";
import type { NewsStory } from "./types";

export default function NewsDetails({ data }: { data: NewsStory }) {
  return (
    <main className="container pt-[clamp(120px,11vw,216px)] pb-120">
      <article className="mx-auto max-w-[1282px]">
        <div className="mb-80 flex items-center justify-between gap-3">
          <p className="rounded-full bg-text-color/7 px-20 py-2 tracking-[-0.025em]">
            {data.category} <span className="mx-1">-</span> <time dateTime={data.date}>{data.date.split("-").reverse().join("/")}</time>
          </p>
          <ShareNews title={data.title} />
        </div>
        <h1 className="section-title mb-30 whitespace-pre-line text-balance text-secondary">{data.title}</h1>
        <Image
          src={data.image}
          alt={data.imageAlt}
          width={1282}
          height={579}
          sizes="(min-width: 1400px) 1282px, 95vw"
          className="mb-80 aspect-[3/2] w-full rounded-10 object-cover md:aspect-[1282/579]"
        />
        <div className="space-y-50 leading-[1.55556] tracking-[-0.025em]">
          {data.article.map(({ heading, text, bullets }) => (
            <section key={heading}>
              <h2 className="text-subtitle mb-20 text-black">{heading}</h2>
              <p className="whitespace-pre-line">{text}</p>
              {bullets && (
                <ul className="mt-20 list-disc pl-6">
                  {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
        <RoundButton label="View All News" link="/news-updates" showLabel size="sm" variant="dark" btnClass="mt-100" />
      </article>
    </main>
  );
}

import Image from "next/image";
import RoundButton from "../../common/RoundButton";
import type { NewsItemData } from "../types";

type Props = {
  item: NewsItemData;
};

export function NewsMeta({ item }: { item: NewsItemData }) {
  return (
    <p className="flex flex-wrap gap-x-3 text-18 leading-[1.55556] tracking-[-0.025em] text-text-color">
      {item.category}
      <span aria-hidden>-</span>
      <time dateTime={item.date}>{item.date.split("-").reverse().join("/")}</time>
    </p>
  );
}

export default function NewsCard({ item }: Props) {
  return (
    <article className="group/card relative flex h-full flex-col rounded-10 bg-cream-background p-[15px] pb-30">
      <div className="relative mb-30 aspect-[405/231] overflow-hidden">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1900px) 405px, (min-width: 1280px) 23vw, (min-width: 640px) 46vw, 94vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 group-focus-within/card:scale-105 motion-reduce:transition-none"
        />
      </div>
      <NewsMeta item={item} />
      <h3 className="text-subtitle mt-20 mb-40 min-h-[3lh] max-w-[389px] text-black">{item.title}</h3>
      <RoundButton
        label={item.title}
        link={`/news-updates/${item.slug}`}
        variant="dark"
        size="sm"
        btnClass="mt-auto cursor-pointer after:absolute after:inset-0 after:rounded-10"
      />
    </article>
  );
}

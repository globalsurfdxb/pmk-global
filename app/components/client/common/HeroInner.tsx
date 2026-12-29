import Image from "next/image";
import SectionTitle from "./SectionTitle";

export type HeroInnerData = {
  title: string;
  image: string;
  imageAlt?: string;
};

export default function HeroInner({ data }: { data: HeroInnerData }) {
  return (
    <section className="relative h-[40svh] xl:h-[537px] pb-80">
      <Image src={data.image} alt={data.imageAlt ?? ""} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 z-2 bg-black/60" />
      <div className="container h-full">
        <div className="relative z-10 flex h-full flex-col justify-end mb-10">
          <SectionTitle title={data.title} className="section-title text-white text-70 leading-[1.142857142857143]" as="h1" />
        </div>
      </div>
    </section>
  );
}

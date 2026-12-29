import Image from "next/image";
import SectionTitle from "../../common/SectionTitle";

export type VisionMissionData = {
  title: string;
  image: string;
  items: { title: string; icon: string; description: string }[];
};

export default function VisionMission({ data }: { data: VisionMissionData }) {
  return (
    <section className="relative isolate bg-white">
      <div className="relative aspect-[2/1] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        <Image src={data.image} alt="" fill sizes="100vw" className="object-cover object-left" />
        <div className="absolute right-0 top-0 w-full h-full bg-linear-to-b from-transparent from-70% to-white lg:bg-linear-to-r lg:from-0% lg:via-white/50 lg:via-25% lg:to-50%" />
      </div>
      <div className="container section-bottom-spacing pt-30 lg:pt-120">
        <div className="lg:ml-auto lg:w-[47%] xl:mr-[2.31%] xl:w-[42.36%]">
          <SectionTitle title={data.title} className="section-title mb-40 text-secondary" />
          {data.items.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-[auto_1fr] items-center gap-x-20 gap-y-20 py-50 shadow-[0_-1px_var(--border-color)] last:pb-0 sm:grid-cols-[14.4%_max(20.1%,112px)_1fr] sm:items-start sm:gap-x-0"
            >
              <Image src={item.icon} alt="" width={60} height={60} className="size-[clamp(40px,3.125vw,60px)]" />
              <h3 className="text-subtitle text-black">{item.title}</h3>
              <p className="text-18 leading-[1.55556] tracking-[-0.025em] text-text-color max-sm:col-span-2 whitespace-pre-line">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

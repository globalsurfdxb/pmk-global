import Image from "next/image";
import SectionTitle from "../../common/SectionTitle";

export type FeaturesData = {
  title: string;
  items: { title: string; description: string; icon: string }[];
};

export default function FeaturesSection({ data }: { data: FeaturesData }) {
  return (
    <section className="section-spacing bg-cream-background">
      <div className="container">
        <SectionTitle title={data.title} className="section-title mb-50 text-secondary" />
        <ul className="grid md:grid-cols-2 xl:grid-cols-4">
          {data.items.map((item) => (
            <li
              key={item.title}
              className="relative isolate rounded-10 px-30 py-40 inset-ring inset-ring-border-color 3xl:py-[42px] 3xl:pr-[28px] before:absolute before:inset-px before:-z-10 before:rounded-[9px] before:bg-linear-to-tr before:from-primary/10 before:to-transparent before:opacity-0 before:transition-opacity before:duration-500 before:ease-out hover:before:opacity-100 motion-reduce:before:transition-none"
            >
              <Image src={item.icon} alt="" width={40} height={40} className="mb-50 size-[40px] object-none" />
              <h3 className="text-subtitle mb-[15px] text-black">{item.title}</h3>
              <p className="leading-[1.55556] tracking-[-0.025em] text-text-color">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

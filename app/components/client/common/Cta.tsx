import RoundButton from "./RoundButton";

export type CtaData = {
  title: string;
  description: string;
  button: { label: string; link: string };
};

export default function Cta({ data }: { data: CtaData }) {
  return (
    <section className="bg-black py-100 3xl:pt-[113px] 3xl:pb-[112px]  text-white">
      <div className="container grid items-center gap-50 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="section-title">{data.title}</h2>
          <p className="text-description max-w-[520px] text-white/70 mt-30">{data.description}</p>
        </div>
        <RoundButton
          label={data.button.label}
          link={data.button.link}
          showLabel
          ringClass="border-border-color"
          btnClass="lg:col-span-4 lg:col-start-9"
        />
      </div>
    </section>
  );
}

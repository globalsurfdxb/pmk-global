import type { CSSProperties } from "react";
import SectionTitle from "./SectionTitle";

type Props = {
  title: string;
  description: string;
  titleMaxWidth?: CSSProperties["maxWidth"];
};

export default function PageIntro({ title, description, titleMaxWidth }: Props) {
  return (
    <section className="pt-120 pb-80">
      <div className="container grid gap-30 md:grid-cols-[1fr_1.2fr] 3xl:grid-cols-[1049px_auto]">
        <SectionTitle title={title} className="section-title" maxWidth={titleMaxWidth} />
        <p className="cmn-tracking">{description}</p>
      </div>
    </section>
  );
}

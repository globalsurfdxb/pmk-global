import Image from "next/image";
import SectionTitle from "../../common/SectionTitle";
import { directorMessage } from "../data";

export default function DirectorMessage() {
  const { title, portrait, message, role, company } = directorMessage;

  return (
    <section className="container pb-120">
      <div className="relative isolate grid rounded-10 bg-[linear-gradient(190deg,#000_20%,#310103_100%)] text-white lg:grid-cols-[42.35%_50%] xl:grid-cols-[42.35%_42%]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-10">
          <Image
            src="/assets/images/leadership/quote-small-left.svg"
            alt=""
            width={153}
            height={305}
            className="absolute bottom-[15%] left-[2.5%] h-auto w-[14%] lg:top-[19%] lg:w-[8.4%]"
          />
          <Image
            src="/assets/images/leadership/quote-right-big.svg"
            alt=""
            width={301}
            height={601}
            className="absolute -top-[4.5%] -right-[3.7%] h-auto w-[24%] xl:w-[16.55%]"
          />
        </div>

        <div className="px-30 py-40 lg:col-start-2 lg:row-start-1 lg:self-center lg:px-0 lg:py-[12%]">
          <SectionTitle title={title} className="section-title text-white" />
          <blockquote className="cmn-tracking mt-30 text-white/70">{message}</blockquote>
          <div className="mt-40 border-t border-white/10 pt-30 xl:mt-100">
            <p className="text-subtitle">{role}</p>
            <p className="cmn-tracking mt-[10px] text-white/70">{company}</p>
          </div>
        </div>

        <Image
          src={portrait}
          alt={`${company} ${role}`}
          width={787}
          height={742}
          sizes="(min-width: 1900px) 787px, (min-width: 1024px) 43vw, 85vw"
          className="mx-auto h-auto w-[85%] max-w-[460px] self-end lg:col-start-1 lg:row-start-1 lg:-mt-[3%] lg:w-[102%] lg:max-w-none"
        />
      </div>
    </section>
  );
}

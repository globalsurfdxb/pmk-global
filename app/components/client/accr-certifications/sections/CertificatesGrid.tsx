import Image from "next/image";
import RoundButton from "../../common/RoundButton";
import { certificatesData } from "../data";

export default function CertificatesGrid() {
  return (
    <section aria-label="Certificates" className="container pb-120">
      <ul className="grid gap-30 border-t border-border-color pt-80 md:grid-cols-2 xl:grid-cols-3">
        {certificatesData.map(({ title, img, pdf }) => (
          <li
            key={img}
            className="group/card flex flex-col items-center gap-30 rounded-10 bg-cream-background p-30 pb-[45px] transition-[translate,box-shadow] duration-500 ease-out hover:shadow-xl focus-within:shadow-xl motion-safe:hover:-translate-y-1.5 motion-safe:focus-within:-translate-y-1.5 motion-reduce:transition-none"
          >
            <div className="flex aspect-[527/588] w-full justify-center overflow-hidden rounded-10 bg-white">
              <Image
                src={img}
                width={403}
                height={588}
                alt={title}
                className="h-full w-auto object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover/card:scale-[1.025] motion-safe:group-focus-within/card:scale-[1.025]"
              />
            </div>
            <RoundButton
              label="Download"
              ariaLabel={`Download ${title} certificate (${pdf ? "PDF" : "JPG"})`}
              link={pdf || img}
              download
              showLabel
              variant="dark"
              size="sm"
              icon="/assets/icons/download-icon.svg"
              iconClass="group-hover/btn:rotate-0"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

import type { ReactNode } from "react";
import Cta from "@/app/components/client/common/Cta";
import { ctaData } from "@/app/components/client/home/data";

export default function NewsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Cta data={ctaData} />
    </>
  );
}

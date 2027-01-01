"use client";

import { usePathname } from "next/navigation";
import Cta, { type CtaData } from "../common/Cta";

// Exact paths only. Excluding a listing keeps its detail pages unchanged.
const excludedPaths = new Set<string>([]);

const ctaData: CtaData = {
  title: "Tell Us What You're Building",
  description: "Share your vision with us, and let’s explore the right way to bring it to life.",
  button: { label: "Connect With Us", link: "#" },
};

export default function SiteCta() {
  const pathname = usePathname();
  if (excludedPaths.has(pathname)) return null;

  const data = pathname === "/"
    ? { ...ctaData, button: { ...ctaData.button, icon: "/assets/icons/red-arrow.svg" } }
    : ctaData;

  return <Cta key={pathname} data={data} />;
}

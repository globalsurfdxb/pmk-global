"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Smooth scrolling for the whole page; falls back to native scroll when the device asks for reduced motion
const LenisProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReactLenis root options={{ lerp: 0.1, autoRaf: true, respectReducedMotion: true }}>
      {children}
    </ReactLenis>
  );
};

export default LenisProvider;

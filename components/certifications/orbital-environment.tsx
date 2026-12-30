"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const OrbitalScene = dynamic(() => import("./orbital-scene"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_48%,rgba(31,111,163,0.2),transparent_48%)]" />,
});

export default function OrbitalEnvironment() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative isolate h-[min(76vw,620px)] min-h-[340px] w-full overflow-hidden rounded-[2rem] bg-[#050b18] sm:min-h-[440px] lg:h-[min(46vw,680px)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_52%_48%,rgba(27,95,145,0.22),transparent_45%),linear-gradient(135deg,#071426_0%,#050b18_58%,#030711_100%)]" />
      <OrbitalScene reducedMotion={Boolean(prefersReducedMotion)} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(3,8,18,0.18),transparent_45%,rgba(3,8,18,0.12)),linear-gradient(0deg,rgba(3,8,18,0.35),transparent_28%,transparent_75%,rgba(3,8,18,0.12))]" />
    </div>
  );
}

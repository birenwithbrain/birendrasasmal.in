"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function ProjectsOcean() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const surfaceOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.34, 0.48],
    [1, 0.92, 0.18, 0],
  );
  const deepOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.34, 0.62, 1],
    [0.08, 0.32, 0.94, 1, 0.82],
  );
  const seabedOpacity = useTransform(
    scrollYProgress,
    [0, 0.52, 0.72, 0.9, 1],
    [0, 0, 0.35, 0.88, 1],
  );
  const seabedY = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    reduceMotion ? [0, 0, 0] : [90, 35, 0],
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020914]"
      >
        <motion.div
          className="absolute inset-0 bg-[url('/images/surface-horizon.webp')] bg-cover bg-center md:bg-center"
          style={{ opacity: surfaceOpacity }}
        />
        <motion.div
          className="absolute inset-0 bg-[url('/images/deep-underwater.webp')] bg-cover bg-center md:bg-center"
          style={{ opacity: deepOpacity }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,12,26,0.38)_0%,rgba(2,14,30,0.2)_28%,rgba(2,12,27,0.68)_68%,#020914_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(48,174,214,0.12),transparent_58%)]" />
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[min(48vw,560px)] min-h-[260px] overflow-hidden"
        style={{ opacity: seabedOpacity, y: seabedY }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#020914]/20 via-[#020914]/10 to-transparent" />
        <img
          src="/images/seabed-cutout.png"
          alt=""
          className="absolute inset-x-0 bottom-0 h-full w-full object-cover object-bottom object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#01050d] to-transparent" />
      </motion.div>
    </>
  );
}

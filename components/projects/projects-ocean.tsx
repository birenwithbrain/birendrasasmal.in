"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

export default function ProjectsOcean() {
  const { scrollYProgress } = useScroll();
  const [showBubbles, setShowBubbles] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const updateBubbleVisibility = () => setShowBubbles(window.scrollY > 180);
    updateBubbleVisibility();
    window.addEventListener("scroll", updateBubbleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateBubbleVisibility);
  }, []);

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
    [90, 35, 0],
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

      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-[2] overflow-hidden transition-opacity duration-700 ${showBubbles ? "opacity-100" : "opacity-0"}`}>
        {(isMobile
          ? [3, 11, 22, 38, 67, 84, 95, 25]
          : [3, 7, 11, 16, 22, 29, 38, 49, 58, 67, 76, 84, 90, 95, 98, 5, 13, 20, 81, 88, 96, 25, 73, 34]
        ).map((left, index) => {
          const size = [9, 13, 7, 16, 10, 6, 14, 8, 12, 7, 18, 9, 11, 15, 8, 12, 6, 15, 10, 7, 13, 9, 16, 11][index];
          return (
            <motion.span
              key={left}
              className={`absolute bottom-[-28px] rounded-full border border-cyan-50/75 bg-[radial-gradient(circle_at_32%_27%,rgba(255,255,255,0.9)_0%,rgba(165,243,252,0.48)_12%,rgba(34,211,238,0.13)_42%,rgba(8,145,178,0.04)_72%)] ${isMobile ? "shadow-[0_0_5px_rgba(103,232,249,0.14),inset_-1px_-2px_3px_rgba(34,211,238,0.12)]" : "shadow-[0_0_12px_rgba(103,232,249,0.22),inset_-2px_-3px_5px_rgba(34,211,238,0.16)]"}`}
              style={{
                left: `${left}%`,
                width: size,
                height: size,
              }}
              animate={{
                y: ["0vh", "-115vh"],
                x: [0, index % 2 ? 22 : -18, index % 2 ? -8 : 12, 0],
                opacity: [0, 0.82, 0.68, 0],
                scale: [0.82, 1.08, 0.94],
              }}
              transition={{
                duration: (isMobile ? 19 : 15) + (index % 5) * (isMobile ? 2.8 : 2.4),
                delay: index * 1.15,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}
      </div>
    </>
  );
}

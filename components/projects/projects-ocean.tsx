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

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        {!reduceMotion && (
          <>
            <motion.svg
              viewBox="0 0 180 90"
              className="absolute left-[-190px] top-[38%] w-28 opacity-70 sm:w-36"
              animate={{ x: ["0vw", "120vw"], y: [0, -14, 4, 0] }}
              transition={{ x: { duration: 34, repeat: Infinity, ease: "linear" }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
            >
              <path d="M35 45C57 13 111 12 139 45C111 78 57 77 35 45Z" fill="#38BDF8" fillOpacity=".75" stroke="#B9F5FF" strokeWidth="2"/>
              <path d="M39 45L9 20C15 42 15 50 9 70L39 45Z" fill="#0E7490" stroke="#67E8F9" strokeWidth="1.5"/>
              <circle cx="119" cy="38" r="3.5" fill="#061321"/><circle cx="120" cy="37" r="1" fill="#fff"/>
            </motion.svg>
            <motion.svg
              viewBox="0 0 180 90"
              className="absolute right-[-170px] top-[58%] w-20 opacity-55 sm:w-28"
              animate={{ x: ["0vw", "-120vw"], y: [0, 10, -5, 0], scaleX: [-1, -1] }}
              transition={{ x: { duration: 42, repeat: Infinity, ease: "linear" }, y: { duration: 8, repeat: Infinity, ease: "easeInOut" } }}
            >
              <path d="M35 45C57 13 111 12 139 45C111 78 57 77 35 45Z" fill="#67E8F9" fillOpacity=".65" stroke="#CFFAFE" strokeWidth="2"/>
              <path d="M39 45L9 20C15 42 15 50 9 70L39 45Z" fill="#0891B2" stroke="#A5F3FC" strokeWidth="1.5"/>
              <circle cx="119" cy="38" r="3.5" fill="#061321"/><circle cx="120" cy="37" r="1" fill="#fff"/>
            </motion.svg>
            {[12, 23, 38, 67, 82, 91].map((left, index) => (
              <motion.span
                key={left}
                className="absolute bottom-[-12px] h-1 w-1 rounded-full border border-cyan-100/60 bg-cyan-200/20"
                style={{ left: `${left}%` }}
                animate={{ y: [0, -window.innerHeight * 0.75], x: [0, index % 2 ? 18 : -14, 0], opacity: [0, 0.65, 0] }}
                transition={{ duration: 12 + index * 2, delay: index * 1.4, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </>
        )}
      </div>
    </>
  );
}

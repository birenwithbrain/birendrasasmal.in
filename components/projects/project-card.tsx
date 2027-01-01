"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type ProjectCardProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function ProjectCard({ href, children, className = "" }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 22 });

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const bounds = cardRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    setSpotlight({ x, y, visible: true });
    rawX.set(-((y / bounds.height) - 0.5) * 2.2);
    rawY.set(((x / bounds.width) - 0.5) * 2.6);
  }

  function resetPointer() {
    setSpotlight((current) => ({ ...current, visible: false }));
    rawX.set(0);
    rawY.set(0);
  }

  const spotlightStyle = {
    background: spotlight.visible
      ? `radial-gradient(460px circle at ${spotlight.x}px ${spotlight.y}px, rgba(91, 214, 255, 0.11), transparent 68%)`
      : "radial-gradient(460px circle at 50% 50%, rgba(91, 214, 255, 0.025), transparent 68%)",
  } satisfies CSSProperties;

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="group relative isolate"
    >
      <Link
        href={href}
        className={`relative grid overflow-hidden backdrop-blur-md ${className}`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={spotlightStyle} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-px z-0 rounded-[inherit] border border-white/[0.035] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {children}
      </Link>
    </motion.div>
  );
}

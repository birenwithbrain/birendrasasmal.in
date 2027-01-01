"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const FIELD = 72;
const STRENGTH = 0.42;
const FOLLOW = { stiffness: 180, damping: 16, mass: 0.22 };
const WOBBLE = { stiffness: 320, damping: 12, mass: 0.5 };
const LABEL_DEPTH = 0.5;
const STRETCH_PER_PX = 1 / 120;
const MAX_STRETCH = 0.12;

type MagneticLinkProps = {
  href: string;
  children: React.ReactNode;
  className: string;
  external?: boolean;
};

export function MagneticLink({
  href,
  children,
  className,
  external = false,
}: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const x = useSpring(pullX, FOLLOW);
  const y = useSpring(pullY, FOLLOW);
  const stretchTarget = useTransform(() =>
    Math.min(Math.hypot(x.get(), y.get()) * STRETCH_PER_PX, MAX_STRETCH),
  );
  const stretch = useSpring(stretchTarget, WOBBLE);
  const heading = useRef(0);

  const angle = useTransform(() => {
    const dx = x.get();
    const dy = y.get();
    if (Math.hypot(dx, dy) > 1) heading.current = Math.atan2(dy, dx);
    return heading.current;
  });

  const transform = useTransform(() => {
    const s = stretch.get();
    const a = angle.get();
    return `translate(${x.get()}px, ${y.get()}px) rotate(${a}rad) scale(${1 + s}, ${1 - s / 2}) rotate(${-a}rad)`;
  });

  const labelTransform = useTransform(() => {
    const s = stretch.get();
    const a = angle.get();
    return `translate(${x.get() * LABEL_DEPTH}px, ${y.get() * LABEL_DEPTH}px) rotate(${a}rad) scale(${1 / (1 + s)}, ${1 / (1 - s / 2)}) rotate(${-a}rad)`;
  });

  const release = () => {
    pullX.set(0);
    pullY.set(0);
  };

  return (
    <div
      className="relative"
      style={{ padding: FIELD, margin: -FIELD }}
      onPointerMove={(event) => {
        if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const bounds = linkRef.current?.getBoundingClientRect();
        if (!bounds) return;
        const dx = event.clientX - (bounds.left + bounds.width / 2);
        const dy = event.clientY - (bounds.top + bounds.height / 2);
        const reach = Math.max(bounds.width, bounds.height) / 2 + FIELD;
        const distance = Math.hypot(dx, dy);
        const t = Math.min(distance / reach, 1);
        const strength = STRENGTH * (1 - t) ** 2;
        pullX.set(dx * strength);
        pullY.set(dy * strength);
      }}
      onPointerLeave={release}
    >
      <motion.div style={{ x, y, scaleX: useTransform(stretch, (value) => 1 + value), scaleY: useTransform(stretch, (value) => 1 - value / 2) }}>
        <a
          ref={linkRef}
          href={href}
          className={className}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          <motion.span className="inline-flex items-center" style={{ x: useTransform(x, (value) => value * LABEL_DEPTH), y: useTransform(y, (value) => value * LABEL_DEPTH), transform: labelTransform }}>
            {children}
          </motion.span>
        </a>
      </motion.div>
    </div>
  );
}

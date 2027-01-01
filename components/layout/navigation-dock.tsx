"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, animate, useMotionValue, useSpring, useTransform, type AnimationPlaybackControls } from "framer-motion";
import { Award, Contact, FileText, FolderKanban, House, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type NavigationItem = { label: string; href: string; icon: LucideIcon };

const items: NavigationItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Certifications", href: "/certifications", icon: Award },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Contact", href: "/contact", icon: Contact },
];

const REST = 40;
const PEAK = 64;
const REACH = 140;
const SIZE_SPRING = { mass: 0.1, stiffness: 170, damping: 12 };
const HOP = { y: [0, -18, 0, -7, 0], transition: { duration: 0.62, times: [0, 0.3, 0.55, 0.78, 1], ease: ["easeOut", "easeIn", "easeOut", "easeIn"] as const } };
const SQUASH = { scaleY: [1, 1.04, 0.9, 1.02, 0.96, 1], scaleX: [1, 0.97, 1.08, 0.99, 1.03, 1], transition: { duration: 0.62, times: [0, 0.3, 0.55, 0.7, 0.8, 1] } };

function DockItem({ item, pathname, pointerX }: {
  item: NavigationItem;
  pathname: string;
  pointerX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const launchAnimations = useRef<AnimationPlaybackControls[]>([]);
  const [tipVisible, setTipVisible] = useState(false);
  const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
  const distance = useTransform(pointerX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.left - bounds.width / 2 : Infinity;
  });
  const targetSize = useTransform(distance, [-REACH, 0, REACH], [REST, PEAK, REST]);
  const size = useSpring(targetSize, SIZE_SPRING);
  const iconSize = useTransform(size, (value) => value * 0.43);
  const Icon = item.icon;

  useEffect(() => () => launchAnimations.current.forEach((animation) => animation.stop()), []);

  const launch = () => {
    if (!ref.current) return;
    launchAnimations.current.forEach((animation) => animation.stop());
    launchAnimations.current = [
      animate(ref.current, { y: HOP.y }, HOP.transition),
      animate(ref.current, { scaleX: SQUASH.scaleX, scaleY: SQUASH.scaleY }, SQUASH.transition),
    ];
  };

  return (
    <span className="relative flex shrink-0">
      <motion.div style={{ width: size, height: size }} className="relative flex shrink-0 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-[1.15rem]"
          style={{ background: active ? "linear-gradient(145deg, rgba(255,255,255,.17), rgba(103,232,249,.10))" : "transparent" }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 0.22 }}
        />
        <Link
          ref={ref}
          href={item.href}
          aria-label={item.label}
          aria-current={active ? "page" : undefined}
          onClick={launch}
          onPointerEnter={(event) => { if (event.pointerType !== "touch") setTipVisible(true); }}
          onPointerLeave={() => setTipVisible(false)}
          onFocus={() => setTipVisible(true)}
          onBlur={() => setTipVisible(false)}
          className={`relative z-10 grid size-full place-items-center rounded-[1.15rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 ${active ? "text-white" : "text-slate-200 hover:text-white"}`}
        >
          <motion.span style={{ width: iconSize, height: iconSize }} className="grid place-items-center">
            <Icon className="size-full" strokeWidth={active ? 2.2 : 1.8} />
          </motion.span>
          {active && <motion.span layoutId="dock-active" className="absolute inset-0 -z-10 rounded-[1.15rem] border border-cyan-100/35 shadow-[0_0_24px_-8px_rgba(103,232,249,.65)]" transition={{ type: "spring", stiffness: 380, damping: 28 }} />}
        </Link>
      </motion.div>
      <span aria-hidden className={`pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-slate-950/90 px-2 py-1 text-[11px] font-medium text-white shadow-xl backdrop-blur-xl transition-[opacity,translate] duration-150 ${tipVisible ? "opacity-100" : "translate-y-1 opacity-0"}`}>
        {item.label}
      </span>
      {active && <span aria-hidden className="pointer-events-none absolute top-full left-1/2 mt-1 -ml-0.5 size-1 rounded-full bg-cyan-200 shadow-[0_0_9px_rgba(103,232,249,1)]" />}
    </span>
  );
}

export function NavigationDock() {
  const pathname = usePathname();
  const pointerX = useMotionValue(Infinity);
  const tooltipTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(tooltipTimer.current), []);

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-50 flex justify-center px-2 sm:bottom-6 sm:px-3">
      <nav
        aria-label="Main navigation"
        onPointerMove={(event) => {
          if (event.pointerType !== "touch") pointerX.set(event.clientX);
        }}
        onPointerLeave={() => pointerX.set(Infinity)}
        className="pointer-events-auto relative flex h-[4.8rem] items-center gap-1 rounded-full border border-white/[0.22] bg-slate-500/55 px-3 shadow-[0_18px_55px_-24px_rgba(0,0,0,.85),inset_0_1px_0_rgba(255,255,255,.28),0_8px_30px_-16px_rgba(103,232,249,.38)] backdrop-blur-2xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-b before:from-white/[.18] before:via-white/[.06] before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-px after:rounded-[inherit] after:border after:border-white/[.07] after:content-['']"
      >
        <Link href="/" aria-label="Birendra Sasmal, home" className="relative z-20 grid size-11 shrink-0 place-items-center rounded-full text-base font-bold tracking-[-0.09em] text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
          BS<span className="text-sky-300">.</span>
        </Link>
        <span aria-hidden className="relative z-10 mx-1 h-8 w-px shrink-0 bg-white/25" />
        <div className="relative z-10 flex min-w-0 items-center gap-1">
          {items.map((item) => <DockItem key={item.href} item={item} pathname={pathname} pointerX={pointerX} />)}
        </div>
      </nav>
    </header>
  );
}

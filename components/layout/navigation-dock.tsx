"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Award, Contact, FileText, FolderKanban, House, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCallback, useRef } from "react";

type NavigationItem = { label: string; href: string; icon: LucideIcon };

const items: NavigationItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Certifications", href: "/certifications", icon: Award },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Contact", href: "/contact", icon: Contact },
];

const springConfig = { mass: 0.12, stiffness: 180, damping: 13 };

function DockItem({ item, pathname, pointerX }: {
  item: NavigationItem;
  pathname: string;
  pointerX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
  const distance = useTransform(pointerX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || !Number.isFinite(x)) return 999;
    return x - (bounds.left + bounds.width / 2);
  });
  const scale = useTransform(distance, [-110, -55, 0, 55, 110], [1, 1.16, 1.42, 1.16, 1]);
  const y = useTransform(distance, [-110, -55, 0, 55, 110], [0, -4, -11, -4, 0]);
  const springScale = useSpring(scale, springConfig);
  const springY = useSpring(y, springConfig);
  const Icon = item.icon;

  return (
    <motion.div style={{ scale: springScale, y: springY }} className="relative flex">
      <Link ref={ref} href={item.href} aria-label={item.label} aria-current={active ? "page" : undefined}
        className={`group relative grid size-11 place-items-center rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:size-12 ${active ? "text-white" : "text-slate-300 hover:text-white"}`}>
        {active && <motion.span layoutId="dock-active" className="absolute inset-0 rounded-2xl border border-cyan-200/35 bg-cyan-300/15 shadow-[0_0_24px_-8px_rgba(34,211,238,0.65)]" transition={{ type: "spring", stiffness: 360, damping: 28 }} />}
        <Icon className="relative z-10 size-5" strokeWidth={active ? 2.2 : 1.8} />
        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-slate-950/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-xl backdrop-blur-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100 group-focus-visible:opacity-100">{item.label}</span>
        {active && <span className="absolute -bottom-1 size-1 rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />}
      </Link>
    </motion.div>
  );
}

export function NavigationDock() {
  const pathname = usePathname();
  const pointerX = useMotionValue(Number.POSITIVE_INFINITY);
  const springPointerX = useSpring(pointerX, { stiffness: 380, damping: 32 });
  const resetPointer = useCallback(() => pointerX.set(Number.POSITIVE_INFINITY), [pointerX]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-2 sm:top-6 sm:px-3">
      <nav aria-label="Main navigation" onMouseMove={(event) => pointerX.set(event.clientX)} onMouseLeave={resetPointer}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) resetPointer(); }}
        className="pointer-events-auto relative flex items-center gap-1 rounded-[1.65rem] border border-white/[0.16] bg-slate-950/55 p-1.5 shadow-[0_18px_55px_-24px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-b before:from-white/[0.13] before:via-white/[0.035] before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-px after:rounded-[inherit] after:border after:border-white/[0.045] after:content-['']">
        <Link href="/" aria-label="Birendra Sasmal, home" className="relative z-10 mx-0.5 grid size-10 shrink-0 place-items-center rounded-2xl text-base font-bold tracking-[-0.09em] text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:size-11">
          BS<span className="text-sky-400">.</span>
        </Link>
        <span aria-hidden="true" className="h-7 w-px bg-white/15" />
        <div className="relative z-10 flex items-center gap-0 sm:gap-0.5">
          {items.map((item) => <DockItem key={item.href} item={item} pathname={pathname} pointerX={springPointerX} />)}
        </div>
      </nav>
    </header>
  );
}

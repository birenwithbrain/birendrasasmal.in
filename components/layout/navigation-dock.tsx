"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Award, Contact, FileText, FolderKanban, House, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRef } from "react";

type NavigationItem = { label: string; href: string; icon: LucideIcon };

const items: NavigationItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Certifications", href: "/certifications", icon: Award },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Contact", href: "/contact", icon: Contact },
];

const springConfig = { mass: 0.12, stiffness: 240, damping: 14 };

function DockItem({ item, pathname, pointerX }: {
  item: NavigationItem;
  pathname: string;
  pointerX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
  const scale = useSpring(useTransform(pointerX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || !Number.isFinite(x)) return 1;
    const distance = Math.abs(x - (bounds.left + bounds.width / 2));
    return 1 + 0.48 * Math.max(0, 1 - distance / 120);
  }), springConfig);
  const lift = useSpring(useTransform(pointerX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || !Number.isFinite(x)) return 0;
    const distance = Math.abs(x - (bounds.left + bounds.width / 2));
    return -12 * Math.max(0, 1 - distance / 115);
  }), springConfig);
  const Icon = item.icon;

  return (
    <motion.div style={{ scale, y: lift }} whileHover={{ scale: 1.16, y: -8 }} whileTap={{ scale: 0.88, y: 2 }} transition={{ type: "spring", stiffness: 420, damping: 16 }} className="relative flex">
      <Link ref={ref} href={item.href} aria-label={item.label} aria-current={active ? "page" : undefined}
        className={`group relative grid size-10 place-items-center rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:size-12 ${active ? "text-white" : "text-slate-300 hover:text-white"}`}>
        {active && <motion.span layoutId="dock-active" className="absolute inset-0 rounded-2xl border border-cyan-200/45 bg-cyan-300/20 shadow-[0_0_26px_-6px_rgba(34,211,238,0.72)]" transition={{ type: "spring", stiffness: 420, damping: 26 }} />}
        <motion.span className="relative z-10 grid place-items-center" whileTap={{ rotate: [0, -12, 10, 0] }} transition={{ duration: 0.35 }}>
          <Icon className="size-[1.15rem] sm:size-[1.3rem]" strokeWidth={active ? 2.3 : 1.8} />
        </motion.span>
        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-slate-950/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-xl backdrop-blur-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100 group-focus-visible:opacity-100">{item.label}</span>
        {active && <motion.span layoutId="dock-indicator" className="absolute -bottom-1 size-1 rounded-full bg-cyan-200 shadow-[0_0_9px_rgba(103,232,249,1)]" />}
      </Link>
    </motion.div>
  );
}

export function NavigationDock() {
  const pathname = usePathname();
  const pointerX = useMotionValue(-1000);

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-50 flex justify-center px-2 sm:bottom-6 sm:px-3">
      <nav aria-label="Main navigation" onMouseMove={(event) => pointerX.set(event.clientX)} onMouseLeave={() => pointerX.set(-1000)}
        className="pointer-events-auto relative flex items-center gap-0.5 rounded-[1.65rem] border border-white/[0.18] bg-slate-950/55 p-1.5 shadow-[0_18px_55px_-24px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.22),0_0_32px_-18px_rgba(103,232,249,0.45)] backdrop-blur-2xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-b before:from-white/[0.17] before:via-white/[0.045] before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-px after:rounded-[inherit] after:border after:border-white/[0.06] after:content-['']">
        <Link href="/" aria-label="Birendra Sasmal, home" className="relative z-10 hidden size-11 shrink-0 place-items-center rounded-2xl text-base font-bold tracking-[-0.09em] text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:grid">
          BS<span className="text-sky-400">.</span>
        </Link>
        <span aria-hidden="true" className="mx-0.5 hidden h-7 w-px bg-white/15 sm:block" />
        <div className="relative z-10 flex items-center gap-0.5 sm:gap-1">
          {items.map((item) => <DockItem key={item.href} item={item} pathname={pathname} pointerX={pointerX} />)}
        </div>
      </nav>
    </header>
  );
}

import Link from "next/link";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";

const navigation = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Certifications", href: "/certifications" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

function NavigationLinks() {
  return navigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className="text-sm text-slate-300/80 transition-colors hover:text-white"
    >
      {item.name}
    </Link>
  ));
}

export function Navbar() {
  return (
    <header className="relative z-30 h-[76px] border-b border-white/[0.06] bg-[#020a12] text-white">
      <div className="mx-auto flex h-full min-h-0 max-w-[1536px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-20">
        <Link
          href="/"
          aria-label="Birendra Sasmal, home"
          className="shrink-0 font-sans text-[2rem] font-bold leading-none tracking-[-0.08em] text-white"
        >
          BS<span className="text-sky-400">.</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <NavigationLinks />
        </nav>

        <MobileBottomNav />
      </div>
    </header>
  );
}

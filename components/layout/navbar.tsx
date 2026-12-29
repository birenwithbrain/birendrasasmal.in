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
      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      {item.name}
    </Link>
  ));
}

export function Navbar() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <Link
          href="/"
          className="shrink-0 font-mono text-lg font-semibold tracking-tight"
        >
          Birendra Sasmal
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 md:flex"
        >
          <NavigationLinks />
        </nav>

        <MobileBottomNav />
      </div>
    </header>
  );
}

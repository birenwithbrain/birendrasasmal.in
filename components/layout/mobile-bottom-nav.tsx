"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, FolderKanban, House, Mail, UserRound } from "lucide-react";

const items = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Certs", href: "/certifications", icon: Award },
  { label: "Contact", href: "/contact", icon: Mail },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-50 mx-auto flex max-w-md items-center justify-around rounded-full border border-border/80 bg-background/90 px-2 py-2 shadow-lg shadow-black/10 backdrop-blur-xl md:hidden"
    >
      {items.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full px-1 py-2 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon aria-hidden="true" className="size-[18px]" strokeWidth={isActive ? 2.3 : 1.8} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
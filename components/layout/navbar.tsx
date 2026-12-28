import Link from "next/link";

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

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-border px-3 py-2 text-sm font-medium marker:hidden">
            <span className="sr-only">Toggle navigation</span>
            Menu
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full z-50 mt-2 flex min-w-48 flex-col gap-4 rounded-xl border border-border bg-background p-4 shadow-lg"
          >
            <NavigationLinks />
          </nav>
        </details>
      </div>
    </header>
  );
}

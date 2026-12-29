import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Birendra Sasmal. All rights reserved.
        </p>

        <nav aria-label="Social links" className="flex items-center gap-5">
          <Link
            href="https://github.com/birenwithbrain/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </Link>

          <Link
            href="https://www.linkedin.com/in/birendra-sasmal/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
          </Link>
        </nav>
      </div>
    </footer>
  );
}

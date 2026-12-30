import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-black text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-white/55">
          © {new Date().getFullYear()} Birendra Sasmal. All rights reserved.
        </p>

        <nav aria-label="Social links" className="flex items-center gap-5">
          <Link
            href="https://github.com/birenwithbrain/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/55 transition-colors hover:text-white"
          >
            GitHub
          </Link>

          <Link
            href="https://www.linkedin.com/in/birendra-sasmal/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/55 transition-colors hover:text-white"
          >
            LinkedIn
          </Link>
        </nav>
      </div>
    </footer>
  );
}

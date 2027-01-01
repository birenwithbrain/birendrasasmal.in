import Link from "next/link";

const socials = [
  { label: "GitHub", href: "https://github.com/birenwithbrain/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/birendra-sasmal/" },
];

export function Navbar() {
  return (
    <header className="relative z-40 border-b border-white/[0.06] bg-[#020a12] text-white">
      <div className="mx-auto flex h-16 max-w-[1536px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-20">
        <Link
          href="/"
          aria-label="Birendra Sasmal, home"
          className="shrink-0 font-sans text-[1.75rem] font-bold leading-none tracking-[-0.08em] text-white"
        >
          BS<span className="text-sky-400">.</span>
        </Link>
        <div className="flex items-center gap-5">
          {socials.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer noopener" className="text-xs font-medium tracking-wide text-slate-300/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

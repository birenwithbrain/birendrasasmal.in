import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/birenwithbrain/", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/birendra-sasmal/", icon: Linkedin },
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
        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="grid size-9 place-items-center rounded-full text-slate-300/75 transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Icon className="size-[17px]" strokeWidth={1.8} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

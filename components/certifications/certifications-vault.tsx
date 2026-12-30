"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Cloud,
  ExternalLink,
  GraduationCap,
  Orbit,
  Sparkles,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Credential, CredentialGroup } from "@/data/credentials";

type VaultProps = {
  credentialGroups: CredentialGroup[];
};

const starPositions = [
  [8, 16, 1], [18, 8, 2], [28, 23, 1], [39, 10, 1], [51, 18, 2],
  [65, 8, 1], [78, 19, 1], [91, 10, 2], [13, 39, 1], [31, 45, 2],
  [47, 37, 1], [70, 42, 1], [86, 36, 2], [5, 66, 1], [23, 76, 2],
  [42, 68, 1], [59, 81, 1], [76, 70, 2], [94, 78, 1], [15, 91, 1],
  [34, 88, 1], [68, 93, 1], [83, 88, 1], [97, 54, 1],
] as const;

function OrbitalArtwork({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-[8%] rounded-full bg-cyan-400/[0.07] blur-[70px]" />
      <div className="absolute inset-[13%] rounded-full border border-cyan-100/[0.08]" />
      <motion.div
        className="absolute inset-[5%] rounded-full border border-cyan-100/[0.13]"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-[14%] top-[15%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_18px_5px_rgba(103,232,249,0.55)]" />
      </motion.div>
      <motion.div
        className="absolute inset-[19%] rounded-full border border-blue-200/[0.18]"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute bottom-[8%] right-[13%] h-1.5 w-1.5 rounded-full bg-blue-100 shadow-[0_0_16px_4px_rgba(96,165,250,0.65)]" />
      </motion.div>
      <div className="absolute inset-[27%] rounded-full bg-[radial-gradient(circle_at_34%_28%,rgba(186,244,255,0.95)_0%,rgba(72,190,226,0.72)_12%,rgba(23,94,145,0.82)_38%,rgba(7,25,53,0.98)_72%)] shadow-[inset_-24px_-26px_55px_rgba(1,8,24,0.8),inset_10px_8px_30px_rgba(190,245,255,0.18),0_0_55px_rgba(34,211,238,0.2),0_0_120px_rgba(37,99,235,0.14)]">
        <div className="absolute inset-[10%] rounded-full border border-white/10" />
        <div className="absolute left-[17%] top-[17%] h-[22%] w-[34%] rounded-full bg-white/15 blur-xl" />
      </div>
      <div className="absolute left-1/2 top-1/2 h-px w-[94%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] bg-gradient-to-r from-transparent via-cyan-200/25 to-transparent" />
      <div className="absolute left-[13%] top-[28%] rounded-full border border-cyan-100/10 bg-[#071326]/80 px-3 py-2 font-mono text-[9px] tracking-[0.18em] text-cyan-100/65 backdrop-blur-xl sm:left-[8%]">
        KNOWLEDGE
      </div>
      <div className="absolute bottom-[21%] right-[7%] rounded-full border border-blue-100/10 bg-[#071326]/80 px-3 py-2 font-mono text-[9px] tracking-[0.18em] text-blue-100/65 backdrop-blur-xl">
        VERIFIED
      </div>
    </div>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-white/[0.09] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-cyan-200/65">
          {index} / {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{description}</p>
      </div>
      <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.18em] text-slate-600 sm:block">
        ORBITAL ARCHIVE
      </span>
    </div>
  );
}

function CredentialLink({ credential }: { credential: Credential }) {
  return (
    <a
      href={credential.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-2 border-b border-cyan-200/25 pb-1 text-xs font-medium text-cyan-100 transition-colors hover:border-cyan-100 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#071326]"
    >
      {credential.linkLabel}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  );
}

function CredentialCard({
  credential,
  index,
  reducedMotion,
}: {
  credential: Credential;
  index: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.48, delay: Math.min(index * 0.045, 0.18), ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cyan-100/[0.10] bg-[linear-gradient(145deg,rgba(17,37,62,0.74),rgba(6,16,32,0.84))] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.16)] transition-[border-color,background-color,box-shadow] duration-500 hover:border-cyan-100/25 hover:shadow-[0_18px_60px_rgba(8,145,178,0.09)] sm:p-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-cyan-300/[0.045] blur-3xl transition-colors duration-500 group-hover:bg-cyan-300/[0.10]" />
      <div className="relative flex items-start justify-between gap-3">
        <span className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-[10px] tracking-wide text-slate-300">
          {credential.category}
        </span>
        <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cyan-200/55 transition-colors group-hover:text-cyan-100" />
      </div>
      <h3 className="relative mt-5 text-base font-semibold leading-6 tracking-[-0.02em] text-slate-100 sm:text-lg">
        {credential.title}
      </h3>
      <p className="relative mt-1 text-xs font-medium text-cyan-100/65">{credential.issuer}</p>
      <p className="relative mt-4 flex-1 text-sm leading-6 text-slate-400">{credential.description}</p>
      <div className="relative mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4 text-[11px] text-slate-500">
        {credential.issued ? <span>{credential.issued}</span> : null}
        {credential.credentialId ? (
          <span className="max-w-full break-all font-mono">ID · {credential.credentialId}</span>
        ) : null}
      </div>
      <div className="relative">
        <CredentialLink credential={credential} />
      </div>
    </motion.article>
  );
}

function FeaturedCredential({
  credential,
  reducedMotion,
}: {
  credential: Credential;
  reducedMotion: boolean;
}) {
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-100/[0.15] bg-[linear-gradient(120deg,rgba(16,39,65,0.92),rgba(7,18,36,0.92)_62%,rgba(8,29,49,0.9))] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.28)] sm:p-9 lg:p-11"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-cyan-300/[0.09] blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-px w-2/3 bg-gradient-to-l from-cyan-200/35 to-transparent" />
      <div className="relative grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-12">
        <div className="relative flex min-h-52 items-center justify-center overflow-hidden rounded-2xl border border-cyan-100/[0.10] bg-[#071326]/70">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.16),transparent_58%)]" />
          <div className="absolute h-36 w-36 rounded-full border border-cyan-100/10" />
          <div className="absolute h-24 w-24 rounded-full border border-cyan-100/15" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-[1.4rem] border border-cyan-100/25 bg-cyan-100/[0.07] shadow-[0_0_55px_rgba(34,211,238,0.12)]">
            <Award className="size-9 text-cyan-100" strokeWidth={1.25} />
          </div>
          <span className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.18em] text-cyan-100/45">
            PROFESSIONAL / 001
          </span>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-100/15 bg-cyan-100/[0.06] px-3 py-1.5 text-[10px] tracking-wide text-cyan-100">
              {credential.category}
            </span>
            {credential.issued ? <span className="text-xs text-slate-500">{credential.issued}</span> : null}
          </div>
          <h3 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-3xl">
            {credential.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-cyan-100/70">{credential.issuer}</p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300/75">{credential.description}</p>
          {credential.credentialId ? (
            <p className="mt-5 break-all font-mono text-[10px] tracking-wide text-slate-500">
              CREDENTIAL ID / {credential.credentialId}
            </p>
          ) : null}
          <CredentialLink credential={credential} />
        </div>
      </div>
    </motion.article>
  );
}

export default function CertificationsVault({ credentialGroups }: VaultProps) {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const professional = credentialGroups.find((group) => group.title === "Professional Certification");
  const specializations = credentialGroups.find((group) => group.title === "Google Specializations");
  const courses = credentialGroups.find((group) => group.title === "Course Completion");
  const badges = credentialGroups.find((group) => group.title === "Training & Digital Badges");
  const leadership = credentialGroups.find((group) => group.title === "Leadership & Recognition");
  const featuredCredential = professional?.credentials[0];
  const archiveCredentials = [...(courses?.credentials ?? []), ...(badges?.credentials ?? [])];
  const totalCredentials = credentialGroups.reduce((total, group) => total + group.credentials.length, 0);

  return (
    <main className="relative isolate overflow-hidden bg-[#050914] text-[#EAF4FF] selection:bg-cyan-200/25 selection:text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_74%_8%,rgba(19,76,125,0.24),transparent_36%),radial-gradient(ellipse_at_8%_35%,rgba(14,64,100,0.14),transparent_34%),linear-gradient(180deg,#050914_0%,#071326_48%,#050a15_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(34,211,238,0.055),transparent_62%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {starPositions.map(([left, top, size], index) => (
          <span
            key={index}
            className="absolute rounded-full bg-cyan-100/50"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              opacity: size === 2 ? 0.48 : 0.25,
            }}
          />
        ))}
      </div>

      <section className="relative mx-auto flex min-h-[min(780px,calc(100svh-76px))] max-w-[1500px] flex-col justify-center px-6 pb-16 pt-14 sm:px-10 sm:pt-20 lg:px-[7%] lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-3 lg:grid-cols-[1.02fr_0.98fr] lg:gap-4">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-2xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-100/10 bg-cyan-100/[0.045] px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/70">
              <Orbit className="size-3.5" />
              THE DIGITAL VAULT
            </div>
            <h1 className="max-w-[760px] text-[clamp(3.2rem,8.5vw,7.3rem)] font-semibold leading-[0.91] tracking-[-0.075em] text-white">
              Knowledge,
              <span className="block bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                earned.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-sm leading-7 text-slate-300/75 sm:text-base sm:leading-8">
              A record of certifications, focused learning and milestones gathered along the way. Every credential has a place, and a path back to its source.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#professional-recognition"
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-cyan-100/20 bg-cyan-100/[0.09] px-5 text-sm font-medium text-cyan-50 transition-colors hover:border-cyan-100/40 hover:bg-cyan-100/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#050914]"
              >
                Explore the archive <ArrowDown className="size-4" />
              </a>
              <span className="font-mono text-[10px] tracking-[0.15em] text-slate-500">
                {String(totalCredentials).padStart(2, "0")} CREDENTIALS
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative -mx-5 mt-2 w-[calc(100%+2.5rem)] sm:mx-auto sm:w-full lg:mt-0"
          >
            <OrbitalArtwork reducedMotion={reducedMotion} />
          </motion.div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 font-mono text-[9px] tracking-[0.15em] text-slate-600 sm:mt-0">
          <span>LEARNING / DOCUMENTED</span>
          <span className="h-1 w-1 rounded-full bg-cyan-200/40" />
          <span>EXPERIENCE / VERIFIED</span>
          <span className="h-1 w-1 rounded-full bg-cyan-200/40" />
          <span>CONTINUOUS / IN PROGRESS</span>
        </div>
      </section>

      <div className="relative mx-auto max-w-[1500px] space-y-24 px-6 pb-28 sm:px-10 lg:space-y-32 lg:px-[7%]">
        {featuredCredential ? (
          <section id="professional-recognition" className="scroll-mt-28">
            <SectionHeading
              index="01"
              eyebrow="PROFESSIONAL RECOGNITION"
              title="A foundation, formally recognized."
              description={professional?.description ?? "Professional certification."}
            />
            <FeaturedCredential credential={featuredCredential} reducedMotion={reducedMotion} />
          </section>
        ) : null}

        {specializations ? (
          <section id="specializations" className="scroll-mt-28">
            <SectionHeading
              index="02"
              eyebrow="SPECIALIZATIONS"
              title="Focused learning paths."
              description={specializations.description}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {specializations.credentials.map((credential, index) => (
                <CredentialCard key={credential.title + credential.issuer} credential={credential} index={index} reducedMotion={reducedMotion} />
              ))}
            </div>
          </section>
        ) : null}

        {archiveCredentials.length > 0 ? (
          <section id="learning-archive" className="scroll-mt-28">
            <SectionHeading
              index="03"
              eyebrow="TRAINING & DIGITAL BADGES"
              title="The learning archive."
              description="Individual courses and practical training badges, gathered in one place."
            />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {archiveCredentials.map((credential, index) => (
                <CredentialCard key={credential.title + credential.issuer + index} credential={credential} index={index} reducedMotion={reducedMotion} />
              ))}
            </div>
          </section>
        ) : null}

        {leadership ? (
          <section id="leadership" className="scroll-mt-28">
            <SectionHeading
              index="04"
              eyebrow="LEADERSHIP & RECOGNITION"
              title="Beyond the technical."
              description={leadership.description}
            />
            {leadership.credentials.map((credential, index) => (
              <motion.article
                key={credential.title}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-[1.75rem] border border-blue-200/[0.14] bg-[linear-gradient(110deg,rgba(18,39,67,0.9),rgba(7,18,36,0.94))] p-6 sm:p-9 lg:p-11"
              >
                <div aria-hidden="true" className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-300/[0.08] blur-[85px]" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-5">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-blue-100/15 bg-blue-100/[0.06] text-blue-100">
                      <Users className="size-6" strokeWidth={1.4} />
                    </div>
                    <div className="max-w-2xl">
                      <span className="font-mono text-[9px] tracking-[0.18em] text-blue-100/55">COMMUNITY / LEADERSHIP</span>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{credential.title}</h3>
                      <p className="mt-1 text-sm text-blue-100/65">{credential.issuer}</p>
                      <p className="mt-4 text-sm leading-7 text-slate-300/70">{credential.description}</p>
                    </div>
                  </div>
                  <div className="relative shrink-0 sm:pl-8">
                    <CredentialLink credential={credential} />
                  </div>
                </div>
              </motion.article>
            ))}
          </section>
        ) : null}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#020711] to-transparent" />
    </main>
  );
}

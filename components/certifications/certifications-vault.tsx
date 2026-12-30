"use client";

import { Orbit } from "lucide-react";
import type { CredentialGroup } from "@/data/credentials";
import OrbitalEnvironment from "@/components/certifications/orbital-environment";

type VaultProps = {
  credentialGroups: CredentialGroup[];
};

export default function CertificationsVault({ credentialGroups }: VaultProps) {
  const totalCredentials = credentialGroups.reduce(
    (total, group) => total + group.credentials.length,
    0,
  );

  return (
    <main className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#050914] text-[#eaf4ff] selection:bg-cyan-200/25 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_25%,rgba(22,83,132,0.2),transparent_38%),radial-gradient(ellipse_at_8%_62%,rgba(22,56,102,0.12),transparent_34%),linear-gradient(180deg,#050914_0%,#071326_52%,#040914_100%)]"
      />
      <section className="mx-auto flex w-full max-w-[1600px] flex-col px-5 pb-16 pt-14 sm:px-9 sm:pt-20 lg:px-[6%] lg:pb-20">
        <div className="relative z-10 mb-8 flex flex-col gap-6 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 border border-cyan-100/10 bg-cyan-100/[0.045] px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/70">
              <Orbit className="size-3.5" />
              THE DIGITAL VAULT
            </div>
            <h1 className="max-w-3xl text-[clamp(3.2rem,8vw,7.2rem)] font-semibold leading-[0.9] tracking-[-0.075em] text-white">
              Knowledge,
              <span className="block bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                in orbit.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300/70 sm:text-base sm:leading-8">
              A growing record of the skills, ideas and milestones gathered along the way.
            </p>
          </div>

          <div className="flex shrink-0 items-end gap-5 border-l border-cyan-100/15 pl-5 pb-1">
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] text-slate-500">
                ARCHIVE CONTENT
              </p>
              <p className="mt-2 text-3xl font-light tracking-[-0.06em] text-white">
                {String(totalCredentials).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.12em] text-cyan-100/55">
                CREDENTIALS
              </p>
            </div>
            <span className="mb-1 h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_14px_3px_rgba(103,232,249,0.45)]" />
          </div>
        </div>

        <div className="relative">
          <OrbitalEnvironment />
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between font-mono text-[8px] tracking-[0.16em] text-cyan-100/40 sm:bottom-7 sm:left-7 sm:right-7">
            <span>ORBITAL FIELD / 001</span>
            <span>ENVIRONMENT STUDY</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono text-[9px] tracking-[0.14em] text-slate-600">
          <span>THE ARCHIVE IS TAKING SHAPE</span>
          <span>01 / ENVIRONMENT</span>
        </div>
      </section>
    </main>
  );
}

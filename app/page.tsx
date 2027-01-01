import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { CommandCenter } from "@/components/sections/command-center";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CertificationsPreview } from "@/components/sections/certifications-preview";

export const metadata: Metadata = {
  title: "Birendra Sasmal | Cloud & DevOps Engineer",
  description:
    "Explore the portfolio of Birendra Sasmal, featuring cloud infrastructure, DevOps projects, automation experiments, and hands-on engineering work.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="relative isolate min-h-full overflow-hidden bg-[#070B14] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(30,64,175,0.16),transparent_48%)]"
      />
      <Hero />
      <CommandCenter />
      <FeaturedProjects />
      <CertificationsPreview />
    </div>
  );
}

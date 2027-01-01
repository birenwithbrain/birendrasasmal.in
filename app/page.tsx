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
    <div className="dark min-h-full bg-background text-foreground">
      <Hero />
      <CommandCenter />
      <FeaturedProjects />
      <CertificationsPreview />
    </div>
  );
}

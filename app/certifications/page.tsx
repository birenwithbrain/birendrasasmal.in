import type { Metadata } from "next";
import CertificationsVault from "@/components/certifications/certifications-vault";
import { credentialGroups } from "@/data/credentials";

export const metadata: Metadata = {
  title: "Certifications & Credentials | Birendra Sasmal",
  description:
    "Professional certification, Google specializations, technical training credentials, and leadership recognition earned by Birendra Sasmal.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return <CertificationsVault credentialGroups={credentialGroups} />;
}

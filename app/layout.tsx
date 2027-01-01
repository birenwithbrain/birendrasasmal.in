import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";

import { Navbar } from "@/components/layout/navbar";
import { NavigationDock } from "@/components/layout/navigation-dock";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";

import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const siteUrl = "https://birendrasasmal.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Birendra Sasmal | Cloud & DevOps",
  description:
    "Personal portfolio of Birendra Sasmal, featuring cloud and DevOps projects, engineering work, and technical skills.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Birendra Sasmal",
    title: "Birendra Sasmal | Cloud & DevOps",
    description:
      "Personal portfolio of Birendra Sasmal, featuring cloud and DevOps projects, engineering work, and technical skills.",
  },
  twitter: {
    card: "summary",
    title: "Birendra Sasmal | Cloud & DevOps",
    description:
      "Personal portfolio of Birendra Sasmal, featuring cloud and DevOps projects, engineering work, and technical skills.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans">
        <div className="flex min-h-screen flex-col pb-28">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <NavigationDock />
          <BackToTop />
        </div>
      </body>
    </html>
  );
}

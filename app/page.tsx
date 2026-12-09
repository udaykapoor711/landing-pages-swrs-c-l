import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import HomeExplorer from "@/components/home/HomeExplorer";
import HomeStatement from "@/components/home/HomeStatement";
import HomeFaq from "@/components/home/HomeFaq";
import HomeRoles from "@/components/home/HomeRoles";
import HomeDamageScan from "@/components/home/HomeDamageScan";
import HomePricing from "@/components/home/HomePricing";

const title = "RoofX | The roofing CRM that helps you win more roofs";
const description =
  "Keep leads, jobs, teams, and customers moving together in one roofing CRM, from the first call to the final invoice.";
const ogImage = {
  url: "/og/roofx-home.jpg",
  width: 1200,
  height: 630,
  alt: "Two roofers in safety harnesses working on a shingle roof.",
};

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "RoofX",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function Home() {
  return (
    <main className="home public-page">
      <HomeHero />
      <HomeStatement />
      <HomeExplorer />
      <HomeDamageScan />
      <HomeRoles />
      <HomePricing />
      <HomeFaq />
    </main>
  );
}

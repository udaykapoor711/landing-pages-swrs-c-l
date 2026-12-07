import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import HomeConnected from "@/components/home/HomeConnected";
import HomeFaq from "@/components/home/HomeFaq";
import HomeJobTimeline from "@/components/home/HomeJobTimeline";
import HomeRoles from "@/components/home/HomeRoles";
import HomeDamageScan from "@/components/home/HomeDamageScan";
import HomePricing from "@/components/home/HomePricing";

const title = "RoofX | AI-powered roofing CRM and field operations";
const description =
  "Keep leads, jobs, crews, and customers moving together in one roofing CRM, from the first call to the final invoice.";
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
      <HomeJobTimeline />
      <HomeRoles />
      <HomeDamageScan />
      <HomePricing />
      <HomeConnected />
      <HomeFaq />
    </main>
  );
}

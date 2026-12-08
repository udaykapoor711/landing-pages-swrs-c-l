import type { Metadata } from "next";
import { IBM_Plex_Mono, Red_Hat_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import TrialCta from "@/components/TrialCta";
import { PageLoader } from "@/components/page-loader";
import { ScrollTextReveal } from "@/components/scroll-text-reveal";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "500",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://getroofx.com"),
  title: "RoofX | AI-powered roofing CRM and field operations",
  description:
    "Keep leads, jobs, crews, and customers moving together in one roofing CRM, from the first call to the final invoice.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${redHatDisplay.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PageLoader />
        <Navbar />
        {children}
        <TrialCta />
        <SiteFooter />
        <ScrollTextReveal />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { site } from "@/lib/site";

export function publicMetadata(page: string, description: string, url: string): Metadata {
  const title = `${page} — ${site.name}`;
  const image = {
    url: "/og/roofx-home.jpg",
    width: 1200,
    height: 630,
    alt: "Two roofers in safety harnesses working on a shingle roof.",
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: site.name, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

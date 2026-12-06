import type { Metadata } from "next";
import { site } from "@/data/site";

/** Builds consistent per-page metadata: title, description, canonical, Open Graph & Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  image = "/opengraph-image",
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name}, Basavanagudi, Bangalore` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

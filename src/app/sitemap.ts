import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { posts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => ({
      ...page(`/services/${s.slug}`, s.group === "Photography" || s.slug === "album-design-printing" ? 0.9 : 0.8),
      images: [`${site.url}${s.image}`],
    })),
    page("/gallery", 0.7, "weekly"),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.6, images: [`${site.url}${p.image}`] })),
    page("/for-photographers", 0.7),
    page("/about", 0.6),
    page("/contact", 0.8),
  ];
}

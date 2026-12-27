import type { Metadata } from "next";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog: Photography & Printing Guides",
  description: "Guides from Siri Colour Lab, Basavanagudi: wedding album types, pre-wedding locations, print sizes, restoration and more.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <div className="map-texture">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-20 lg:px-8 lg:pt-16 lg:pb-28">
        <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
        <Reveal>
          <p className="eyebrow text-terra">Guides &amp; ideas</p>
          <h1 className="display mt-3 text-4xl font-black tracking-tight text-navy uppercase sm:text-6xl">From the studio</h1>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink/60">
            Practical answers to the questions customers ask us every day: photo sizes, album types, shoot planning and caring for old photos.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, k) => (
            <Reveal key={p.slug} delay={(k % 3) * 0.08}>
              <BlogCard post={p} eager={k < 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

import { ogImage, ogSize } from "@/lib/og";
import { getPost, posts } from "@/data/blog";
import { getShop } from "@/server/shop";

export const alt = "Siri Colour Lab blog";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  const { rating } = await getShop();
  return ogImage({ eyebrow: `Journal · ${p?.category ?? "Guide"}`, title: p?.title ?? "Siri Colour Lab", rating });
}

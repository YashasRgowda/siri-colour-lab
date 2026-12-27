import { ogImage, ogSize } from "@/lib/og";
import { getService, services } from "@/data/services";
import { getShop } from "@/server/shop";

export const alt = "Siri Colour Lab service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  const { rating } = await getShop();
  return ogImage({ eyebrow: s?.group ?? "Services", title: s?.title ?? "Siri Colour Lab", rating });
}

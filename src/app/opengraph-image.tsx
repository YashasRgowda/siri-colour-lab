import { ogImage, ogSize } from "@/lib/og";
import { getShop } from "@/server/shop";

export const alt = "Siri Colour Lab: photo studio & colour lab in Basavanagudi, Bangalore";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const { rating } = await getShop();
  return ogImage({ eyebrow: "Photo studio & colour lab", title: "Photographed, designed & printed under one roof.", rating });
}

import "server-only";
import { cache } from "react";
import { dbMode } from "./db";
import { listCollections, readShop } from "./store";
import { gallery as starterGallery, type GalleryCategory } from "@/data/gallery";
import { blurOf } from "@/lib/blur";
import { defaultShop, viewShop } from "@/lib/shop";

/**
 * What the public website reads. Pages are pre-built and only rebuilt when the owners
 * save something in the admin panel, so visitors never wait for the database.
 * If the database can't be reached, the site falls back to the starting content.
 */

export const getShop = cache(async () => {
  if (dbMode() === "missing") return viewShop(defaultShop);
  try {
    return viewShop((await readShop()).shop);
  } catch (err) {
    console.error("[shop] using default shop details:", err);
    return viewShop(defaultShop);
  }
});

export const getGallery = cache(async (): Promise<GalleryCategory[]> => {
  const fallback = () => starterGallery.map((c) => ({ ...c, photos: c.photos.map((p) => ({ ...p, blur: blurOf(p.src) })) }));
  if (dbMode() === "missing") return fallback();
  try {
    const cols = await listCollections();
    return cols
      .filter((c) => c.photos.length > 0)
      .map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.description,
        photos: c.photos.map((p) => ({
          src: p.src,
          alt: p.alt.trim() || `${c.name} photo by Siri Colour Lab, Basavanagudi`,
          w: p.w,
          h: p.h,
          blur: p.blur ?? undefined,
        })),
      }));
  } catch (err) {
    console.error("[gallery] using starter gallery:", err);
    return fallback();
  }
});

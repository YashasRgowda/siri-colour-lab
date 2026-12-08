import blur from "@/data/blur.json";

/**
 * Tiny blurred preview (a ~150-byte data URL) for a photo in /public/images.
 * Use only in server components and pass the result down, so the whole map never ships to the browser.
 * Regenerate after adding photos: npm run blur
 */
export function blurOf(src: string): string | undefined {
  return (blur as Record<string, string>)[src];
}

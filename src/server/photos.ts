import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { v2 as cloudinary } from "cloudinary";

/**
 * Where uploaded photos are kept.
 * - Production: Cloudinary (CLOUDINARY_URL, or CLOUDINARY_CLOUD_NAME + CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET).
 * - `npm run dev` without Cloudinary: public/uploads/ on this computer.
 * Every photo is straightened, resized to at most 2400px, saved as WebP and given a tiny blur preview.
 */

const FOLDER = "siri-colour-lab/gallery";
const LOCAL_PREFIX = "local:";

export function photoMode(): "cloudinary" | "local" | "missing" {
  const { CLOUDINARY_URL, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (CLOUDINARY_URL || (CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET)) return "cloudinary";
  if (process.env.NODE_ENV === "development") return "local";
  return "missing";
}

let configured = false;
function cloud() {
  if (!configured) {
    if (!process.env.CLOUDINARY_URL) {
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });
    }
    cloudinary.config({ secure: true });
    configured = true;
  }
  return cloudinary;
}

export type StoredPhoto = { src: string; publicId: string; w: number; h: number; blur: string };

export async function storePhoto(input: Buffer): Promise<StoredPhoto> {
  let image: Buffer;
  let w: number;
  let h: number;
  try {
    const out = await sharp(input, { failOn: "none" })
      .rotate()
      .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer({ resolveWithObject: true });
    image = out.data;
    w = out.info.width;
    h = out.info.height;
  } catch {
    throw new Error("UNREADABLE");
  }
  const tiny = await sharp(image).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  const blur = `data:image/webp;base64,${tiny.toString("base64")}`;

  const mode = photoMode();
  if (mode === "cloudinary") {
    const res = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      cloud()
        .uploader.upload_stream({ folder: FOLDER, resource_type: "image", overwrite: false }, (err, result) =>
          err || !result ? reject(err ?? new Error("Upload failed")) : resolve(result),
        )
        .end(image);
    });
    return { src: res.secure_url, publicId: res.public_id, w, h, blur };
  }
  if (mode === "local") {
    const name = `${Date.now()}-${randomBytes(4).toString("hex")}.webp`;
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, name), image);
    return { src: `/uploads/${name}`, publicId: `${LOCAL_PREFIX}${name}`, w, h, blur };
  }
  throw new Error("Photo storage not connected: add the Cloudinary keys.");
}

/** Removes the file of an uploaded photo. Starter photos in /public/images are left alone. */
export async function removePhotoFile(publicId: string | null) {
  if (!publicId) return;
  try {
    if (publicId.startsWith(LOCAL_PREFIX)) {
      await unlink(path.join(process.cwd(), "public", "uploads", path.basename(publicId.slice(LOCAL_PREFIX.length))));
    } else if (photoMode() === "cloudinary") {
      await cloud().uploader.destroy(publicId, { invalidate: true });
    }
  } catch (err) {
    console.error("[photos] could not remove file", publicId, err);
  }
}

import type { ImageLoader } from "next/image";

/** Photos uploaded through the admin panel live on Cloudinary, which resizes them itself. */
export const isCloudinary = (src: string) => src.startsWith("https://res.cloudinary.com/");

/** Asks Cloudinary for the right width in the best format for each browser (WebP/AVIF). */
export const cloudinaryLoader: ImageLoader = ({ src, width }) => src.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);

/** Pass to next/image as `loader={loaderFor(src)}`: Cloudinary photos use Cloudinary, the rest use Next.js. */
export const loaderFor = (src: string) => (isCloudinary(src) ? cloudinaryLoader : undefined);

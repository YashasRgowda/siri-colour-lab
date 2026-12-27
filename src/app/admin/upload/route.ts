import { revalidatePath } from "next/cache";
import { getAdmin } from "@/server/auth";
import { storePhoto } from "@/server/photos";
import { addPhoto, getCollection } from "@/server/store";

/** One photo per request (the browser sends them one after another, with a progress bar). */
export async function POST(req: Request) {
  // Only accept uploads from our own admin pages.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return Response.json({ error: "Not allowed." }, { status: 403 });

  const admin = await getAdmin();
  if (!admin) return Response.json({ error: "Please sign in again." }, { status: 401 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "This photo is too big to send. Please try a smaller one." }, { status: 413 });
  }
  const file = form.get("file");
  const collectionId = Number(form.get("collectionId"));
  if (!(file instanceof File) || !collectionId) return Response.json({ error: "No photo was received." }, { status: 400 });
  if (file.size > 15 * 1024 * 1024) return Response.json({ error: "This photo is bigger than 15 MB." }, { status: 413 });
  if (file.type && !file.type.startsWith("image/")) return Response.json({ error: "Only photos can be added here." }, { status: 415 });

  const collection = await getCollection(collectionId);
  if (!collection) return Response.json({ error: "This collection no longer exists." }, { status: 404 });

  try {
    const stored = await storePhoto(Buffer.from(await file.arrayBuffer()));
    const photo = await addPhoto({ collectionId, src: stored.src, publicId: stored.publicId, alt: "", w: stored.w, h: stored.h, blur: stored.blur });
    revalidatePath("/gallery");
    return Response.json({ photo });
  } catch (err) {
    if (err instanceof Error && err.message === "UNREADABLE") {
      return Response.json({ error: "This file type can't be opened. Please choose a JPG or PNG photo." }, { status: 415 });
    }
    console.error("[upload]", err);
    return Response.json({ error: "Upload failed. Please check the internet and try again." }, { status: 500 });
  }
}

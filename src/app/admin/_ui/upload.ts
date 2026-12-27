/**
 * Phone photos are often 5–10 MB. Before sending, the browser shrinks each one to at most
 * 2400px (plenty for the website), which makes uploads fast even on mobile data.
 */
export async function shrinkPhoto(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
    if (blob) return blob;
  } catch {
    /* this browser can't read the file; let the server try */
  }
  return file;
}

export type Uploaded = { id: number; src: string; alt: string; w: number; h: number };

/** Sends one photo, reporting progress from 0 to 1. */
export function sendPhoto(blob: Blob, collectionId: number, onProgress: (p: number) => void): Promise<Uploaded> {
  return new Promise((resolve, reject) => {
    const body = new FormData();
    body.append("file", blob, "photo.jpg");
    body.append("collectionId", String(collectionId));
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/admin/upload");
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () => {
      let data: { photo?: Uploaded; error?: string } = {};
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        /* not JSON */
      }
      if (xhr.status === 200 && data.photo) resolve(data.photo);
      else reject(new Error(data.error ?? (xhr.status === 413 ? "This photo is too big." : "Upload failed. Please try again.")));
    };
    xhr.onerror = () => reject(new Error("No internet connection. Please try again."));
    xhr.send(body);
  });
}

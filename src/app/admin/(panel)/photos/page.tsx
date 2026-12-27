import type { Metadata } from "next";
import { listCollections } from "@/server/store";
import { setupStatus } from "@/server/status";
import { PageTitle } from "../../_ui/ui";
import { CollectionsManager } from "./CollectionsManager";

export const metadata: Metadata = { title: "Photos" };

export default async function PhotosPage() {
  const collections = await listCollections();
  const { photos } = setupStatus();
  return (
    <>
      <PageTitle title="Gallery photos" text="Each collection is a section on the Gallery page of your website. Tap one to add or remove photos." />
      {photos === "missing" && (
        <p className="mb-6 rounded-2xl border border-[#b3402a]/30 bg-[#fbeae5] px-4 py-3 text-[0.92rem] font-semibold text-[#8a2e1c]">
          Photo uploads are not connected yet (Cloudinary). You can still rename, reorder and delete.
        </p>
      )}
      <CollectionsManager
        collections={collections.map((c) => ({ id: c.id, name: c.name, description: c.description, count: c.photos.length, cover: c.photos[0]?.src ?? null }))}
      />
    </>
  );
}

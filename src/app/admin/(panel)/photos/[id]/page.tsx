import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCollection } from "@/server/store";
import { setupStatus } from "@/server/status";
import { CollectionEditor } from "./CollectionEditor";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit collection" };

export default async function CollectionPage({ params }: Props) {
  const id = Number((await params).id);
  const collection = id ? await getCollection(id) : null;
  if (!collection) notFound();
  return (
    <>
      <Link href="/admin/photos" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl pr-3 text-[0.95rem] font-bold text-navy hover:text-terra">
        <ArrowLeft className="h-5 w-5" aria-hidden="true" /> All collections
      </Link>
      <CollectionEditor
        collection={{ id: collection.id, name: collection.name, description: collection.description, slug: collection.slug }}
        photos={collection.photos.map((p) => ({ id: p.id, src: p.src, alt: p.alt, w: p.w, h: p.h }))}
        canUpload={setupStatus().photos !== "missing"}
      />
    </>
  );
}

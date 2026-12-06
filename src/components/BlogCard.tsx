import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/data/blog";

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function BlogCard({ post, as: Heading = "h2", eager = false }: { post: Post; as?: "h2" | "h3"; eager?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_2px_8px_rgba(35,32,22,0.08)]">
      <div className="shine relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          preload={eager}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-5 pt-5 pb-6">
        <p className="text-[0.66rem] font-extrabold tracking-widest text-terra uppercase">
          {post.category} · {formatDate(post.date)} · {post.readMins} min read
        </p>
        <Heading className="display mt-2 text-xl leading-tight font-black text-navy transition group-hover:text-terra">{post.title}</Heading>
        <p className="mt-2.5 line-clamp-3 text-[0.84rem] leading-relaxed text-ink/60">{post.description}</p>
        <span className="mt-auto pt-4 text-[0.68rem] font-extrabold tracking-widest text-navy uppercase">Read the guide →</span>
      </div>
    </Link>
  );
}

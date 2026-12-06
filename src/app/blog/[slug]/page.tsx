import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCard, formatDate } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { NavyCta } from "@/components/NavyCta";
import { getPost, posts, type Block } from "@/data/blog";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const meta = pageMetadata({ title: p.seoTitle, description: p.description, path: `/blog/${p.slug}`, image: `/blog/${p.slug}/opengraph-image`, keywords: p.keywords });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: p.date } };
}

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p className="my-4 leading-relaxed">{b.text}</p>;
    case "h2":
      return <h2 className="display mt-10 mb-3 text-2xl font-black text-navy">{b.text}</h2>;
    case "list":
      return (
        <ul className="my-5 grid gap-2.5 pl-1">
          {b.items.map((it) => (
            <li key={it} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terra" aria-hidden="true" />
              <span className="leading-relaxed">{it}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="my-6 overflow-hidden rounded-2xl border border-ink/10">
          <table className="w-full text-left text-[0.92rem]">
            <thead className="bg-navy text-cream">
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3.5 text-[0.66rem] font-extrabold tracking-widest uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-dashed divide-ink/15 bg-paper">
              {b.rows.map(([a, c]) => (
                <tr key={a}>
                  <th scope="row" className="px-5 py-3.5 font-bold text-navy">
                    {a}
                  </th>
                  <td className="px-5 py-3.5 text-ink/70">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return (
        <p className="my-6 rounded-2xl border border-dashed border-terra/40 bg-terra/5 px-5 py-4 leading-relaxed">
          <span className="mr-2 text-terra" aria-hidden="true">
            ✦
          </span>
          {b.text}
        </p>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const service = getService(p.service);
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(p)} />
      <div className="map-texture">
        <article className="mx-auto max-w-3xl px-5 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: p.category, path: `/blog/${p.slug}` },
            ]}
          />
          <h1 className="display text-3xl leading-tight font-black tracking-tight text-navy sm:text-5xl">{p.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.72rem] font-bold tracking-widest text-ink/45 uppercase">
            <span className="mr-1 rounded-full bg-terra/10 px-3 py-1 text-terra">{p.category}</span>
            <span className="hidden sm:inline">Siri Colour Lab</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{p.readMins} min read</span>
          </p>
          <p className="mt-6 border-l-4 border-terra/40 pl-5 text-[1.05rem] leading-relaxed text-ink/70">{p.description}</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-cream-2">
            <Image src={p.image} alt={p.imageAlt} fill preload sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
          </div>
          <div className="mt-8 text-[0.98rem] text-ink/75">
            {p.body.map((b, i) => (
              <Render key={i} b={b} />
            ))}
          </div>
          {service && (
            <div className="mt-12">
              <NavyCta
                eyebrow="Need this done?"
                title={`${service.title} at Siri Colour Lab`}
                text={service.line}
                message={`Hi Siri Colour Lab, I read "${p.title}" and have a question.`}
                cta="Ask on WhatsApp"
              />
              <Link href={`/services/${service.slug}`} className="hit mt-4 inline-block text-[0.72rem] font-extrabold tracking-widest text-terra uppercase hover:underline">
                See the {service.title.toLowerCase()} page →
              </Link>
            </div>
          )}
        </article>

        <section className="border-t border-ink/10" aria-labelledby="more-title">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <div className="flex items-end justify-between gap-4">
              <h2 id="more-title" className="display text-2xl font-black tracking-wide text-navy uppercase">
                Keep reading
              </h2>
              <Link href="/blog" className="hit text-[0.72rem] font-extrabold tracking-widest text-terra uppercase hover:underline">
                All guides →
              </Link>
            </div>
            <div className="mt-7 grid gap-7 md:grid-cols-3">
              {more.map((m) => (
                <BlogCard key={m.slug} post={m} as="h3" />
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

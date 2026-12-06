# Siri Colour Lab website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · static, SEO-first.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # eslint
npm run typecheck
npm run build    # production build (all pages pre-rendered)
```

## Where things live

| What | File |
|---|---|
| Business details (name, address, phones, hours, WhatsApp, rating, social links) | `src/data/site.ts` |
| All 10 services: copy, SEO titles/descriptions, keywords, FAQs, images | `src/data/services.ts` |
| Gallery categories & photos | `src/data/gallery.ts` |
| Blog posts (initial SEO articles) | `src/data/blog.ts` |
| Design tokens, custom classes, animations | `src/app/globals.css` |
| Shared UI (container, pill label, pill link, buttons, glass icon) | `src/components/ui.tsx` |
| Header (transparent → floating pill, services dropdown, phone menu) | `src/components/Header.tsx` |
| Home sections (hero, carousel, sliders, marquees, FAQ, stack, reels) | `src/app/page.tsx` + `src/components/*` |
| Images (WebP) / lab video and the 8 vertical reels | `public/images`, `public/video`, `public/video/reels` |
| Structured data (LocalBusiness, Service, FAQ, Breadcrumb) | `src/lib/schema.ts` |
| Per-page meta / Open Graph | `src/lib/metadata.ts` |
| Sitemap, robots, manifest, share images | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx` |

**Design system:** cream paper base `#f4eddf` with a dotted map texture, navy `#0d3b85` / `#092c63`, terracotta `#c05621`, mustard `#e3a72f`, sage `#6f7d52`, plum `#7c5cbf`. Plus Jakarta Sans for display (`.display`), Inter for body, Playfair Display only for the giant hero wordmark. One container (`max-w-7xl px-5 lg:px-8`).

- **Custom classes** in `globals.css` are written *outside* Tailwind's layers on purpose, so they win over utilities (`.eyebrow`, `.hand`, `.display`, `.btn-navy`, `.btn-terra`, `.polaroid`, `.tape`, `.stamp`, `.squiggle`, `.shine`, `.lift`, `.glow-ring`, `.reveal`). Keep new ones there.
- **Motion:** sticky hero that the cream content slides over (rounded top + shadow), scroll reveal (`<Reveal>`), light sweep on photo cards (`.shine`), card lift, endless services carousel, cross-fading highlights slider, slow polaroid marquee, ticker marquee, album-spread card stack, glowing quote button, brand-coloured click confetti (`ClickBurst`), custom navy/terracotta cursor. Everything respects "reduce motion".
- **Hero:** `public/images/hero-backdrop*.webp` is a painted studio backdrop; the album still life in front is `hero-still.webp`. The wordmark is live text, so it never needs re-exporting.
- **Reels:** cut from `inside-the-lab.mp4` (9:16, muted, load only when tapped). `lab-banner.mp4` is the light banner on the services page.

**Copy rules:** service titles 2–3 words, one-line descriptions ≤ 60 characters, `tag` 1–2 words, `chip` ≤ 16 characters, `highlight` ≤ 30 characters, `deliver` ≤ 24 characters, exactly 4 "what you get" items, short lowercase polaroid captions. Keep to this and every card stays aligned.

**Adding a blog post** = add one object to the top of `blog.ts`. It gets a page, share image, BlogPosting schema and a sitemap entry automatically. Publish 2–4 posts a month for the ongoing SEO.

Adding a service = add one object to `services.ts`. Its page, sitemap entry, schema, share image and footer link are generated automatically.

## SEO built in

- Unique title, meta description, canonical and Open Graph/Twitter tags on every page
- One keyword-targeted landing page per service (`/services/<slug>`), written for "<service> in Basavanagudi / Bangalore" searches
- JSON-LD: `LocalBusiness` (address, geo, hours, phones, founder, areas served, service catalogue), `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`
- `sitemap.xml` (with image entries), `robots.txt`, web manifest, generated share images per service
- Geo meta tags, `en-IN` locale, semantic HTML (one `<h1>` per page, landmarks, breadcrumbs), descriptive image alt text
- Performance: static pre-rendering, `next/image` with AVIF/WebP, lazy-loaded video, self-hosted fonts, content visible without JavaScript

## Before launch: confirm with the client

- [ ] **Address**: Google Maps says `#18/1/55`; their brochure and signboard say `18/55`. Pick one and use it **exactly the same** on the website, the Google Business Profile and directories (Justdial, Sulekha, magicpin, WedMeGood).
- [ ] **Opening hours**: currently `Mon–Sun 10 AM – 9 PM` (Google only shows "closes 9 PM"). Edit `site.hours`.
- [ ] **WhatsApp number**: currently 99161 41338. Edit `site.whatsapp`.
- [ ] **Domain**: `siricolourlab.com` is printed on their materials but doesn't load. Check who owns it and renew it, or buy it.
- [ ] **Social links** (Instagram / YouTube / Facebook) → `site.social`. They're added to schema automatically.
- [ ] Pre-wedding couple sets (3–4 couples × 25–30 photos), YouTube film links, and photos of corporate/school shoots, mugs, T-shirts and acrylic prints.

## Launch checklist

1. Deploy (Vercel recommended). Set `NEXT_PUBLIC_SITE_URL=https://www.siricolourlab.com`.
2. **Google Search Console**: add the domain property, paste the code into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, submit `/sitemap.xml`.
3. **Bing Webmaster Tools**: import from Search Console (`NEXT_PUBLIC_BING_SITE_VERIFICATION`).
4. **Google Business Profile**: add the website URL, use primary category "Photo lab" or "Photographer" plus secondary categories (Photography studio, Wedding photographer, Photo shop, Printing service), add services, upload 20+ real photos and post weekly.
5. Test with Google's Rich Results Test and PageSpeed Insights.
6. Make the NAP (Name, Address, Phone) identical on every directory listing.

## Not built yet (phase 2)

- **Admin panel** for the client to upload photos. The gallery data is already isolated in `src/data/gallery.ts`, so a CMS can replace it without touching the pages.
- **Online shop**: product pages, cart, Razorpay checkout and order management in the admin panel.

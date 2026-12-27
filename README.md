# Siri Colour Lab website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · static, SEO-first · owner admin panel at `/admin` (Neon + Cloudinary).

```bash
npm install
npm run dev      # http://localhost:3000  (admin: /admin)
npm run lint     # eslint
npm run typecheck
npm run build    # production build (all pages pre-rendered)
```

## Where things live

| What | File |
|---|---|
| Brand, founders, map links, nav | `src/data/site.ts` |
| Shop details (phones, WhatsApp, email, address, hours, rating, social): **edited by the owners in `/admin`**. Starting values + helpers | `src/lib/shop.ts` |
| All 10 services: copy, SEO titles/descriptions, keywords, FAQs, images | `src/data/services.ts` |
| Gallery: **edited by the owners in `/admin`**. `src/data/gallery.ts` is only the starting set copied into the database once | `src/data/gallery.ts` |
| Admin panel (screens, server actions, upload route) | `src/app/admin/` |
| Database, login, photo storage (server only) | `src/server/` |
| Blog posts (initial SEO articles) | `src/data/blog.ts` |
| Design tokens, custom classes, animations | `src/app/globals.css` |
| Shared UI (container, pill label, pill link, buttons, glass icon) | `src/components/ui.tsx` |
| Header (transparent → floating pill, services dropdown, phone menu) | `src/components/Header.tsx` |
| Public pages (all inside the `(site)` route group) | `src/app/(site)/` |
| Home sections (hero, carousel, sliders, marquees, FAQ, stack, reels) | `src/app/(site)/page.tsx` + `src/components/*` |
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

## Admin panel (`/admin`)

A simple, phone-friendly panel for Shylaja and Pradeep. Each owner has their own email + password and stays signed in for 30 days.

- **Gallery photos**: create / rename / reorder / delete collections; add many photos at once (shrunk in the browser, then stored on Cloudinary as WebP with a blur preview); reorder; describe a photo (its alt text for Google); delete.
- **Shop details**: phone numbers (first one = every “Call” button), WhatsApp, email, address, opening hours, Google rating, social links. Saved changes update every page and the LocalBusiness schema within seconds.
- **Account**: change password; add / remove a person; set a new password for the other owner if they forget theirs. Five wrong passwords lock that login for 10 minutes.

Public pages stay pre-rendered (fast). Saving in the panel refreshes just the affected pages. If the database is unreachable, already-built pages keep working. A page that has to be rebuilt during an outage uses the starting details and corrects itself within an hour.

### Setting it up (once, before handover)

1. **Neon** (database, free tier is plenty): Vercel → project → Storage → add **Neon**. This sets `DATABASE_URL` automatically. Tables are created on first use and the current gallery is copied in. The database is in Singapore, and `vercel.json` runs the site's server there too (`sin1`), so keep the two together.
2. **Cloudinary** (photos, free tier: 25 GB): create an account in the client's name → Settings → API Keys → copy the *API environment variable* into `CLOUDINARY_URL` (`cloudinary://key:secret@cloud-name`). Photos go into the `siri-colour-lab/gallery` folder.
3. `ADMIN_SESSION_SECRET`: 32+ random characters (`openssl rand -base64 36`).
4. `ADMIN_SETUP_CODE`: any one-time code. The first person to open `/admin` must enter it to create the first login; after that it is never asked again.
5. Redeploy, open `https://www.siricolourlab.com/admin`, create the first owner's login, then add the second owner from **Account**.

All four are listed in `.env.example`. Without them the panel shows a friendly "almost ready" checklist and the website keeps working.

### Test mode on your computer

`npm run dev` with no `DATABASE_URL` / `CLOUDINARY_URL` uses a local database in `.data/` and saves photos to `public/uploads/` (both git-ignored), so the whole panel can be tried without any accounts. A yellow banner shows while in test mode. Delete `.data/` to start fresh.

## Before launch: confirm with the client

- [ ] **Address**: Google Maps says `#18/1/55`; their brochure and signboard say `18/55`. Pick one and use it **exactly the same** on the website (`/admin` → Shop details), the Google Business Profile and directories (Justdial, Sulekha, magicpin, WedMeGood).
- [ ] **Opening hours**: currently `Mon–Sun 10 AM – 9 PM` (Google only shows "closes 9 PM"). The owners can fix this in `/admin` → Shop details.
- [ ] **WhatsApp number**: currently 99161 41338. Editable in `/admin` → Shop details.
- [ ] **Domain**: `siricolourlab.com` is registered at GoDaddy but only shows a parking page (checked 25 Dec 2026). Confirm the owners hold that GoDaddy account, then point it at Vercel.
- [ ] **Social links** (Instagram / YouTube / Facebook): the owners paste them in `/admin` → Shop details. They're added to schema automatically.
- [ ] Pre-wedding couple sets (3–4 couples × 25–30 photos), YouTube film links, and photos of corporate/school shoots, mugs, T-shirts and acrylic prints.

## Launch checklist

1. Deploy (Vercel recommended). Set `NEXT_PUBLIC_SITE_URL=https://www.siricolourlab.com` and the four admin variables above.
2. **Google Search Console**: add the domain property, paste the code into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, submit `/sitemap.xml`.
3. **Bing Webmaster Tools**: import from Search Console (`NEXT_PUBLIC_BING_SITE_VERIFICATION`).
4. **Google Business Profile**: add the website URL, use primary category "Photo lab" or "Photographer" plus secondary categories (Photography studio, Wedding photographer, Photo shop, Printing service), add services, upload 20+ real photos and post weekly.
5. Test with Google's Rich Results Test and PageSpeed Insights.
6. Make the NAP (Name, Address, Phone) identical on every directory listing.

## Not built yet (phase 2)

- YouTube films and blog posts in the admin panel (both still live in `src/data/`).
- **Online shop**: product pages, cart, Razorpay checkout and order management in the admin panel.

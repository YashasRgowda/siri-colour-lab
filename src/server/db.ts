import "server-only";
import { request } from "node:https";
import { neon, neonConfig } from "@neondatabase/serverless";
import { gallery as starterGallery } from "@/data/gallery";
import { blurOf } from "@/lib/blur";

/**
 * One tiny query helper for the whole admin panel.
 * - Production: Neon Postgres (DATABASE_URL, added by the Neon integration on Vercel).
 * - `npm run dev` without DATABASE_URL: a local Postgres file in .data/ (PGlite), so the
 *   admin panel can be tried on a laptop before any account exists.
 * Tables are created, and the gallery is filled with the current photos, on first use.
 */

type Row = Record<string, unknown>;
type Runner = (text: string, params?: unknown[]) => Promise<Row[]>;

const g = globalThis as unknown as { __siriDb?: Promise<Runner> };

export function dbMode(): "neon" | "local" | "missing" {
  if (process.env.DATABASE_URL) return "neon";
  if (process.env.NODE_ENV === "development") return "local";
  return "missing";
}

/**
 * How Neon's driver talks to the database. Next.js remembers answers to the built-in fetch() (even
 * across deployments), which could put an old phone number back on the site. This skips that memory,
 * so every page rebuild reads what the owners last saved.
 */
function freshFetch(url: string | URL, init: { method?: string; headers?: Record<string, string>; body?: string }) {
  return new Promise<Response>((resolve, reject) => {
    const req = request(url, { method: init.method ?? "POST", headers: init.headers, timeout: 15000 }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (c: Buffer) => chunks.push(c));
      res.on("end", () => resolve(new Response(Buffer.concat(chunks), { status: res.statusCode })));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error("The database took too long to answer.")));
    req.on("error", reject);
    req.end(init.body);
  });
}

async function connect(): Promise<Runner> {
  const mode = dbMode();
  if (mode === "neon") {
    neonConfig.fetchFunction = freshFetch;
    const sql = neon(process.env.DATABASE_URL!);
    return (text, params = []) => sql.query(text, params) as Promise<Row[]>;
  }
  if (mode === "local") {
    const { PGlite } = await import("@electric-sql/pglite");
    const { mkdir } = await import("node:fs/promises");
    await mkdir("./.data", { recursive: true });
    const db = new PGlite("./.data/pglite");
    await db.waitReady;
    return async (text, params = []) => (await db.query<Row>(text, params)).rows;
  }
  throw new Error("Database not connected: set DATABASE_URL (add the Neon integration in Vercel).");
}

/** Safe to repeat: every step is "only if it isn't there yet". */
async function init(): Promise<Runner> {
  const run = await connect();
  for (let attempt = 1; ; attempt++) {
    try {
      for (const stmt of SCHEMA) await run(stmt);
      await seed(run);
      return run;
    } catch (err) {
      // Two pages creating the same table at once, or the database still waking up: wait a moment, try again.
      if (attempt >= 4) throw err;
      await new Promise((r) => setTimeout(r, attempt * 400));
    }
  }
}

/** Runs one SQL statement with $1, $2… parameters and returns the rows. */
export async function query<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  if (!g.__siriDb) {
    g.__siriDb = init();
    g.__siriDb.catch(() => {
      g.__siriDb = undefined; // try again on the next request
    });
  }
  const run = await g.__siriDb;
  return (await run(text, params)) as T[];
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    failed_logins INT NOT NULL DEFAULT 0,
    locked_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS collections (
    id SERIAL PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    position INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS photos (
    id SERIAL PRIMARY KEY,
    collection_id INT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
    src TEXT NOT NULL,
    public_id TEXT,
    alt TEXT NOT NULL DEFAULT '',
    w INT NOT NULL,
    h INT NOT NULL,
    blur TEXT,
    position INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS photos_collection_idx ON photos (collection_id, position)`,
];

/**
 * First run only: copy today's gallery (src/data/gallery.ts) into the database.
 * It is ONE statement on purpose: it either copies everything or nothing, and when several pages
 * are being built at the same moment the others wait for it, so nobody ever sees half a gallery.
 */
async function seed(run: Runner) {
  const starter = starterGallery.map((c, position) => ({
    slug: c.slug,
    name: c.name,
    description: c.description,
    position,
    photos: c.photos.map((p, i) => ({ src: p.src, alt: p.alt, w: p.w, h: p.h, blur: blurOf(p.src) ?? null, position: i })),
  }));
  await run(
    `WITH claim AS (
       INSERT INTO settings (key, value) VALUES ('gallery_seeded', 'true') ON CONFLICT (key) DO NOTHING RETURNING key
     ), src AS (
       SELECT c.* FROM jsonb_to_recordset($1::jsonb) AS c(slug text, name text, description text, position int, photos jsonb)
       WHERE EXISTS (SELECT 1 FROM claim)
     ), cols AS (
       INSERT INTO collections (slug, name, description, position)
       SELECT slug, name, description, position FROM src RETURNING id, slug
     )
     INSERT INTO photos (collection_id, src, alt, w, h, blur, position)
     SELECT cols.id, p.src, p.alt, p.w, p.h, p.blur, p.position
     FROM src JOIN cols ON cols.slug = src.slug
     CROSS JOIN LATERAL jsonb_to_recordset(src.photos) AS p(src text, alt text, w int, h int, blur text, position int)`,
    [JSON.stringify(starter)],
  );
}

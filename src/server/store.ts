import "server-only";
import { query } from "./db";
import { normaliseShop, type Shop } from "@/lib/shop";

/* ───────────── Shop details ───────────── */

export async function readShop(): Promise<{ shop: Shop; updatedAt: string | null; updatedBy: string | null }> {
  const [row] = await query<{ value: unknown; updated_at: Date; updated_by: string | null }>(
    `SELECT value, updated_at, updated_by FROM settings WHERE key = 'shop'`,
  );
  return { shop: normaliseShop(row?.value), updatedAt: row ? new Date(row.updated_at).toISOString() : null, updatedBy: row?.updated_by ?? null };
}

export async function writeShop(shop: Shop, by: string) {
  await query(
    `INSERT INTO settings (key, value, updated_at, updated_by) VALUES ('shop', $1::jsonb, now(), $2)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now(), updated_by = EXCLUDED.updated_by`,
    [JSON.stringify(shop), by],
  );
}

/* ───────────── Gallery ───────────── */

export type DbPhoto = { id: number; collectionId: number; src: string; publicId: string | null; alt: string; w: number; h: number; blur: string | null };
export type DbCollection = { id: number; slug: string; name: string; description: string; photos: DbPhoto[] };

type PhotoRow = { id: number; collection_id: number; src: string; public_id: string | null; alt: string; w: number; h: number; blur: string | null };
const toPhoto = (r: PhotoRow): DbPhoto => ({ id: r.id, collectionId: r.collection_id, src: r.src, publicId: r.public_id, alt: r.alt, w: r.w, h: r.h, blur: r.blur });

export async function listCollections(): Promise<DbCollection[]> {
  const cols = await query<{ id: number; slug: string; name: string; description: string }>(
    `SELECT id, slug, name, description FROM collections ORDER BY position, id`,
  );
  const photos = await query<PhotoRow>(`SELECT id, collection_id, src, public_id, alt, w, h, blur FROM photos ORDER BY position, id`);
  return cols.map((c) => ({ ...c, photos: photos.filter((p) => p.collection_id === c.id).map(toPhoto) }));
}

export async function getCollection(id: number) {
  const [c] = await query<{ id: number; slug: string; name: string; description: string }>(
    `SELECT id, slug, name, description FROM collections WHERE id = $1`,
    [id],
  );
  if (!c) return null;
  const photos = await query<PhotoRow>(
    `SELECT id, collection_id, src, public_id, alt, w, h, blur FROM photos WHERE collection_id = $1 ORDER BY position, id`,
    [id],
  );
  return { ...c, photos: photos.map(toPhoto) } as DbCollection;
}

function slugify(name: string) {
  return (
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "collection"
  );
}

export async function createCollection(name: string, description: string) {
  const base = slugify(name);
  const taken = new Set((await query<{ slug: string }>(`SELECT slug FROM collections WHERE slug LIKE $1`, [`${base}%`])).map((r) => r.slug));
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  const [row] = await query<{ id: number }>(
    `INSERT INTO collections (slug, name, description, position)
     VALUES ($1, $2, $3, (SELECT COALESCE(MAX(position), -1) + 1 FROM collections)) RETURNING id`,
    [slug, name, description],
  );
  return row.id;
}

export async function updateCollection(id: number, name: string, description: string) {
  await query(`UPDATE collections SET name = $2, description = $3 WHERE id = $1`, [id, name, description]);
}

/** Deletes the collection and returns its photos, so the files can be removed too. */
export async function deleteCollection(id: number) {
  const photos = await query<PhotoRow>(`SELECT id, collection_id, src, public_id, alt, w, h, blur FROM photos WHERE collection_id = $1`, [id]);
  await query(`DELETE FROM collections WHERE id = $1`, [id]);
  return photos.map(toPhoto);
}

export async function setCollectionOrder(ids: number[]) {
  await query(
    `UPDATE collections SET position = o.pos FROM (SELECT unnest($1::int[]) AS id, generate_series(0, cardinality($1::int[]) - 1) AS pos) o WHERE collections.id = o.id`,
    [ids],
  );
}

export async function addPhoto(p: Omit<DbPhoto, "id">) {
  const [row] = await query<PhotoRow>(
    `INSERT INTO photos (collection_id, src, public_id, alt, w, h, blur, position)
     VALUES ($1, $2, $3, $4, $5, $6, $7, (SELECT COALESCE(MAX(position), -1) + 1 FROM photos WHERE collection_id = $1))
     RETURNING id, collection_id, src, public_id, alt, w, h, blur`,
    [p.collectionId, p.src, p.publicId, p.alt, p.w, p.h, p.blur],
  );
  return toPhoto(row);
}

export async function updatePhotoAlt(id: number, alt: string) {
  await query(`UPDATE photos SET alt = $2 WHERE id = $1`, [id, alt]);
}

export async function deletePhoto(id: number) {
  const [row] = await query<PhotoRow>(`DELETE FROM photos WHERE id = $1 RETURNING id, collection_id, src, public_id, alt, w, h, blur`, [id]);
  return row ? toPhoto(row) : null;
}

export async function setPhotoOrder(collectionId: number, ids: number[]) {
  await query(
    `UPDATE photos SET position = o.pos FROM (SELECT unnest($2::int[]) AS id, generate_series(0, cardinality($2::int[]) - 1) AS pos) o
     WHERE photos.id = o.id AND photos.collection_id = $1`,
    [collectionId, ids],
  );
}

/* ───────────── Admin people ───────────── */

export type Admin = { id: number; name: string; email: string; passwordHash: string; failedLogins: number; lockedUntil: Date | null };
type AdminRow = { id: number; name: string; email: string; password_hash: string; failed_logins: number; locked_until: Date | null };
const toAdmin = (r: AdminRow): Admin => ({
  id: r.id,
  name: r.name,
  email: r.email,
  passwordHash: r.password_hash,
  failedLogins: r.failed_logins,
  lockedUntil: r.locked_until ? new Date(r.locked_until) : null,
});

export async function countAdmins() {
  const [r] = await query<{ n: number | string }>(`SELECT COUNT(*) AS n FROM admins`);
  return Number(r.n);
}

export async function findAdminByEmail(email: string) {
  const [r] = await query<AdminRow>(`SELECT * FROM admins WHERE email = $1`, [email.trim().toLowerCase()]);
  return r ? toAdmin(r) : null;
}

export async function findAdminById(id: number) {
  const [r] = await query<AdminRow>(`SELECT * FROM admins WHERE id = $1`, [id]);
  return r ? toAdmin(r) : null;
}

export async function listAdmins() {
  return (await query<AdminRow>(`SELECT * FROM admins ORDER BY id`)).map(toAdmin);
}

export async function createAdmin(name: string, email: string, passwordHash: string) {
  const [r] = await query<AdminRow>(
    `INSERT INTO admins (name, email, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING *`,
    [name.trim(), email.trim().toLowerCase(), passwordHash],
  );
  return r ? toAdmin(r) : null;
}

export async function setAdminPassword(id: number, passwordHash: string) {
  await query(`UPDATE admins SET password_hash = $2, failed_logins = 0, locked_until = NULL WHERE id = $1`, [id, passwordHash]);
}

export async function deleteAdmin(id: number) {
  await query(`DELETE FROM admins WHERE id = $1`, [id]);
}

/** After 5 wrong passwords in a row, that login is paused for 10 minutes. */
export async function recordFailedLogin(id: number) {
  await query(
    `UPDATE admins SET failed_logins = CASE WHEN failed_logins + 1 >= 5 THEN 0 ELSE failed_logins + 1 END,
       locked_until = CASE WHEN failed_logins + 1 >= 5 THEN now() + interval '10 minutes' ELSE locked_until END
     WHERE id = $1`,
    [id],
  );
}

export async function clearFailedLogins(id: number) {
  await query(`UPDATE admins SET failed_logins = 0, locked_until = NULL WHERE id = $1`, [id]);
}

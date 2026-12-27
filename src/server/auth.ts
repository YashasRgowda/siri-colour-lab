import "server-only";
import { createHmac, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findAdminById, type Admin } from "./store";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const COOKIE = "siri_admin";
const DAYS_SIGNED_IN = 30;

/* ── Passwords: salted scrypt, stored as "scrypt$salt$hash" ── */

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export async function checkPassword(password: string, stored: string) {
  const [kind, salt, hash] = stored.split("$");
  if (kind !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64");
  const actual = await scrypt(password, Buffer.from(salt, "base64"), expected.length);
  return timingSafeEqual(actual, expected);
}

export function passwordProblem(password: string) {
  if (password.length < 8) return "Please use at least 8 characters.";
  if (password.length > 200) return "That password is too long.";
  return null;
}

/* ── Session cookie: "<id>.<expiry>.<signature>" ── */

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === "development") return "local-dev-only-secret-change-me-in-production";
  throw new Error("ADMIN_SESSION_SECRET is missing (or shorter than 32 characters).");
}

export function sessionSecretReady() {
  try {
    secret();
    return true;
  } catch {
    return false;
  }
}

/** Signing includes part of the password hash, so changing a password signs out every other device. */
function sign(id: number, exp: number, passwordHash: string) {
  return createHmac("sha256", secret()).update(`${id}.${exp}.${passwordHash.slice(-24)}`).digest("base64url");
}

export async function startSession(admin: Admin) {
  const exp = Math.floor(Date.now() / 1000) + DAYS_SIGNED_IN * 86400;
  (await cookies()).set(COOKIE, `${admin.id}.${exp}.${sign(admin.id, exp, admin.passwordHash)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DAYS_SIGNED_IN * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in owner, or null. */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [idStr, expStr, sig] = raw.split(".");
  const id = Number(idStr);
  const exp = Number(expStr);
  if (!id || !exp || !sig || exp < Date.now() / 1000) return null;
  try {
    const admin = await findAdminById(id);
    if (!admin) return null;
    const good = Buffer.from(sign(id, exp, admin.passwordHash));
    const given = Buffer.from(sig);
    return good.length === given.length && timingSafeEqual(good, given) ? admin : null;
  } catch {
    return null;
  }
});

/** For admin pages: sends visitors who aren't signed in to the login screen. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

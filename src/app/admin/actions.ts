"use server";

import { refresh, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, hashPassword, passwordProblem, requireAdmin, startSession } from "@/server/auth";
import { removePhotoFile } from "@/server/photos";
import * as db from "@/server/store";
import { normaliseShop, validateShop, type Shop } from "@/lib/shop";

export type FormState = { error?: string; ok?: string } | null;

const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Every public page shows shop details; only the gallery page shows photos. */
const refreshGallery = () => {
  revalidatePath("/gallery");
  refresh();
};

/* ───────────── Signing in ───────────── */

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and password." };

  const admin = await db.findAdminByEmail(email);
  if (admin?.lockedUntil && admin.lockedUntil > new Date()) {
    return { error: "Too many wrong tries. Please wait 10 minutes, then try again." };
  }
  if (!admin || !(await checkPassword(password, admin.passwordHash))) {
    if (admin) await db.recordFailedLogin(admin.id);
    await pause(700);
    return { error: "That email and password don't match. Please try again." };
  }
  await db.clearFailedLogins(admin.id);
  await startSession(admin);
  redirect("/admin");
}

export async function setupAction(_: FormState, fd: FormData): Promise<FormState> {
  if ((await db.countAdmins()) > 0) return { error: "The first login already exists. Please sign in instead." };
  const needed = process.env.ADMIN_SETUP_CODE;
  if (!needed && process.env.NODE_ENV === "production") return { error: "Setup is locked. Ask your web developer to set ADMIN_SETUP_CODE." };
  if (needed && text(fd, "code") !== needed) {
    await pause(700);
    return { error: "That setup code is not right." };
  }
  const name = text(fd, "name");
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!name) return { error: "Please enter your name." };
  if (!isEmail(email)) return { error: "Please enter a valid email address." };
  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  if (password !== String(fd.get("confirm") ?? "")) return { error: "The two passwords are not the same." };

  const admin = await db.createAdmin(name, email, await hashPassword(password));
  if (!admin) return { error: "That email is already in use." };
  await startSession(admin);
  redirect("/admin");
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}

/* ───────────── Photo collections ───────────── */

export async function createCollectionAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const name = text(fd, "name").slice(0, 60);
  const description = text(fd, "description").slice(0, 140);
  if (!name) return { error: "Please give the collection a name." };
  const id = await db.createCollection(name, description);
  revalidatePath("/gallery");
  redirect(`/admin/photos/${id}`);
}

export async function saveCollectionAction(id: number, _: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const name = text(fd, "name").slice(0, 60);
  const description = text(fd, "description").slice(0, 140);
  if (!name) return { error: "The name can't be empty." };
  await db.updateCollection(id, name, description);
  refreshGallery();
  return { ok: "Saved" };
}

export async function deleteCollectionAction(id: number) {
  await requireAdmin();
  const photos = await db.deleteCollection(id);
  await Promise.all(photos.map((p) => removePhotoFile(p.publicId)));
  revalidatePath("/gallery");
  redirect("/admin/photos");
}

export async function setCollectionOrderAction(ids: number[]) {
  await requireAdmin();
  await db.setCollectionOrder(ids.map(Number).filter(Boolean));
  refreshGallery();
}

/* ───────────── Photos ───────────── */

export async function savePhotoAltAction(id: number, alt: string) {
  await requireAdmin();
  await db.updatePhotoAlt(id, alt.trim().slice(0, 160));
  refreshGallery();
}

export async function deletePhotoAction(id: number) {
  await requireAdmin();
  const photo = await db.deletePhoto(id);
  if (photo) await removePhotoFile(photo.publicId);
  refreshGallery();
}

export async function setPhotoOrderAction(collectionId: number, ids: number[]) {
  await requireAdmin();
  await db.setPhotoOrder(collectionId, ids.map(Number).filter(Boolean));
  refreshGallery();
}

/* ───────────── Shop details ───────────── */

export async function saveShopAction(input: Shop): Promise<{ ok: boolean; errors?: Record<string, string> }> {
  const admin = await requireAdmin();
  const shop = normaliseShop(input);
  shop.phones = shop.phones.filter((p) => p.number.trim());
  const errors = validateShop(shop);
  if (Object.keys(errors).length) return { ok: false, errors };
  await db.writeShop(shop, admin.name);
  revalidatePath("/", "layout"); // phones, hours and address appear on every page
  refresh();
  return { ok: true };
}

/* ───────────── Account & people ───────────── */

export async function changePasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("password") ?? "");
  if (!(await checkPassword(current, admin.passwordHash))) return { error: "Your current password is not right." };
  const problem = passwordProblem(next);
  if (problem) return { error: problem };
  if (next !== String(fd.get("confirm") ?? "")) return { error: "The two new passwords are not the same." };
  await db.setAdminPassword(admin.id, await hashPassword(next));
  const fresh = await db.findAdminById(admin.id);
  if (fresh) await startSession(fresh); // stay signed in here; other devices are signed out
  return { ok: "Password changed. Other phones and computers have been signed out." };
}

export async function addPersonAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const name = text(fd, "name");
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!name) return { error: "Please enter their name." };
  if (!isEmail(email)) return { error: "Please enter a valid email address." };
  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  const created = await db.createAdmin(name, email, await hashPassword(password));
  if (!created) return { error: "Someone already uses that email." };
  refresh();
  return { ok: `${name} can now sign in. Share the password with them in person, and ask them to change it.` };
}

/** For when the other owner forgets their password. */
export async function resetPersonPasswordAction(id: number, _: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  if (admin.id === id) return { error: "To change your own password, use the form above." };
  const person = await db.findAdminById(id);
  if (!person) return { error: "This person no longer exists." };
  const password = String(fd.get("password") ?? "");
  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  await db.setAdminPassword(id, await hashPassword(password));
  return { ok: `New password set for ${person.name}. Tell it to them in person.` };
}

export async function removePersonAction(id: number) {
  const admin = await requireAdmin();
  if (admin.id === id) return;
  await db.deleteAdmin(id);
  refresh();
}

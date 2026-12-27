import "server-only";
import { sessionSecretReady } from "./auth";
import { dbMode } from "./db";
import { photoMode } from "./photos";

/** Is the admin panel connected to its database, photo storage and login secret? */
export function setupStatus() {
  const db = dbMode();
  const photos = photoMode();
  const secret = sessionSecretReady();
  return { db, photos, secret, ready: db !== "missing" && secret, local: db === "local" || photos === "local" };
}

import crypto from "node:crypto";
import { cookies } from "next/headers";
import { findUserById } from "@/lib/db";

const SECRET = process.env.SESSION_SECRET || "dev-only-secret-change-me";
const WEEK = 7 * 24 * 60 * 60;

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const test = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), test);
}

const sign = (value) => crypto.createHmac("sha256", SECRET).update(value).digest("base64url");

export async function createSession(userId) {
  const payload = `${userId}.${Date.now() + WEEK * 1000}`;
  (await cookies()).set("session", `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: WEEK,
  });
}

export async function destroySession() {
  (await cookies()).delete("session");
}

// Returns { id, name, email } for a valid session, otherwise null.
export async function getSession() {
  const raw = (await cookies()).get("session")?.value;
  if (!raw) return null;
  const [id, exp, sig = ""] = raw.split(".");
  const expected = sign(`${id}.${exp}`);
  const ok =
    sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)) &&
    Date.now() < Number(exp);
  if (!ok) return null;
  const user = findUserById(id);
  return user ? { id: user.id, name: user.name, email: user.email } : null;
}

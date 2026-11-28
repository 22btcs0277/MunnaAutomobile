"use server";
import crypto from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addRequest, addUser, findUserByEmail } from "@/lib/db";
import { createSession, destroySession, getSession, hashPassword, verifyPassword } from "@/lib/auth";

const clean = (v) => String(v ?? "").trim();

// Used with useActionState: receives (previousState, formData) and returns the new state.
export async function signup(_prev, formData) {
  const name = clean(formData.get("name"));
  const email = clean(formData.get("email")).toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name) return { error: "Enter your name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email address." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (findUserByEmail(email)) return { error: "An account with this email already exists. Log in instead." };

  const user = { id: crypto.randomUUID(), name, email, password: hashPassword(password), createdAt: Date.now() };
  addUser(user);
  await createSession(user.id);
  redirect("/dashboard");
}

export async function login(_prev, formData) {
  const email = clean(formData.get("email")).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const user = findUserByEmail(email);

  if (!user || !verifyPassword(password, user.password)) {
    return { error: "Email or password is incorrect." };
  }
  await createSession(user.id);
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function requestService(formData) {
  const user = await getSession();
  if (!user) redirect("/login");

  const city = clean(formData.get("city"));
  const vehicle = clean(formData.get("vehicle"));
  const date = clean(formData.get("date"));
  if (!city || !vehicle || !date) return;

  addRequest({
    id: crypto.randomUUID(),
    userId: user.id,
    city,
    vehicle,
    date,
    notes: clean(formData.get("notes")),
    createdAt: Date.now(),
  });
  revalidatePath("/dashboard");
}

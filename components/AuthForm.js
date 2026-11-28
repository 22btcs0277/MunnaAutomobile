"use client";
// Client Component: useActionState shows server-side validation errors without a page reload.
import Link from "next/link";
import { useActionState } from "react";
import { login, signup } from "@/lib/actions";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState(isSignup ? signup : login, {});

  return (
    <form action={action} className="panel form">
      {isSignup && (
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          minLength={isSignup ? 8 : undefined}
          required
        />
      </label>
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      <button className="btn" disabled={pending}>
        {pending ? "Please wait..." : isSignup ? "Create account" : "Log in"}
      </button>
      <p className="muted">
        {isSignup ? (
          <>Already have an account? <Link href="/login">Log in</Link></>
        ) : (
          <>New here? <Link href="/signup">Create an account</Link></>
        )}
      </p>
    </form>
  );
}

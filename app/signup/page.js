import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getSession } from "@/lib/auth";

export const metadata = { title: "Sign up" };

export default async function SignupPage() {
  if (await getSession()) redirect("/dashboard");
  return (
    <main className="wrap narrow">
      <h1>Create an account</h1>
      <p className="muted">One account lets you book boom lift service and track your requests.</p>
      <AuthForm mode="signup" />
    </main>
  );
}

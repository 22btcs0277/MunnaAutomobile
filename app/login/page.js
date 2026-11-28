import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getSession } from "@/lib/auth";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  if (await getSession()) redirect("/dashboard");
  return (
    <main className="wrap narrow">
      <h1>Log in</h1>
      <p className="muted">Log in to request a service visit and see your past requests.</p>
      <AuthForm mode="login" />
    </main>
  );
}

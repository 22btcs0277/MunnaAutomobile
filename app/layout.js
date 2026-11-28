import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/company";
import { getSession } from "@/lib/auth";
import { logout } from "@/lib/actions";

const head = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

export const metadata = {
  title: { default: `${company.name} | Boom lift service in India`, template: `%s | ${company.name}` },
  description: company.intro,
};

export default async function RootLayout({ children }) {
  const user = await getSession(); // reads the session cookie on the server

  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <header className="bar">
          <div className="wrap bar-in">
            <Link href="/" className="logo">{company.name}</Link>
            <nav className="nav" aria-label="Main">
              <Link href="/#services">Services</Link>
              <Link href="/#cities">Cities</Link>
              <Link href="/#company">Company</Link>
              {user ? (
                <>
                  <Link href="/dashboard">Dashboard</Link>
                  <form action={logout}><button className="btn ghost">Log out</button></form>
                </>
              ) : (
                <>
                  <Link href="/login">Log in</Link>
                  <Link href="/signup" className="btn">Sign up</Link>
                </>
              )}
            </nav>
          </div>
        </header>
        {children}
        <footer className="deep foot">
          <div className="wrap">
            <strong>{company.name}</strong>
            <p>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>
              {"  "}
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

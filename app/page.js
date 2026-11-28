import Link from "next/link";
import BoomLift from "@/components/BoomLift";
import { company } from "@/lib/company";

export default function Home() {
  return (
    <main>
      <section className="wrap hero">
        <div>
          <h1>{company.tagline}</h1>
          <p className="lead">{company.intro}</p>
          <div className="actions">
            <Link href="/dashboard" className="btn">Request a service visit</Link>
            <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="btn ghost">Call {company.phone}</a>
          </div>
        </div>
        <BoomLift />
      </section>

      <section id="services" className="wrap block">
        <h2>What we service</h2>
        <ul className="services">
          {company.services.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="cities" className="deep block">
        <div className="wrap">
          <h2>Cities we cover</h2>
          <ul className="cities">
            {company.cities.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p>Your city is not listed? Call us. We can often arrange a visit.</p>
        </div>
      </section>

      <section id="company" className="wrap block">
        <h2>Company details</h2>
        <p className="lead">{company.about}</p>
        <dl className="facts">
          <div><dt>Company</dt><dd>{company.name}</dd></div>
          <div><dt>Phone</dt><dd>{company.phone}</dd></div>
          <div><dt>Email</dt><dd>{company.email}</dd></div>
          <div><dt>Address</dt><dd>{company.address}</dd></div>
          <div><dt>Working hours</dt><dd>{company.hours}</dd></div>
        </dl>
      </section>
    </main>
  );
}

import { redirect } from "next/navigation";
import { company } from "@/lib/company";
import { getSession } from "@/lib/auth";
import { getRequestsByUser } from "@/lib/db";
import { requestService } from "@/lib/actions";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const user = await getSession();
  if (!user) redirect("/login"); // route protection: only logged-in users get past this line

  const requests = getRequestsByUser(user.id);

  return (
    <main className="wrap narrow">
      <h1>Hello, {user.name}</h1>
      <p className="muted">Tell us where your boom lift is and when you need a visit.</p>

      <form action={requestService} className="panel form">
        <label>
          City
          <select name="city" required defaultValue="">
            <option value="" disabled>Select a city</option>
            {company.cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Vehicle type
          <select name="vehicle" required defaultValue="">
            <option value="" disabled>Select a type</option>
            {company.vehicleTypes.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" type="date" required />
        </label>
        <label>
          What is the problem or service needed?
          <textarea name="notes" rows={3} />
        </label>
        <button className="btn">Send request</button>
      </form>

      <h2>Your requests</h2>
      {requests.length === 0 ? (
        <p className="muted">No requests yet. Your first one will appear here.</p>
      ) : (
        <ul className="requests">
          {requests.map((r) => (
            <li key={r.id}>
              <strong>{r.vehicle}</strong> in {r.city}
              <span className="muted">Preferred date: {r.date}</span>
              {r.notes && <span>{r.notes}</span>}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

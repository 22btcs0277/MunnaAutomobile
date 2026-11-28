# Munna Automobile: company website (Next.js)

Boom lift vehicle service company site with company details, signup, login, and a protected dashboard where customers request a service visit.

## Run

```bash
npm install
cp .env.example .env.local     # then set SESSION_SECRET (Windows: copy .env.example .env.local)
npm run dev
```

Open http://localhost:3000

## Edit company details

Change `lib/company.js`: name, phone, email, address, working hours, cities and services. Everything on the website reads from this one file.

## File map

| File | Purpose |
|---|---|
| `lib/company.js` | All company content |
| `app/page.js` | Home page: hero, services, cities, company details |
| `app/login/page.js`, `app/signup/page.js` | Auth pages |
| `components/AuthForm.js` | Shared form (Client Component, `useActionState`) |
| `app/dashboard/page.js` | Protected page: request a visit, list past requests |
| `lib/actions.js` | Server Actions: signup, login, logout, requestService |
| `lib/auth.js` | scrypt password hashing and signed-cookie session |
| `lib/db.js` | JSON-file storage in `./data` (created automatically) |
| `components/BoomLift.js` | Hero illustration (SVG) |

## Before going live

- Data is stored in JSON files, which will not work on Vercel. Move `lib/db.js` to MongoDB (you know Mongoose) or any hosted database.
- Set a strong `SESSION_SECRET` in your hosting environment.
- Not included yet: password reset, email verification, admin view for the company to see requests.

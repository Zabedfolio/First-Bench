# First Bench Client (`first-bench-client`)

**First Bench** is a cohort-based course enrollment platform where students reserve seats in limited-capacity courses, pay via SSLCommerz, and instructors & admins manage approvals, courses, users, and payments.

## Roles
- **Student:** Browse/search courses, reserve 30-minute seat holds, pay via SSLCommerz, view enrollments & payments, leave reviews.
- **Instructor:** Create/edit/archive courses, view enrolled students, approve/complete/decline paid enrollments.
- **Admin:** Manage user roles, block/unblock users, audit all payments and platform aggregations.

## Tech Stack
- **Frontend:** Next.js `16.5.3` (App Router, `src/proxy.ts`), React 19, TypeScript, Tailwind CSS v4, TanStack Query, React Hook Form + Zod, Better Auth client, Motion Brew.
- **Backend:** Express, TypeScript, Mongoose (MongoDB Atlas), Better Auth, Zod, Helmet, CORS, Rate Limiting, SSLCommerz.

## Key Design Decisions
- **First-party cookie auth via `/api/*` rewrite:** The browser only calls `/api/*` on the Next.js origin (`next.config.ts` rewrites `/api/:path*` to `API_URL`). Better Auth session cookies (`httpOnly`, `Secure`, `SameSite=Lax`) stay first-party, so login never depends on third-party cookies.
- **Token storage:** Session tokens are stored in `httpOnly`, `Secure`, `SameSite=Lax` cookies managed by Better Auth—never in `localStorage`.

## Live Links & Demo Accounts
- **Client (Vercel):** _Pending deployment_
- **API (Render):** _Pending deployment_
- **Seeded Admin Login:** `admin@firstbench.dev` / `Admin123!` (after running `npm run seed` on `backend/`)

## Setup
1. Copy `.env.example` to `.env.local` and fill in `API_URL` and `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
2. `npm install`
3. `npm run dev`

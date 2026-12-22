# Architecture & Design Decisions (`first-bench-client`)

- **Next.js 16.5.3 exact pin & `proxy.ts`:** Pinned `"next": "16.5.3"` without `^` and using `src/proxy.ts` (replacing legacy `middleware.ts`) as the UX route guard.
- **First-party `/api/*` rewrite:** `next.config.ts` rewrites `/api/:path*` to `API_URL` (Express backend), keeping Better Auth session cookies first-party on the Next.js origin.
- **Icon-only branding:** Using `public/first-bench-icon.svg` for now (skipping `first-bench-logo.svg`).

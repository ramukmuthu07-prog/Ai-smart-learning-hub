# AI Smart Learning Hub — starter foundation

India-first education marketplace for Classes 1–10, with student, teacher, parent and admin portals.

## Included
- Next.js + React + TypeScript starter website
- Responsive landing page describing all four portals
- Teacher membership pricing display (₹299 / ₹599 / ₹999 monthly)
- Prisma mapping for the initial Neon `users`, `user_roles`, teacher, parent and student profile tables
- `/api/health` endpoint to verify the Neon PostgreSQL connection
- `.env.example` (no credentials)

## Local setup
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Put your Neon pooled or direct PostgreSQL connection string in `DATABASE_URL` locally. Keep credentials private; never commit `.env.local`.
4. Run `npm install`.
5. Run `npx prisma generate`.
6. Run `npm run dev` and open `http://localhost:3000`.
7. Open `http://localhost:3000/api/health` to test database connectivity.

## Deployment
Import this project into a Git provider, then import that repository into Vercel. Add `DATABASE_URL` as a Vercel environment variable for Preview and Production, then deploy. Do not place database credentials in frontend code or public environment variables.

## Important scope
This is a starter foundation, not a production-ready marketplace. Authentication, email/phone verification, server-side role authorization, teacher document review, payment webhooks, subscription lifecycle enforcement, audit logging, rate limiting, privacy/consent flows, and database migrations must be implemented and tested before real users or payments are enabled. Do not expose admin routes until server-side authorization is in place.

The Prisma schema maps only the core profile tables from the initial SQL. Add the remaining models and proper migrations as the marketplace modules are implemented. Avoid `prisma db push` against a production database; use reviewed migrations for production.

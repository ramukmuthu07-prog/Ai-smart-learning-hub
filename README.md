# AI Smart Learning Hub

India-first learning and tuition marketplace for Classes 1–10.

## Current foundation
- Next.js 15 / React 19 / TypeScript
- Prisma 6 with the existing Neon PostgreSQL schema
- Public landing page and role-specific registration entry points
- Student, teacher and parent account registration; admin accounts are not publicly self-registered
- Email/password sign-in with hashed passwords and database-backed sessions
- Protected role-aware dashboard foundation
- Student registration is free (₹0); teacher membership plans are displayed separately

## Local setup
1. Install Node.js 20.9 or later.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to your Neon connection string. Never commit secrets.
3. Install packages with `npm ci`.
4. Generate the Prisma client with `npx prisma generate`.
5. Start the app with `npm run dev`.
6. Check the database connection at `/api/health`.

## Important database safety
The application uses the existing Prisma models and maps the legacy `users_new` table so it is represented in the Prisma schema. This project package does not run `prisma db push`, migrations, or any database-changing SQL automatically. Review schema differences before any database change.

## Registration
Public registration is available for Student, Teacher and Parent/Guardian. Admin access must be provisioned separately. Student registration has no fee. Teacher verification and paid membership activation are separate steps; payment processing is not enabled in this foundation.

## Next modules
Doubt Q&A, quizzes, assignments, reminders, tuition discovery/enrolment, parent-child linking, teacher verification workflow, subscriptions/payments and admin operations.

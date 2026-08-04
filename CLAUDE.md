# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Tênis Head — digital catalog landing page for a sneaker store (streetwear/urban style, inspired by artwalk.com.br) with an admin panel. No checkout/payment: the cart builds a formatted WhatsApp message and opens a `wa.me` link; the sale closes on WhatsApp. Full plan and phases: see the plan file referenced in the initial project setup conversation (phased build: mocked layout → DB/API → admin auth → admin CRUD → animation polish → deploy).

## Commands

- `npm run dev` — start dev server (Turbopack, default since Next 16)
- `npm run build` / `npm run start` — production build / serve
- `npm run lint` — ESLint
- `npx prisma migrate dev` — apply schema changes to the DB (once `DATABASE_URL` is set in `.env`)
- `npx prisma studio` — browse DB data
- `npx shadcn@latest add <component>` — add a shadcn/ui component

## Stack

Next.js 16 (App Router) + TypeScript, Tailwind CSS v4, shadcn/ui (admin UI), Zustand (cart state), Prisma 7 + Supabase Postgres, Supabase Storage (images), NextAuth v5 / Auth.js beta (admin login), Framer Motion (scroll reveal).

## Version-specific gotchas (do not use Next.js 14/15 muscle memory)

This repo runs **Next.js 16.2.10** and **Prisma 7**, both newer than typical training data. Confirmed differences from older conventions — re-verify against `node_modules/next/dist/docs/` (or `node_modules/prisma/...`) before assuming otherwise:

- **`proxy.ts`, not `middleware.ts`.** Middleware was renamed to Proxy in Next 16 (same mechanics, file at project root, exported fn can be named `proxy` or default-exported). Used only for **optimistic** checks (e.g. redirect unauthenticated users away from `/admin` based on a cookie flag) — never put real session/DB verification there.
- **Real auth belongs in a Data Access Layer.** Wrap a `verifySession()` (or similar) helper in `React.cache` and call it from Server Components, Server Actions, and Route Handlers that touch `/admin` data or mutations. The proxy redirect is a UX shortcut, not the security boundary.
- **Cache Components (`use cache`) is opt-in**, gated by `cacheComponents: true` in `next.config.ts`. This project does **not** enable it — `fetch()`/Prisma calls behave like Next 15: dynamic by default, no implicit caching. Don't reach for `use cache` or assume PPR-by-default behavior.
- **`cookies()`, `headers()`, route `params`, and `searchParams` are all async** — must `await` them (carried over from Next 15).
- **Server Actions run one at a time per client** — don't fire multiple actions in parallel from the client (e.g. `Promise.all` of two `"use server"` calls); do the parallel work inside a single action or a Route Handler instead.
- **Server Action body size defaults to 1MB** — raise `serverActions.bodySizeLimit` in `next.config.ts` before wiring the product-image upload flow in the admin.
- **Turbopack is the default bundler** for both `next dev` and `next build`; no flag needed.
- **Prisma config lives in `prisma.config.ts`** (not a `url` in the `datasource` block of `schema.prisma`) — `DATABASE_URL` is read from `.env` via `dotenv/config` in that file.
- **Prisma client generator is `"prisma-client"`** (not the old `prisma-client-js`), generating an ESM client into `lib/generated/prisma` (already gitignored). Import the client from that generated path, not `@prisma/client`, once models exist.

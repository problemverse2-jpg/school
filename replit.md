# OCSE Pal Website

A marketing website for Orchids Central School of Excellence — Pal Campus, Jodhpur. Captures admission enquiries and provides an AI FAQ chat widget for parents.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/ocse-website/src/config/site.ts` — single source of truth for all business info (name, phone, address, fees, FAQs, facilities)
- `artifacts/ocse-website/src/` — React + Vite frontend (pages in `src/pages/`, layout in `src/components/layout/`)
- `artifacts/api-server/src/routes/enquiry.ts` — admission enquiry relay endpoint
- `artifacts/api-server/src/routes/chat.ts` — AI FAQ chat endpoint (rule-based fallback + optional OpenAI)
- `lib/api-spec/openapi.yaml` — API contract (enquiry + chat endpoints)
- `artifacts/ocse-website/public/ocse-logo.png` — downloaded OCSE group logo

## Architecture decisions

- **Tier A (lead-capture only):** No admin login, no persisted booking data. Every enquiry routes to email/WhatsApp relay (placeholders in `enquiry.ts`).
- **URL-override system:** `site.ts` reads query params (`?name=...&phone=...`) for easy multi-campus reuse, always renders canonical tag without params.
- **AI chat grounded in `site.ts`:** Backend chat route uses rule-based FAQ matcher by default; upgrades to GPT-4o-mini if `OPENAI_API_KEY` is set. Key is never exposed client-side.
- **Light mode only:** No dark mode — school audience responds better to warm/bright UI.

## Product

- 8-page responsive marketing site: Home, About, Academics, Admissions, Faculty, Facilities, Gallery, Contact + 404
- Admission enquiry form with honeypot spam protection
- AI FAQ chat widget (desktop, bottom-right)
- Floating Call + WhatsApp buttons (mobile)
- All content editable via `site.ts` — no hardcoded business info in components

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

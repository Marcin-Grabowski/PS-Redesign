# App

Next.js + shadcn/ui app for the Publishing School website. Pages so far: home (`app/page.tsx`) and contact (`app/kontakt/`). Read `AGENTS.md` in this folder before changing code: this Next.js version has breaking changes.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
```

## Structure

| Path | What it is |
|---|---|
| `app/` | Routes (App Router), `globals.css` with the design tokens |
| `components/ui/` | shadcn components — Figma component descriptions point here (`app/components/ui/<file>`), so keep the path |
| `components/` | Site sections: header, footer, contact form |
| `lib/` | Data and helpers: courses, contact details, `utils.ts` |
| `public/img/` | Images |

Project context, rules and decisions: the repo root `AGENTS.md`, `PRODUCT.md` and `docs/README.md`.

## Adding components

```bash
npx shadcn@latest add button
```

This places the component in `components/ui/`. Import it as `import { Button } from "@/components/ui/button";`.

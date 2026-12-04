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
| `app/` | Routes (App Router), `globals.css` and generated `tokens.css`; `ui-preview/` = test-only component preview |
| `components/ui/` | shadcn components — Figma component descriptions point here (`app/components/ui/<file>`), so keep the path |
| `components/icons/` | Material Symbols data (generated) and `Icon` |
| `components/layout/` | `Section`, `Container`, `SectionHeader` |
| `components/` | Legacy site sections: header, footer, contact form (replaced in stages 4–5) |
| `lib/` | Data and helpers: courses, contact details, `utils.ts` |
| `public/img/` | Images |

Project context, rules and decisions: the repo root `AGENTS.md`, `PRODUCT.md` and `docs/README.md`.

## Tests and visual QA

```bash
npm run test         # Vitest: units, interactions, source rules, contrast of bound colour pairs
npm run test:e2e     # Playwright at 390/768/1024/1440 on a build with the component preview (also the four old pages)
npm run test:build   # a normal build, a check that /ui-preview is not in it, and that every variant class in the source has CSS
```

### Component preview (`/ui-preview`)

`/ui-preview` shows every UI component, variant and state for visual checks. It exists only in builds made with
`PS_UI_PREVIEW=1` (`next.config.ts` adds the `preview.tsx` page extension); a normal build and the demo never contain it.

```bash
cd app && nvm use                 # Node 24 (app/.nvmrc)
npm ci                            # first time only
npm run dev:preview               # = PS_UI_PREVIEW=1 next dev → http://localhost:3000/ui-preview
```

The same view from a production build (what the tests and the Figma comparison use):

```bash
PS_UI_PREVIEW=1 npm run build && PS_UI_PREVIEW=1 npm run start    # → http://localhost:3000/ui-preview
```

Without the flag (`npm run dev`, `npm run build`) the address returns 404. The page is not indexable (`noindex`). Each
specimen has a `data-specimen` id; open states (Select list, Dialog, menu) open on click, hover and focus states appear on
the pointer and Tab as in the finished site.

Comparison with Figma:

```bash
sh tests/visual/serve.sh                     # build with the preview, serve on port 3200
node tests/visual/run.mjs [filter]           # specimens vs Figma renders → tests/visual/out/*.pair.png, report.json; exit code 1 on any FAIL or ERR
node tests/visual/pages.mjs shoot <tag>      # full-page screenshots of the existing pages
node tests/visual/pages.mjs diff <a> <b>     # pixel share that differs between two runs
kill $(cat tests/visual/out/server.pid)
```

`tests/visual/manifest.json` maps each specimen and state to a crop of a Figma render in `design/references/figma-ui/`
(1:1 exports of the component sets, read-only). An entry with `"state": "open"` clicks `trigger`, centres the popup and
hovers `hover` (popups live in a portal: `"scope": "page"`); `"name"` names the output files when entries share a specimen.
`"figma": null` marks a state Figma does not define; the entry has to say in `"note"` what it was derived from.

The run is a gate, not a report (`tests/visual/compare.mjs`, unit-tested in `tests/unit/visual/`). It exits with code 1 when:

- a manifest entry cannot run (missing specimen, Figma file or crop: `ERR`);
- a comparison leaves the tolerances: height ±1 px, width ±2 px (Inter measures a little differently in the browser), and at
  least 90 % of the Figma image surface (colours covering ≥ 2 % each) found again in the app image;
- a specimen of the preview is neither in the manifest nor in `tests/visual/not-compared.json` (which lists, with a reason,
  what is deliberately not compared), or that file names a specimen that is gone.

A deviation the owner accepted is declared on its entry with a reason, e.g.
`"accept": { "height": { "delta": 8, "reason": "D1: …" } }`. It holds only while the measured deviation is the declared one
(±1 px), so a new regression cannot hide behind it, and it fails as **stale** once the deviation is gone. The share of differing
pixels is information only: renderers differ in text anti-aliasing. The colour check sees fills and large areas; details below
2 % of the surface (a checkbox mark, a 2 px underline, a 10 % shadow, the opacity of a small control) are not visible to it, and
no pixel metric separated them from text noise (calibrated on 216 pairs), so they are asserted as computed styles in
`tests/e2e/ui-preview.spec.ts`.

## Adding components

```bash
npx shadcn@latest add tabs --dry-run   # first: files it creates or overwrites, packages it adds
npx shadcn@latest add tabs
```

This places the component in `components/ui/`. Then, before using it:
- answer **no** when the CLI offers to overwrite `button.tsx` (dialog and sheet list it as a dependency) — ours is built from Figma;
- replace `lucide-react` icons with `Icon` + `components/icons/material-symbols` (`components.json` still names lucide: shadcn has no Material option);
- import `cn` from `@/lib/utils`, not from `cn`;
- remove `dark:` classes and Tailwind palette colours (`text-white`, `bg-black/10`): the palette is switched off, and `tests/unit/source-rules.test.ts` fails on them;
- restyle it from the Figma component and tokens, and add a specimen to `app/ui-preview/`.

New npm packages from `shadcn add` need the owner's approval first.

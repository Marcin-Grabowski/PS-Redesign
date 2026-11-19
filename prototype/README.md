# Prototype

Static desktop prototype of the Publishing School website, built from the Figma mockups with Tailwind CSS (CDN). Page file names are Polish because they are the site's URL slugs.

## Build and preview

```bash
python3 build.py                                     # regenerate all pages after changing components
python3 -m http.server 8765 --directory .            # then open http://localhost:8765/index.html
```

`build.py` holds the reusable components and assembles every page into this folder. Edit `build.py`, not the generated `.html` files.

## Contents

| Path | What it is |
|---|---|
| `build.py` | Page generator: components + page assembly |
| `*.html` | Generated pages (do not edit by hand) |
| `assets/app.js` | Interactions: menu, price toggle, filters, tabs, carousel, gallery |
| `assets/tailwind.config.js` | Tailwind config (font, radii, shadow) |
| `assets/figma/` | SVGs exported from Figma and used by the pages |
| `assets/img/` | Images used by the pages |
| `drafts/` | One-off design experiments, not linked from the site: `chip-variants.html`, `hero-fix.html`, `screen-1-preview.html` |

Rules for content (no invented testimonials in code, `[OPINIA]` placeholders) are in the root `AGENTS.md`.

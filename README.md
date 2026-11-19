# Publishing School — website redesign

Prototype of the new website for Publishing School, a computer-graphics school in Kraków.

## Start here

- [docs/README.md](docs/README.md) — project status and document map
- [PRODUCT.md](PRODUCT.md) — audience, goals, positioning
- [docs/decisions.md](docs/decisions.md) — owner decisions
- [docs/figma-links.md](docs/figma-links.md) — Figma file and frames
- [AGENTS.md](AGENTS.md) — instructions for Claude Code and Codex

## Structure

| Path | Contents |
|---|---|
| `site/` | Desktop prototype built from the mockups (Tailwind CSS) |
| `site/build.py` | Page generator: reusable components + page assembly |
| `site/assets/tailwind.config.js` | Tailwind config (font, radii, shadow) |
| `site/assets/app.js` | Interactions: menu, price toggle, filters, tabs, carousel, gallery |
| `app/` | Next.js + shadcn app |
| `docs/` | All project documentation — see `docs/README.md` |
| `scripts/` | Repo tooling, e.g. `check_docs.py` |
| `ikony-material/` | Material Symbols SVG icons |

## Run

```bash
cd site && python3 build.py          # rebuild pages after changing components
python3 -m http.server 8765          # from the repo root
```

Site: http://localhost:8765/site/index.html

App: `cd app && npm run dev`

Check docs: `python3 scripts/check_docs.py`

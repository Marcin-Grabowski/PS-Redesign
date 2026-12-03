# Publishing School — website redesign

Prototype of the new website for Publishing School, a computer-graphics school in Kraków.

## Start here

- [docs/README.md](docs/README.md) — work plan (plan prac), project status and document map
- [PRODUCT.md](PRODUCT.md) — audience, goals, positioning
- [docs/decisions.md](docs/decisions.md) — owner decisions
- [docs/figma-links.md](docs/figma-links.md) — Figma file and frames
- [AGENTS.md](AGENTS.md) — instructions for Claude Code and Codex

## Structure

| Path | Contents |
|---|---|
| `prototype/` | Static desktop prototype built from the mockups (Tailwind CSS); see `prototype/README.md` |
| `app/` | Next.js + shadcn app |
| `docs/` | All project documentation — see `docs/README.md` |
| `scripts/` | Repo tooling, e.g. `check_docs.py` |
| `design/` | Design inputs that are not docs: Material Symbols SVGs for Figma (`design/icons/material-symbols/`), visual references (`design/references/`) |

## Run

```bash
cd prototype && python3 build.py                     # rebuild pages after changing components
python3 -m http.server 8765 --directory prototype    # from the repo root
```

Prototype: http://localhost:8765/index.html

App: `cd app && npm run dev`

Check docs: `python3 scripts/check_docs.py`

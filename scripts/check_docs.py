"""Check that project documentation follows the rules in AGENTS.md.

Run from anywhere: python3 scripts/check_docs.py
Exit code 0 = no problems, 1 = problems printed as path:line: description.
"""

import re
import sys
from pathlib import Path

EXCLUDED_DIRS = {"node_modules", ".next", ".git", ".claude", ".agents", ".backup", ".impeccable", ".playwright-mcp"}
EXCLUDED_TOP = {"app"}
SKIP_MARKER = "<!-- check-docs: skip -->"

OLD_NAMES = [
    "plan-design-system-v5.md",
    "plan-body-colors-wcag.md",
    "porownanie-kolory-tailwind.md",
    "architektura-strony-dla-firm.md",
    "propozycja-tresci-dla-firm-konwersja.md",
    "audyt-architektury-dla-firm-2026-11-17.md",
    "audyt-publishing-school-2026-11-16.md",
    "analiza-social-proof.md",
    "PODSUMOWANIE.md",
    "plan-design-systemu.md",
]

HEADER_DIRS = ["strategy", "architecture", "design-system", "audits", "archive"]
DATED_DIRS = ["audits", "archive", "plans"]
TOOL_NAMES = {"superpowers", "impeccable", "claude", "codex", "figma-agent"}
TYPES = {"living", "snapshot", "archive"}
STATUSES = {"draft", "in review", "approved"}
ROOT_MD_ALLOWED = {"README.md", "AGENTS.md", "PRODUCT.md", "CHANGELOG.md"}
FORBIDDEN_ROOT_FILES = ["CLAUDE.md", ".claude/CLAUDE.md", "CLAUDE.local.md"]
MAX_LINES = 200
MAX_BYTES = 32 * 1024

LINK_RE = re.compile(r"\]\(([^)\s]+)\)")
CODE_RE = re.compile(r"`([^`\s]+\.md)`")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}-")


def _md_files(root: Path):
    for path in sorted(root.rglob("*.md")):
        rel = path.relative_to(root)
        if any(part in EXCLUDED_DIRS for part in rel.parts) or rel.parts[0] in EXCLUDED_TOP:
            continue
        text = path.read_text(encoding="utf-8")
        if SKIP_MARKER in text:
            continue
        yield path, rel, text


def _lines(text: str):
    return enumerate(text.splitlines(), start=1)


def check_links(root: Path) -> list[str]:
    problems = []
    for path, rel, text in _md_files(root):
        for no, line in _lines(text):
            for target in LINK_RE.findall(line):
                if re.match(r"^[a-z]+:", target):
                    continue
                target = target.split("#", 1)[0]
                if target and not (path.parent / target).exists():
                    problems.append(f"{rel}:{no}: broken link {target}")
    return problems


def check_code_paths(root: Path) -> list[str]:
    problems = []
    for path, rel, text in _md_files(root):
        for no, line in _lines(text):
            for token in CODE_RE.findall(line):
                if "/" not in token or any(c in token for c in "*<>…") or "YYYY" in token or token in FORBIDDEN_ROOT_FILES:
                    continue
                if not ((root / token).exists() or (path.parent / token).exists()):
                    problems.append(f"{rel}:{no}: missing path {token}")
    return problems


def check_old_names(root: Path) -> list[str]:
    problems = []
    for _, rel, text in _md_files(root):
        if rel.parts[:2] == ("docs", "archive"):
            continue
        for no, line in _lines(text):
            for name in OLD_NAMES:
                if name in line:
                    problems.append(f"{rel}:{no}: old file name {name}")
    return problems


def _header_value(head: list[str], key: str):
    for line in head:
        if line.startswith(key + ":"):
            return line.split(":", 1)[1].strip()
    return None


def check_headers(root: Path) -> list[str]:
    problems = []
    for sub in DATED_DIRS:
        for path in sorted((root / "docs" / sub).glob("*.md")):
            if not DATE_RE.match(path.name):
                problems.append(f"{path.relative_to(root)}:1: name must start with YYYY-MM-DD-")
    for sub in HEADER_DIRS:
        for path in sorted((root / "docs" / sub).rglob("*.md")):
            rel = path.relative_to(root)
            head = path.read_text(encoding="utf-8").splitlines()[:15]
            kind = _header_value(head, "Type")
            if kind not in TYPES:
                problems.append(f"{rel}:1: missing or invalid 'Type: living|snapshot|archive'")
                continue
            if kind == "living" and _header_value(head, "Status") not in STATUSES:
                problems.append(f"{rel}:1: living doc needs 'Status: draft|in review|approved'")
            if kind == "archive" and not _header_value(head, "Superseded by"):
                problems.append(f"{rel}:1: archive doc needs 'Superseded by: <path>'")
    return problems


def check_tool_dirs(root: Path) -> list[str]:
    docs = root / "docs"
    if not docs.is_dir():
        return []
    return [
        f"docs/{d.name}:0: folder named after a tool; save by content type (see docs/README.md)"
        for d in sorted(docs.iterdir())
        if d.is_dir() and d.name in TOOL_NAMES
    ]


def check_instructions_file(root: Path) -> list[str]:
    problems = []
    agents = root / "AGENTS.md"
    if not agents.is_file():
        problems.append("AGENTS.md:0: missing")
    else:
        data = agents.read_bytes()
        lines = data.decode("utf-8").count("\n")
        if lines >= MAX_LINES:
            problems.append(f"AGENTS.md:0: {lines} lines, keep under {MAX_LINES}")
        if len(data) >= MAX_BYTES:
            problems.append(f"AGENTS.md:0: {len(data)} bytes, keep under {MAX_BYTES} (Codex limit)")
    for name in FORBIDDEN_ROOT_FILES:
        if (root / name).exists():
            problems.append(f"{name}:0: disables Claude Code reading AGENTS.md; remove it")
    return problems


def check_repo_root(root: Path) -> list[str]:
    problems = [
        f"{p.name}:0: markdown in repo root; move it to docs/"
        for p in sorted(root.glob("*.md"))
        if p.name not in ROOT_MD_ALLOWED and p.name not in FORBIDDEN_ROOT_FILES
    ]
    if (root / "package.json").exists():
        problems.append("package.json:0: npm package in repo root; dependencies belong in app/ (the shadcn MCP runs via npx)")
    return problems


CHECKS = [check_links, check_code_paths, check_old_names, check_headers,
          check_tool_dirs, check_instructions_file, check_repo_root]


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    problems = [p for check in CHECKS for p in check(root)]
    for p in problems:
        print(p)
    print(f"{len(problems)} problem(s)" if problems else "Docs OK")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())

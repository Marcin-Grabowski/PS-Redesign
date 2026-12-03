import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import check_docs as cd  # noqa: E402

LIVING = "# T\n\nType: living\nStatus: in review\n"


class Tree:
    def __init__(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.root = Path(self._tmp.name)

    def write(self, rel, text=""):
        p = self.root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
        return p

    def close(self):
        self._tmp.cleanup()


class CheckDocsTest(unittest.TestCase):
    def setUp(self):
        self.t = Tree()

    def tearDown(self):
        self.t.close()

    def test_relative_link_after_move(self):
        self.t.write("docs/design-system/figma/figma-dostepnosc.md", LIVING)
        a = self.t.write("docs/archive/2026-01-01-a.md", "[x](figma-dostepnosc.md)\n")
        problems = cd.check_links(self.t.root)
        self.assertEqual(len(problems), 1)
        self.assertIn("2026-01-01-a.md:", problems[0])
        a.write_text("[x](../design-system/figma/figma-dostepnosc.md)\n", encoding="utf-8")
        self.assertEqual(cd.check_links(self.t.root), [])

    def test_external_link_and_anchor(self):
        self.t.write("docs/exists.md")
        self.t.write("docs/a.md", "[a](https://x.pl/b.md) [b](exists.md#sekcja) [m](mailto:a@b.pl)\n")
        self.assertEqual(cd.check_links(self.t.root), [])
        self.t.write("docs/b.md", "[c](missing.png)\n")
        self.assertEqual(len(cd.check_links(self.t.root)), 1)

    def test_backtick_paths(self):
        self.t.write("docs/exists.md")
        self.t.write("docs/a.md", "`docs/missing.md` `docs/exists.md` `copy-deck.md` `docs/figma-*.md` `docs/plans/<name>.md` `.claude/CLAUDE.md` `docs/plans/YYYY-MM-DD-topic.md`\n")
        problems = cd.check_code_paths(self.t.root)
        self.assertEqual(len(problems), 1)
        self.assertIn("docs/missing.md", problems[0])

    def test_old_name_in_prose(self):
        sentence = "rozdz. 15 pliku plan-design-system-v5.md\n"
        self.t.write("docs/design-system/b.md", sentence)
        self.assertEqual(len(cd.check_old_names(self.t.root)), 1)
        self.t.close()
        self.t = Tree()
        self.t.write("docs/archive/2026-01-01-c.md", sentence)
        self.t.write("docs/plans/2026-01-01-p.md", "<!-- check-docs: skip -->\n" + sentence)
        self.assertEqual(cd.check_old_names(self.t.root), [])

    def test_header_with_polish_content(self):
        p = self.t.write("docs/architecture/t.md", "# Tytuł żółty\n\nType: living\nStatus: in review\n")
        self.assertEqual(cd.check_headers(self.t.root), [])
        p.write_text("# T\n\nType: living\n", encoding="utf-8")
        self.assertEqual(len(cd.check_headers(self.t.root)), 1)
        p.write_text("# T\n\nType: living\nStatus: częściowo wdrożone\n", encoding="utf-8")
        self.assertEqual(len(cd.check_headers(self.t.root)), 1)
        p.unlink()
        self.t.write("docs/archive/2026-01-01-x.md", "# T\n\nType: archive\n")
        self.assertEqual(len(cd.check_headers(self.t.root)), 1)

    def test_date_prefix(self):
        bad = self.t.write("docs/audits/audit.md", "# T\n\nType: snapshot\n")
        self.assertEqual(len(cd.check_headers(self.t.root)), 1)
        bad.unlink()
        self.t.write("docs/audits/2026-11-16-audit.md", "# T\n\nType: snapshot\n")
        self.assertEqual(cd.check_headers(self.t.root), [])
        self.t.write("docs/plans/plan.md", "# P\n")
        self.assertEqual(len(cd.check_headers(self.t.root)), 1)

    def test_tool_named_folder(self):
        self.t.write("docs/superpowers/plans/x.md")
        self.assertGreaterEqual(len(cd.check_tool_dirs(self.t.root)), 1)
        self.t.close()
        self.t = Tree()
        self.t.write("docs/plans/2026-11-19-x.md")
        self.assertEqual(cd.check_tool_dirs(self.t.root), [])

    def test_claude_md_blocks_agents_md(self):
        agents = self.t.write("AGENTS.md", "line\n" * 10)
        self.t.write("app/CLAUDE.md", "@AGENTS.md\n")
        self.assertEqual(cd.check_instructions_file(self.t.root), [])
        claude = self.t.write("CLAUDE.md", "x\n")
        self.assertEqual(len(cd.check_instructions_file(self.t.root)), 1)
        claude.unlink()
        local = self.t.write("CLAUDE.local.md", "x\n")
        self.assertEqual(len(cd.check_instructions_file(self.t.root)), 1)
        local.unlink()
        agents.write_text("line\n" * 200, encoding="utf-8")
        self.assertEqual(len(cd.check_instructions_file(self.t.root)), 1)
        agents.write_text(("x" * 660 + "\n") * 50, encoding="utf-8")
        self.assertEqual(len(cd.check_instructions_file(self.t.root)), 1)
        agents.unlink()
        self.assertEqual(len(cd.check_instructions_file(self.t.root)), 1)

    def test_repo_root(self):
        for name in ("README.md", "AGENTS.md", "PRODUCT.md", "CHANGELOG.md"):
            self.t.write(name)
        self.assertEqual(cd.check_repo_root(self.t.root), [])
        self.t.write("PODSUMOWANIE.md")
        self.assertEqual(len(cd.check_repo_root(self.t.root)), 1)
        self.t.write("app/package.json", "{}")
        self.assertEqual(len(cd.check_repo_root(self.t.root)), 1)
        self.t.write("package.json", "{}")
        self.assertEqual(len(cd.check_repo_root(self.t.root)), 2)

    def test_exclusions(self):
        for rel in ("node_modules/x/README.md", "app/AGENTS.md", ".claude/worktrees/w/README.md"):
            self.t.write(rel, "[x](missing.md) `docs/missing.md` PODSUMOWANIE.md\n")
        self.assertEqual(cd.check_links(self.t.root), [])
        self.assertEqual(cd.check_code_paths(self.t.root), [])
        self.assertEqual(cd.check_old_names(self.t.root), [])


if __name__ == "__main__":
    unittest.main()

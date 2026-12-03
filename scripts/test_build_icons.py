"""Tests for scripts/build_icons.py. Run: python3 -m unittest scripts/test_build_icons.py"""
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_icons as bi  # noqa: E402

SVG = '<svg xmlns="http://www.w3.org/2000/svg" height="{s}" viewBox="0 -960 960 960" width="{s}"><path d="{d}"/></svg>'


class BuildIconsTest(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.src = Path(self._tmp.name)

    def tearDown(self):
        self._tmp.cleanup()

    def write(self, rel, d="M0 0Z", size=24, text=None):
        path = self.src / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text or SVG.format(s=size, d=d))

    def test_export_names_follow_folder(self):
        self.write("keyboard_arrow_down.svg")
        self.write("fill/star.svg", d="M1 1Z")
        self.write("20/star_border.svg", d="M2 2Z", size=20)
        self.write("24/error.svg")
        names = [(i.export, i.size, i.filled) for i in bi.collect(self.src)]
        self.assertEqual(names, [("ErrorIcon", 24, False), ("KeyboardArrowDownIcon", 24, False),
                                 ("StarBorderSize20Icon", 20, False), ("StarFilledIcon", 24, True)])

    def test_typescript_output(self):
        self.write("star.svg", d="m233-120 65-281Z")
        ts = bi.build_ts(bi.collect(self.src))
        self.assertIn('import type { IconData } from "./icon"', ts)
        self.assertIn('export const StarIcon: IconData = { name: "star", size: 24, filled: false, d: "m233-120 65-281Z" }', ts)

    def test_duplicate_export_name_raises(self):
        self.write("error.svg")
        self.write("24/error.svg")
        with self.assertRaises(ValueError):
            bi.collect(self.src)

    def test_unexpected_svg_raises(self):
        self.write("odd.svg", text='<svg viewBox="0 0 24 24"><path d="M0 0Z"/></svg>')
        with self.assertRaises(ValueError):
            bi.collect(self.src)
        self.write("odd.svg", text='<svg viewBox="0 -960 960 960"><path d="M0 0Z"/><path d="M1 1Z"/></svg>')
        with self.assertRaises(ValueError):
            bi.collect(self.src)

    def test_generated_file_is_current(self):
        self.assertEqual(bi.OUT.read_text(), bi.build_ts(bi.collect(bi.SRC)),
                         "app/components/icons/material-symbols.ts is stale: run python3 scripts/build_icons.py")


if __name__ == "__main__":
    unittest.main()

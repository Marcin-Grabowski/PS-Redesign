"""Tests for scripts/build_tokens.py. Run: python3 -m unittest scripts/test_build_tokens.py"""
import copy
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_tokens as bt  # noqa: E402


def alias(name, collection="Primitive"):
    return {"alias": name, "collection": collection}


def sem(name, typ, desktop, mobile=None, code_syntax=None):
    entry = {"name": name, "type": typ, "values": {"Desktop": desktop, "Mobile": mobile or desktop}}
    if code_syntax:
        entry["codeSyntax"] = code_syntax
    return entry


FIXTURE = {
    "semantic": {"modes": ["Desktop", "Mobile"], "variables": [
        sem("color/text/primary", "COLOR", alias("color/neutral/950"), code_syntax="--foreground"),
        sem("color/bg/muted", "COLOR", alias("color/neutral/100")),
        sem("body/text", "COLOR", alias("color/text/primary", "Semantic")),
        sem("body/font-family", "STRING", alias("typography/family/primary")),
        sem("typography/h1/size", "FLOAT", alias("typography/size/5xl"), alias("typography/size/4xl")),
        sem("typography/h1/line-height", "FLOAT", {"value": 56}, {"value": 44}),
        sem("typography/h1/tracking", "FLOAT", {"value": -1}, {"value": -0.8}),
        sem("padding/section/x", "FLOAT", {"value": 80}, {"value": 20}),
        sem("color/gradient/start", "COLOR", {"value": "#7c2d65"}),
        sem("color/gradient/end", "COLOR", {"value": "#2b1224"}),
        sem("viewport", "STRING", {"value": "desktop"}, {"value": "mobile"}),
    ]},
    "primitive": {"modes": ["px"], "variables": [
        {"name": "color/neutral/950", "type": "COLOR", "value": "#0a0a0a"},
        {"name": "color/neutral/100", "type": "COLOR", "value": "#f5f5f5"},
        {"name": "typography/size/5xl", "type": "FLOAT", "value": 48},
        {"name": "typography/size/4xl", "type": "FLOAT", "value": 36},
        {"name": "typography/family/primary", "type": "STRING", "value": "Inter"},
    ]},
    "textStyles": [{"name": "heading/h1/semibold", "role": "h1", "fontSize": "typography/h1/size",
                    "lineHeight": "typography/h1/line-height", "letterSpacing": "typography/h1/tracking"}],
    "gridStyles": [
        {"name": "grid/mobile-360", "columns": 4, "gutter": 16, "offset": 16},
        {"name": "grid/tablet-768", "columns": 8, "gutter": 24, "offset": 32},
        {"name": "grid/desktop-1440", "columns": 12, "gutter": 32, "offset": 80}],
    "paintStyles": [{"name": "bg/gradient", "type": "GRADIENT_RADIAL",
                     "gradientTransform": [[0.41331803798675537, 0, 0.08668193221092224], [0, 0.23650974035263062, 0.4999999701976776]],
                     "stops": [{"position": 0, "color": "color/gradient/start"}, {"position": 0.75, "color": "color/gradient/end"}]}],
    "layout": {"containerMaxWidth": 1280},
}


def block(css, header):
    """Return the text of the CSS block that starts with `header`."""
    start = css.index(header)
    return css[start:css.index("\n}", start)]


class BuildTokensTest(unittest.TestCase):
    def setUp(self):
        self.css = bt.build_css(copy.deepcopy(FIXTURE))
        self.root = block(self.css, ":root {")

    def test_primitive_has_prefix_and_literal(self):
        self.assertIn("--primitive-color-neutral-950: #0a0a0a;", self.root)

    def test_code_syntax_names_the_semantic_variable(self):
        self.assertIn("--foreground: var(--primitive-color-neutral-950);", self.root)
        self.assertIn("--color-bg-muted: var(--primitive-color-neutral-100);", self.root)

    def test_semantic_alias_points_to_target_css_name(self):
        self.assertIn("--body-text: var(--foreground);", self.root)

    def test_mobile_in_root_desktop_in_media_block(self):
        self.assertIn("--typography-h1-size: var(--primitive-typography-size-4xl);", self.root)
        desktop = block(self.css, "@media (width >= 64rem)")
        self.assertIn("--typography-h1-size: var(--primitive-typography-size-5xl);", desktop)
        self.assertIn("--padding-section-x: 80px;", desktop)
        self.assertNotIn("--foreground", desktop)

    def test_tablet_block_takes_margin_and_gutter_from_grid_style(self):
        tablet = block(self.css, "@media (width >= 48rem)")
        self.assertIn("--padding-section-x: 32px;", tablet)
        self.assertIn("--grid-gutter: 24px;", tablet)
        self.assertIn("--grid-columns: 8;", tablet)
        self.assertIn("--padding-section-x: 20px;", self.root)

    def test_units_and_numbers(self):
        self.assertIn("--typography-h1-tracking: -0.8px;", self.root)
        self.assertIn("--primitive-typography-size-4xl: 36px;", self.root)

    def test_font_family_maps_to_next_font_variable(self):
        self.assertIn("--primitive-typography-family-primary: var(--font-inter);", self.root)
        data = copy.deepcopy(FIXTURE)
        data["primitive"]["variables"][-1]["value"] = "Comic Sans"
        with self.assertRaises(ValueError):
            bt.build_css(data)

    def test_viewport_helper_is_skipped(self):
        self.assertNotIn("viewport", self.css)

    def test_theme_maps_typography_font_and_code_syntax_colors(self):
        theme = block(self.css, "@theme inline {")
        self.assertIn("--text-h1: var(--typography-h1-size);", theme)
        self.assertIn("--text-h1--line-height: var(--typography-h1-line-height);", theme)
        self.assertIn("--text-h1--letter-spacing: var(--typography-h1-tracking);", theme)
        self.assertIn("--font-sans: var(--body-font-family);", theme)
        self.assertIn("--color-foreground: var(--foreground);", theme)
        self.assertIn("--container-site: 1280px;", theme)

    def test_radial_gradient_from_figma_transform(self):
        self.assertIn("--bg-gradient: radial-gradient(121% 211.4% at 100% 0%, var(--color-gradient-start) 0%, var(--color-gradient-end) 75%);", self.root)

    def test_unknown_alias_raises(self):
        data = copy.deepcopy(FIXTURE)
        data["semantic"]["variables"][1]["values"]["Mobile"] = alias("color/missing")
        with self.assertRaises(ValueError):
            bt.build_css(data)

    def test_semantic_alias_cycle_raises(self):
        data = copy.deepcopy(FIXTURE)
        data["semantic"]["variables"] += [sem("a", "COLOR", alias("b", "Semantic")), sem("b", "COLOR", alias("a", "Semantic"))]
        with self.assertRaises(ValueError):
            bt.build_css(data)

    def test_raw_name_colliding_with_theme_name_raises(self):
        data = copy.deepcopy(FIXTURE)
        data["semantic"]["variables"].append(sem("color/foreground", "COLOR", {"value": "#000000"}))
        with self.assertRaises(ValueError):
            bt.build_css(data)


class RealExportTest(unittest.TestCase):
    """Acceptance values from the stage 1 plan, read from the real Figma export."""

    @classmethod
    def setUpClass(cls):
        cls.data = bt.load()

    def value(self, name, mode="Mobile"):
        return bt.resolve(self.data, name, mode)

    def test_colors_match_figma(self):
        self.assertEqual(self.value("color/text/primary"), "#0a0a0a")
        self.assertEqual(self.value("color/text/secondary"), "#404040")
        self.assertEqual(self.value("component/input/border"), "#737373")
        self.assertEqual(self.value("color/bg/card"), "#f5f5f5")
        self.assertEqual(self.value("category/grafika-3d/fg"), "#4d3119")

    def test_type_scale_and_section_margin_per_mode(self):
        self.assertEqual((self.value("typography/h1/size"), self.value("typography/h1/size", "Desktop")), (36, 48))
        self.assertEqual((self.value("typography/h2/size"), self.value("typography/h2/size", "Desktop")), (30, 40))
        self.assertEqual((self.value("padding/section/x"), self.value("padding/section/x", "Desktop")), (20, 80))

    def test_generated_file_is_current(self):
        self.assertEqual(bt.OUT.read_text(), bt.build_css(self.data),
                         "app/app/tokens.css is stale: run python3 scripts/build_tokens.py")


if __name__ == "__main__":
    unittest.main()

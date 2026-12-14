import unittest
from tempfile import TemporaryDirectory
from pathlib import Path
from devlog_pages import integrate, PAGES, START, END, CSS_START, CSS_END, replace_block
from devlog_snapshot import refresh

def fixture(game):
    return [{"game": game, "title": "Actual <b> text & news", "url": f"https://sir-spudacus.itch.io/{game}/devlog/123/update", "published": "2026-11-29T00:00:00+00:00"}]

class PageTests(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.site = Path(self.temp.name)
        self.original = {}
        for name, game in PAGES.items():
            self.original[name] = '<main><p>Existing</p>' + ('<section id="help">Help</section>' if game else '') + '</main>'
            (self.site / name).write_text(self.original[name])
        self.original["style.css"] = "body{margin:0}\n"
        (self.site / "style.css").write_text(self.original["style.css"])
        self.snapshot, _ = refresh({"schema": 1, "feeds": {}}, fixture)

    def test_initial_and_second_refresh(self):
        self.assertEqual(integrate(self.site, self.snapshot), len(PAGES) + 1)
        self.assertEqual(integrate(self.site, self.snapshot), 0)
        for name in PAGES:
            text = (self.site / name).read_text()
            self.assertEqual(text.count(START), 1)
            self.assertEqual(text.count(END), 1)
            left, tail = text.split(START)
            _, right = tail.split(END)
            self.assertEqual(left + right.removeprefix("\n"), self.original[name])
            self.assertIn("&lt;b&gt;", text)
        css = (self.site / "style.css").read_text()
        self.assertTrue(css.startswith(self.original["style.css"]))
        self.assertEqual(css.count(CSS_START), 1)

    def test_edited_feed_does_not_replace_other_content(self):
        integrate(self.site, self.snapshot)
        page = self.site / "sudoku.html"
        page.write_text(page.read_text().replace("Existing", "Owner's edit"))
        updated, _ = refresh(self.snapshot, lambda g: [dict(fixture(g)[0], title="New title")] if g == "gridmates-sudoku" else fixture(g))
        self.assertEqual(integrate(self.site, updated), 2)
        self.assertIn("Owner's edit", page.read_text())
        self.assertIn("New title", page.read_text())

    def test_invalid_marker_stops_before_writing(self):
        path = self.site / "operation-phosphor.html"
        path.write_text(START + path.read_text())
        with self.assertRaises(ValueError):
            integrate(self.site, self.snapshot)
        self.assertEqual((self.site / "spudacus.html").read_text(), self.original["spudacus.html"])

    def test_ambiguous_anchor_rejected(self):
        with self.assertRaises(ValueError):
            replace_block("xx", START, END, "news", "x")

if __name__ == "__main__":
    unittest.main()

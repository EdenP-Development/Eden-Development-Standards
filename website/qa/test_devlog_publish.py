import unittest
from tempfile import TemporaryDirectory
from pathlib import Path
from unittest.mock import patch
from devlog_publish import prepare, CACHE
from devlog_pages import PAGES
from devlog_feed import GAMES

def fixture(game):
    return [{"game": game, "title": "News", "url": f"https://sir-spudacus.itch.io/{game}/devlog/123/update", "published": "2026-11-29T00:00:00+00:00"}]

class PublishTests(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        site = self.root / "public"
        site.mkdir()
        for name, game in PAGES.items():
            (site / name).write_text('<main>' + ('<section id="help">Help</section>' if game else '') + '</main>')
        (site / "style.css").write_text("body{}")
        self.audit = patch("devlog_publish.audit", return_value=([], 15, 196))
        self.audit_mock = self.audit.start()
        self.addCleanup(self.audit.stop)

    def test_first_publish_and_restart(self):
        self.assertEqual(prepare(self.root, fixture)[:3], (len(PAGES) + 1, True, []))
        self.assertTrue((self.root / CACHE).is_file())
        self.assertEqual(prepare(self.root, fixture)[:3], (0, False, []))

    def test_uses_production_sitemap(self):
        prepare(self.root, fixture)
        site = self.root / "public"
        self.audit_mock.assert_called_once_with(site, site / "sitemap.xml", launched=True)

    def test_incomplete_first_fetch(self):
        def fetch(game):
            if game == GAMES[0]:
                raise OSError()
            return fixture(game)
        with self.assertRaises(ValueError):
            prepare(self.root, fetch)
        self.assertFalse((self.root / CACHE).exists())
        self.assertNotIn("DEVLOG-NEWS", (self.root / "public/spudacus.html").read_text())

    def test_partial_failure_after_restart(self):
        prepare(self.root, fixture)
        def fetch(game):
            if game == GAMES[0]:
                raise OSError()
            return fixture(game)
        self.assertEqual(prepare(self.root, fetch)[:3], (0, False, [GAMES[0]]))

if __name__ == "__main__":
    unittest.main()

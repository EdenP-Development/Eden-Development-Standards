import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from devlog_snapshot import refresh, render, encode, load, write_changed, validate
from devlog_feed import GAMES

def entry(game, title="New update", number=1):
    return {"game": game, "title": title,
            "url": f"https://sir-spudacus.itch.io/{game}/devlog/{number}/update",
            "published": "2026-11-29T00:00:00+00:00"}

class SnapshotTests(unittest.TestCase):
    def setUp(self):
        self.empty = {"schema": 1, "feeds": {}}
        self.full, _ = refresh(self.empty, lambda g: [entry(g)])

    def test_refresh_and_no_change(self):
        new, failed = refresh(self.full, lambda g: [entry(g)])
        self.assertEqual(failed, [])
        self.assertEqual(encode(new), encode(self.full))

    def test_one_feed_failure_preserves_only_that_feed(self):
        def fetch(g):
            if g == GAMES[0]:
                raise TimeoutError()
            return [entry(g, "Edited")]
        new, failed = refresh(self.full, fetch)
        self.assertEqual(failed, [GAMES[0]])
        self.assertEqual(new["feeds"][GAMES[0]], self.full["feeds"][GAMES[0]])
        self.assertEqual(new["feeds"][GAMES[1]][0]["title"], "Edited")

    def test_all_failed_first_run(self):
        def fail(g):
            raise OSError()
        new, failed = refresh(self.empty, fail)
        self.assertEqual(new, self.empty)
        self.assertEqual(failed, list(GAMES))

    def test_confirmed_empty_feed(self):
        new, failed = refresh(self.full, lambda g: [])
        self.assertEqual(failed, [])
        self.assertTrue(all(not e for e in new["feeds"].values()))

    def test_invalid_entry_retains_previous(self):
        new, failed = refresh(self.full, lambda g: [dict(entry(g), url="javascript:alert(1)")])
        self.assertEqual(new, self.full)
        self.assertEqual(failed, list(GAMES))

    def test_escaped_render_and_scoping(self):
        new, _ = refresh(self.empty, lambda g: [entry(g, '<script> & "hi"')])
        individual = render(new, GAMES[0])
        self.assertIn("&lt;script&gt; &amp;", individual)
        self.assertNotIn("<script>", individual)
        self.assertNotIn("/the-last-taters/devlog/", individual)
        combined = render(new)
        for g in GAMES:
            self.assertIn(f"/{g}/devlog/", combined)

    def test_no_rewrite_and_reload(self):
        with TemporaryDirectory() as d:
            path = Path(d) / "snapshot.json"
            self.assertEqual(load(path), self.empty)
            self.assertTrue(write_changed(path, encode(self.full)))
            stamp = path.stat().st_mtime_ns
            self.assertFalse(write_changed(path, encode(self.full)))
            self.assertEqual(path.stat().st_mtime_ns, stamp)
            self.assertEqual(load(path), self.full)

    def test_corrupt_snapshot_rejected(self):
        with TemporaryDirectory() as d:
            path = Path(d) / "snapshot.json"
            path.write_text('{"schema":99,"feeds":{}}')
            with self.assertRaises(ValueError):
                load(path)

if __name__ == "__main__":
    unittest.main()

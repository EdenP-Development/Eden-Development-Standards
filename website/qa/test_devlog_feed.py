import unittest
from devlog_feed import parse_feed, MAX_BYTES

GAME = "the-last-taters"
URL = "https://sir-spudacus.itch.io/the-last-taters/devlog/123/update"
DATE = "Sat, 28 Nov 2026 19:00:00 -0500"

def item(title="Garden update", url=URL, date=DATE):
    return f"<item><title>{title}</title><link>{url}</link><pubDate>{date}</pubDate><description>ignored</description></item>"

def feed(*items):
    return ("<rss version='2.0'><channel>" + "".join(items) + "</channel></rss>").encode()

class FeedTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(parse_feed(feed(item()), GAME), [{
            "game": GAME, "title": "Garden update", "url": URL,
            "published": "2026-11-29T00:00:00+00:00"}])

    def test_empty(self):
        self.assertEqual(parse_feed(feed(), GAME), [])

    def test_duplicate(self):
        self.assertEqual(len(parse_feed(feed(item(), item()), GAME)), 1)
        with self.assertRaises(ValueError):
            parse_feed(feed(item(), item(title="Different")), GAME)

    def test_sort_and_limit(self):
        entries = [item(url=URL.replace("/123/", f"/{i}/"), date=f"Sat, {i:02} Nov 2026 12:00:00 +0000") for i in range(1, 15)]
        result = parse_feed(feed(*entries), GAME)
        self.assertEqual(len(result), 10)
        self.assertIn("/14/", result[0]["url"])

    def test_reject_untrusted_urls(self):
        for url in [URL.replace("https:", "http:"), URL.replace("sir-spudacus.itch.io", "evil.example"),
                    URL.replace(GAME, "gridmates-sudoku"), URL + "?x=1", URL + "#x",
                    URL.replace("sir-spudacus.itch.io", "sir-spudacus.itch.io@evil.example")]:
            with self.subTest(url=url), self.assertRaises(ValueError):
                parse_feed(feed(item(url=url)), GAME)

    def test_reject_entities_and_size(self):
        for raw in [b'<!DOCTYPE rss [<!ENTITY x "x">]><rss/>', b"x" * (MAX_BYTES + 1), b"\x00", b"\xff"]:
            with self.assertRaises((ValueError, UnicodeError)):
                parse_feed(raw, GAME)

    def test_title_markup_is_text(self):
        result = parse_feed(feed(item(title="&lt;script&gt;alert(1)&lt;/script&gt;")), GAME)
        self.assertEqual(result[0]["title"], "<script>alert(1)</script>")

    def test_invalid_fields(self):
        for entry in [item(title=""), item(title="x"*241), item(date="not a date"), item(date="28 Nov 2026 12:00:00")]:
            with self.assertRaises(ValueError):
                parse_feed(feed(entry), GAME)
        with self.assertRaises(ValueError):
            parse_feed(feed(), "unknown")

class SectorFeedTests(unittest.TestCase):
    def test_sector_rebound_is_configured(self):
        from devlog_feed import GAMES
        from devlog_snapshot import LABELS
        from devlog_pages import PAGES
        self.assertIn("sector-rebound", GAMES)
        self.assertEqual(LABELS["sector-rebound"], "Sector Rebound")
        self.assertEqual(PAGES["sector-rebound.html"], "sector-rebound")

if __name__ == "__main__":
    unittest.main()

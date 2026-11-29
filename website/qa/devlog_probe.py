"""Read-only public feed probe. No website writes, credentials or redirects."""
from urllib.request import Request, build_opener, HTTPRedirectHandler
from devlog_feed import GAMES, HOST, MAX_BYTES, parse_feed

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def fetch_feed(game):
    if game not in GAMES:
        raise ValueError("Unknown game")
    url = f"https://{HOST}/{game}/devlog.rss"
    request = Request(url, headers={"User-Agent": "EdenPractical-DevlogSync/0.1",
                                    "Accept": "application/rss+xml, application/xml, text/xml"})
    with build_opener(NoRedirect()).open(request, timeout=15) as response:
        if response.status != 200 or response.geturl() != url:
            raise ValueError("Unexpected response")
        raw = response.read(MAX_BYTES + 1)
    return parse_feed(raw, game)

if __name__ == "__main__":
    failures = 0
    for game in GAMES:
        try:
            entries = fetch_feed(game)
            print(f"{game}: valid feed, {len(entries)} retained entries")
        except Exception as exc:
            failures += 1
            print(f"{game}: unavailable or rejected ({type(exc).__name__})")
    raise SystemExit(bool(failures))

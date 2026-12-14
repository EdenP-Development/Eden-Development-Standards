"""Offline parser prototype for public itch devlogs. No network or publication."""
from datetime import timezone
from email.utils import parsedate_to_datetime
from urllib.parse import urlsplit
import re
import xml.etree.ElementTree as ET

HOST = "sir-spudacus.itch.io"
GAMES = ("gridmates-sudoku", "the-last-taters", "operation-phosphor", "sector-rebound")
MAX_BYTES = 512 * 1024

def parse_feed(raw: bytes, game: str) -> list[dict]:
    if game not in GAMES or len(raw) > MAX_BYTES:
        raise ValueError("Unknown game or oversized feed")
    # Accept UTF-8 only; refuse entity declarations before XML parsing.
    text = raw.decode("utf-8-sig", errors="strict")
    if "\x00" in text or re.search(r"<!\s*(DOCTYPE|ENTITY)", text, re.I):
        raise ValueError("Unsupported XML")
    root = ET.fromstring(text)
    channel = root.find("channel")
    if root.tag != "rss" or channel is None:
        raise ValueError("Expected RSS channel")
    items = channel.findall("item")
    if len(items) > 250:
        raise ValueError("Too many feed entries")
    result = {}
    for item in items:
        title = " ".join((item.findtext("title") or "").split())
        link = (item.findtext("link") or "").strip()
        u = urlsplit(link)
        if (u.scheme != "https" or u.netloc != HOST or u.query or u.fragment
                or not re.fullmatch(r"/" + re.escape(game) + r"/devlog/[0-9]+/[A-Za-z0-9_-]+", u.path)):
            raise ValueError("Unexpected post URL")
        if not title or len(title) > 240 or any(ord(c) < 32 for c in title):
            raise ValueError("Invalid title")
        dt = parsedate_to_datetime(item.findtext("pubDate") or "")
        if dt.tzinfo is None:
            raise ValueError("Missing timezone")
        entry = {"game": game, "title": title, "url": link,
                 "published": dt.astimezone(timezone.utc).isoformat()}
        if link in result and result[link] != entry:
            raise ValueError("Conflicting duplicate")
        result[link] = entry
    return sorted(result.values(), key=lambda e: (e["published"], e["url"]), reverse=True)[:10]

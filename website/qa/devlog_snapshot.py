"""Deterministic devlog snapshots and escaped HTML fragments; preview only."""
import json
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from devlog_feed import GAMES, HOST, parse_feed
from devlog_probe import fetch_feed
from urllib.parse import urlsplit
import re
import os
import tempfile

LABELS = dict(zip(GAMES, ("GridMates: Sudoku", "The Last Taters", "Operation Phosphor", "Sector Rebound")))
MAX_SNAPSHOT = 128 * 1024

def validate(snapshot):
    if not isinstance(snapshot, dict) or set(snapshot) != {"schema", "feeds"} or snapshot["schema"] != 1:
        raise ValueError("Invalid snapshot")
    feeds = snapshot["feeds"]
    if not isinstance(feeds, dict) or not set(feeds) <= set(GAMES):
        raise ValueError("Unknown feed")
    for game, entries in feeds.items():
        if not isinstance(entries, list) or len(entries) > 10:
            raise ValueError("Invalid entries")
        seen = set()
        for entry in entries:
            if not isinstance(entry, dict) or set(entry) != {"game", "title", "url", "published"}:
                raise ValueError("Invalid entry")
            title, url, published = (entry[k] for k in ("title", "url", "published"))
            if entry["game"] != game or not all(isinstance(v, str) for v in (title, url, published)):
                raise ValueError("Invalid fields")
            u = urlsplit(url)
            if (u.scheme != "https" or u.netloc != HOST or u.query or u.fragment
                    or not re.fullmatch(r"/" + re.escape(game) + r"/devlog/[0-9]+/[A-Za-z0-9_-]+", u.path)
                    or url in seen):
                raise ValueError("Invalid post URL")
            if not title or len(title) > 240 or any(ord(c) < 32 for c in title):
                raise ValueError("Invalid title")
            dt = datetime.fromisoformat(published)
            if dt.tzinfo is None or dt.astimezone(timezone.utc).isoformat() != published:
                raise ValueError("Invalid date")
            seen.add(url)
        if entries != sorted(entries, key=lambda e: (e["published"], e["url"]), reverse=True):
            raise ValueError("Unsorted feed")
    return snapshot

def load(path):
    if not path.exists():
        return {"schema": 1, "feeds": {}}
    with path.open("rb") as stream:
        raw = stream.read(MAX_SNAPSHOT + 1)
    if len(raw) > MAX_SNAPSHOT:
        raise ValueError("Oversized snapshot")
    return validate(json.loads(raw))

def refresh(previous, fetch=fetch_feed):
    validate(previous)
    feeds = dict(previous["feeds"])
    failed = []
    for game in GAMES:
        try:
            entries = fetch(game)
            validate({"schema": 1, "feeds": {game: entries}})
            feeds[game] = entries
        except Exception:
            failed.append(game)
    return validate({"schema": 1, "feeds": feeds}), failed

def encode(snapshot):
    return (json.dumps(validate(snapshot), ensure_ascii=False, sort_keys=True, indent=2) + "\n").encode("utf-8")

def write_changed(path, data):
    if path.exists() and path.read_bytes() == data:
        return False
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, name = tempfile.mkstemp(dir=path.parent, prefix=".devlog-")
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
        os.replace(name, path)
    finally:
        if os.path.exists(name):
            os.unlink(name)
    return True

def render(snapshot, game=None, limit=6):
    validate(snapshot)
    if game is not None and game not in GAMES:
        raise ValueError("Unknown game")
    feeds = snapshot["feeds"]
    entries = list(feeds.get(game, [])) if game else [e for values in feeds.values() for e in values]
    entries = sorted(entries, key=lambda e: (e["published"], e["url"]), reverse=True)[:limit]
    heading = "Development updates" if game else "Latest from Spudacus"
    lines = ['<section class="devlog-news" aria-label="' + heading + '">', '<h2>' + heading + '</h2>']
    if entries:
        lines.append('<ul class="devlog-list">')
        for entry in entries:
            day = entry["published"][:10]
            label = "" if game else escape(LABELS[entry["game"]]) + " · "
            lines.append('<li><p>' + label + '<time datetime="' + day + '">' + day +
                         '</time></p><a href="' + escape(entry["url"], quote=True) + '">' +
                         escape(entry["title"]) + '</a></li>')
        lines.append('</ul>')
    else:
        lines.append('<p>No recent updates available here.</p>')
    url = f"https://{HOST}/{game}/devlog" if game else f"https://{HOST}"
    lines.append('<p>Development news from itch.io. <a href="' + url + '">Visit itch.io</a>.</p>')
    lines.append('</section>')
    return "\n".join(lines) + "\n"

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Preview directory outside production website")
    args = parser.parse_args()
    output = args.output.resolve()
    public = (Path(__file__).resolve().parents[1] / "public").resolve()
    if output == public or public in output.parents:
        parser.error("Preview must not write production website")
    path = output / "snapshot.json"
    previous = load(path)
    snapshot, failures = refresh(previous)
    changed = write_changed(path, encode(snapshot))
    for game in (None, *GAMES):
        write_changed(output / ((game or "spudacus") + ".html"), render(snapshot, game).encode())
    print(f"Snapshot changed: {changed}; retained entries: {sum(map(len, snapshot['feeds'].values()))}; failed feeds: {', '.join(failures) or 'none'}")
    raise SystemExit(bool(failures))

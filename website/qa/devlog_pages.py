"""Integrate news into a staged site; production source remains untouched."""
from pathlib import Path
from tempfile import TemporaryDirectory
import argparse
import shutil
from devlog_snapshot import load, refresh, encode, render, write_changed
from devlog_feed import GAMES

ROOT = Path(__file__).resolve().parents[1]
PAGES = {"spudacus.html": None, "sudoku.html": GAMES[0],
         "the-last-taters.html": GAMES[1], "operation-phosphor.html": GAMES[2], "sector-rebound.html": GAMES[3]}
START = "<!-- DEVLOG-NEWS:START -->"
END = "<!-- DEVLOG-NEWS:END -->"
CSS_START = "/* DEVLOG-NEWS:START */"
CSS_END = "/* DEVLOG-NEWS:END */"
CSS = """
.devlog-news{max-width:100%;min-width:0}
.devlog-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:.75rem}
.devlog-list li{min-width:0;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 22%,transparent);border-radius:12px;padding:1rem}
.devlog-list li p{font-size:.875rem;margin:0 0 .35rem;overflow-wrap:anywhere}
.devlog-list li a{display:flex;align-items:center;min-height:44px;font-weight:650;overflow-wrap:anywhere}
.devlog-news>p{font-size:.875rem}
"""

def replace_block(text, start, end, content, anchor=None):
    block = start + "\n" + content.strip() + "\n" + end
    if start in text or end in text:
        if text.count(start) != 1 or text.count(end) != 1 or text.index(start) >= text.index(end):
            raise ValueError("Broken generated block")
        left, tail = text.split(start, 1)
        _, right = tail.split(end, 1)
        return left + block + right
    if anchor is None:
        return text + "\n" + block + "\n"
    if text.count(anchor) != 1:
        raise ValueError("Missing or ambiguous insertion anchor")
    return text.replace(anchor, block + "\n" + anchor, 1)

def integrate(site, snapshot):
    # Prepare every output before touching any file.
    outputs = {}
    for name, game in PAGES.items():
        path = site / name
        original = path.read_bytes().decode("utf-8")
        anchor = "</main>" if game is None else '<section id="help">'
        outputs[path] = replace_block(original, START, END, render(snapshot, game), anchor).encode("utf-8")
    path = site / "style.css"
    outputs[path] = replace_block(path.read_bytes().decode("utf-8"), CSS_START, CSS_END, CSS).encode("utf-8")
    return sum(write_changed(path, data) for path, data in outputs.items())

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("preview", type=Path)
    args = parser.parse_args()
    preview = args.preview.resolve()
    if preview == ROOT or ROOT in preview.parents or preview in ROOT.parents:
        parser.error("Preview directory must be outside website tree")
    site = preview / "site"
    cache = preview / "snapshot.json"
    if not site.exists():
        shutil.copytree(ROOT / "public", site)
    previous = load(cache)
    snapshot, failures = refresh(previous)
    if set(snapshot["feeds"]) != set(GAMES):
        raise SystemExit("Initial preview requires all configured validated feeds")
    changed = integrate(site, snapshot)
    cached = write_changed(cache, encode(snapshot))
    print(f"Changed site files: {changed}; snapshot changed: {cached}; failed feeds: {', '.join(failures) or 'none'}")
    raise SystemExit(bool(failures))

if __name__ == "__main__":
    main()

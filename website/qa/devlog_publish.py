"""Prepare a bounded production news refresh in a checked-out repository.

No git commits, credentials or deployment. Caller must validate and commit the
allowlisted outputs together; a failed first fetch leaves the site unchanged.
"""
from pathlib import Path
from devlog_feed import GAMES
from devlog_snapshot import load, refresh, encode, write_changed
from devlog_pages import integrate, PAGES
from audit_public import audit

ROOT = Path(__file__).resolve().parents[1]
CACHE = "devlog-cache/snapshot.json"

def prepare(root, fetch=None):
    cache = root / CACHE
    previous = load(cache)
    snapshot, failures = refresh(previous) if fetch is None else refresh(previous, fetch)
    if set(snapshot["feeds"]) != set(GAMES):
        raise ValueError("Initial publication requires all configured feeds")
    site = root / "public"
    changed = integrate(site, snapshot)
    cached = write_changed(cache, encode(snapshot))
    errors, pages, refs = audit(site, root / "drafts/sitemap.xml", launched=True)
    if errors:
        raise ValueError("Site integrity failed: " + "; ".join(errors))
    return changed, cached, failures, pages, refs

if __name__ == "__main__":
    changed, cached, failures, pages, refs = prepare(ROOT)
    print(f"Changed site files: {changed}; snapshot changed: {cached}; failed feeds: {', '.join(failures) or 'none'}")
    print(f"Validated pages: {pages}; local references: {refs}")

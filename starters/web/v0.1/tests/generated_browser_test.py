"""Standalone generated-product browser acceptance, using disposable local fixtures."""
import functools
import http.server
import json
import pathlib
import subprocess
import tempfile
import threading
import unittest
from playwright.sync_api import sync_playwright, expect

INIT = pathlib.Path(__file__).resolve().parents[1] / "init.mjs"

class GeneratedProjects(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory(prefix="eden-generated-")
        cls.addClassCleanup(cls.temp.cleanup)
        cls.root = pathlib.Path(cls.temp.name)
        for name, identity, modules in [
            ("Minimal & Unique", "minimal-demo", []),
            ("Full Test Product", "full-demo", ["viewport", "input", "audio", "save-transfer"])
        ]:
            subprocess.run(["node", str(INIT), name, identity, str(cls.root / identity), *modules], check=True, capture_output=True, text=True)
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(cls.root)))
        cls.addClassCleanup(cls.server.server_close)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.addClassCleanup(cls.thread.join)
        cls.addClassCleanup(cls.server.shutdown)
        cls.url = f"http://127.0.0.1:{cls.server.server_port}/"
        cls.pw = sync_playwright().start()
        cls.addClassCleanup(cls.pw.stop)
        cls.browser = cls.pw.chromium.launch()
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.context = self.browser.new_context()
        self.addCleanup(self.context.close)
        self.page = self.context.new_page()
        self.errors = []
        self.unexpected = []
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        def route(r):
            if r.request.url.startswith(self.url + "minimal-demo/") or r.request.url.startswith(self.url + "full-demo/"):
                r.continue_()
            else:
                self.unexpected.append(r.request.url)
                r.abort()
        self.context.route("**/*", route)

    def tearDown(self):
        self.assertEqual(self.errors, [])
        self.assertEqual(self.unexpected, [])

    def open_product(self, identity):
        self.page.goto(self.url + identity + "/")
        expect(self.page.locator("#count")).to_have_text("0")

    def test_standalone_minimal_and_full(self):
        for identity, title in [("minimal-demo", "Minimal & Unique"), ("full-demo", "Full Test Product")]:
            self.open_product(identity)
            expect(self.page).to_have_title(title)
            expect(self.page.get_by_role("heading", level=1)).to_have_text(title)
            self.page.get_by_role("button", name="Add one").click()
            expect(self.page.locator("#count")).to_have_text("1")
            self.page.get_by_label("Reduce motion").check()
            self.page.reload()
            expect(self.page.locator("#count")).to_have_text("1")
            expect(self.page.get_by_label("Reduce motion")).to_be_checked()
            manifest = json.loads((self.root / identity / "eden-project.json").read_text())
            self.assertEqual(len(manifest["modules"]), 3 if identity == "minimal-demo" else 7)
            self.assertFalse((self.root / identity / "proving").exists())

    def test_same_origin_storage_isolation(self):
        self.open_product("minimal-demo")
        self.page.get_by_role("button", name="Add one").click()
        self.page.get_by_label("Reduce motion").check()
        self.open_product("full-demo")
        expect(self.page.get_by_label("Reduce motion")).not_to_be_checked()
        for _ in range(2):
            self.page.get_by_role("button", name="Add one").click()
        self.page.goto(self.url + "minimal-demo/")
        expect(self.page.locator("#count")).to_have_text("1")
        expect(self.page.get_by_label("Reduce motion")).to_be_checked()
        self.page.goto(self.url + "full-demo/")
        expect(self.page.locator("#count")).to_have_text("2")
        self.assertEqual(self.page.evaluate("localStorage.getItem('eden.web.demo.progress')"), None)

    def test_responsive_keyboard_and_invalid_save(self):
        self.open_product("minimal-demo")
        for width,height in [(320,640),(768,1024),(1440,900)]:
            self.page.set_viewport_size({"width":width,"height":height})
            self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        self.page.keyboard.press("Tab")
        expect(self.page.get_by_role("button", name="Add one")).to_be_focused()
        self.page.keyboard.press("Enter")
        expect(self.page.locator("#count")).to_have_text("1")
        self.page.evaluate("localStorage.setItem('eden.project.minimal-demo.progress','broken')")
        self.page.reload()
        self.page.get_by_role("button", name="Add one").click()
        expect(self.page.locator("#status")).to_contain_text("Not saved")
        self.assertEqual(self.page.evaluate("localStorage.getItem('eden.project.minimal-demo.progress')"),"broken")

if __name__ == "__main__":
    unittest.main(verbosity=2)

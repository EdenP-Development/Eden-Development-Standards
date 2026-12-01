import functools
import http.server
import pathlib
import threading
import unittest
from playwright.sync_api import sync_playwright, expect

ROOT = pathlib.Path(__file__).resolve().parents[1]

class BrowserTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.url = f"http://127.0.0.1:{cls.server.server_port}/"
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch()

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def setUp(self):
        self.context = self.browser.new_context()
        self.addCleanup(self.context.close)
        self.page = self.context.new_page()
        self.errors = []
        self.external = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        def route(request_route):
            if not request_route.request.url.startswith(self.url):
                self.external.append(request_route.request.url)
                request_route.abort()
            else:
                request_route.continue_()
        self.context.route("**/*", route)
        self.page.goto(self.url)
        expect(self.page.locator("#count")).to_have_text("0")

    def tearDown(self):
        self.assertEqual(self.errors, [])
        self.assertEqual(self.external, [])

    def test_progress_and_preferences_survive_reload(self):
        self.page.get_by_role("button", name="Add one").click()
        self.page.get_by_label("Reduce motion").check()
        self.page.reload()
        expect(self.page.locator("#count")).to_have_text("1")
        expect(self.page.get_by_label("Reduce motion")).to_be_checked()

    def test_unknown_version_preserved(self):
        raw = '{"version":2,"value":8}'
        self.page.evaluate("(raw) => localStorage.setItem('eden.web.demo.progress', raw)", raw)
        self.page.reload()
        self.page.get_by_role("button", name="Add one").click()
        expect(self.page.get_by_role("status")).to_contain_text("Not saved")
        self.assertEqual(self.page.evaluate("localStorage.getItem('eden.web.demo.progress')"), raw)

    def test_malformed_save_preserved(self):
        self.page.evaluate("localStorage.setItem('eden.web.demo.progress', 'broken')")
        self.page.reload()
        self.page.get_by_role("button", name="Add one").click()
        expect(self.page.get_by_role("status")).to_contain_text("Not saved")
        self.assertEqual(self.page.evaluate("localStorage.getItem('eden.web.demo.progress')"), "broken")

    def test_keyboard(self):
        self.page.keyboard.press("Tab")
        expect(self.page.get_by_role("button", name="Add one")).to_be_focused()
        self.page.keyboard.press("Enter")
        expect(self.page.locator("#count")).to_have_text("1")
        self.page.keyboard.press("Tab")
        expect(self.page.get_by_label("Reduce motion")).to_be_focused()
        self.page.keyboard.press("Space")
        expect(self.page.get_by_label("Reduce motion")).to_be_checked()

    def test_layout_at_three_sizes(self):
        for width, height in [(320, 640), (768, 1024), (1440, 900)]:
            with self.subTest(width=width):
                self.page.set_viewport_size({"width": width, "height": height})
                self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                button = self.page.get_by_role("button", name="Add one")
                expect(button).to_be_visible()
                self.assertGreaterEqual(button.bounding_box()["height"], 48)
                button.click()
        expect(self.page.locator("#count")).to_have_text("3")

if __name__ == "__main__":
    unittest.main(verbosity=2)

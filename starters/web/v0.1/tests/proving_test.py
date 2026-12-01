import functools,http.server,pathlib,threading,unittest
from playwright.sync_api import sync_playwright,expect
ROOT=pathlib.Path(__file__).resolve().parents[1]
class Proving(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT)))
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True);cls.thread.start()
        cls.url=f'http://127.0.0.1:{cls.server.server_port}/'
        cls.pw=sync_playwright().start();cls.browser=cls.pw.chromium.launch()
    @classmethod
    def tearDownClass(cls):
        cls.browser.close();cls.pw.stop();cls.server.shutdown();cls.server.server_close();cls.thread.join()
    def setUp(self):
        self.ctx=self.browser.new_context(viewport={'width':390,'height':844},has_touch=True)
        self.addCleanup(self.ctx.close);self.page=self.ctx.new_page();self.errors=[];self.external=[]
        self.page.on('pageerror',lambda e:self.errors.append(str(e)))
        def route(r):
            if r.request.url.startswith(self.url) or r.request.url.startswith('blob:'):r.continue_()
            else:self.external.append(r.request.url);r.abort()
        self.ctx.route('**/*',route);self.page.goto(self.url+'proving/');expect(self.page.locator('#position')).to_have_text('80,180')
    def tearDown(self):
        self.assertEqual(self.errors,[]);self.assertEqual(self.external,[])
    def test_keyboard_pause_and_persistence(self):
        p=self.page;p.locator('#field').focus();p.keyboard.down('ArrowRight')
        expect(p.locator('#position')).not_to_have_text('80,180')
        p.keyboard.up('ArrowRight');p.locator('#pause').click()
        pos=p.locator('#position').inner_text();p.locator('#field').focus();p.keyboard.press('ArrowRight')
        expect(p.locator('#position')).to_have_text(pos)
        p.locator('#save').click();expect(p.locator('#status')).to_have_text('Progress saved.')
        p.reload();expect(p.locator('#position')).to_have_text(pos)
    def test_transfer_confirmation_and_invalid_rejection(self):
        p=self.page;p.locator('#export').click();text=p.locator('#transfer').input_value()
        p.locator('#transfer').fill('bad');p.locator('#preview').click();expect(p.locator('#restore')).to_be_disabled()
        p.locator('#transfer').fill(text.replace('"score":0','"score":5'));p.locator('#preview').click()
        expect(p.locator('#score')).to_have_text('0');p.locator('#restore').click();expect(p.locator('#score')).to_have_text('5')
        self.assertEqual(p.evaluate("JSON.parse(localStorage.getItem('eden.proving.prior')).value.score"),0)
        self.assertEqual(p.evaluate("JSON.parse(localStorage.getItem('eden.proving.progress')).value.score"),5)
        p.reload();expect(p.locator('#score')).to_have_text('5')
        # Idle simulation must never award a target merely because a restored position overlaps it.
        p.wait_for_timeout(300);expect(p.locator('#score')).to_have_text('5')
        p.locator('#field').focus();p.keyboard.down('ArrowRight')
        expect(p.locator('#score')).to_have_text('6');p.keyboard.up('ArrowRight')
    def test_preferences_and_real_media_play(self):
        p=self.page;p.locator('#motion').check();p.locator('#mute').check();p.reload()
        expect(p.locator('#motion')).to_be_checked();expect(p.locator('#mute')).to_be_checked()
        p.locator('#tone').click();expect(p.locator('#status')).to_have_text('Effect: playing')
        p.locator('#musicPlay').click();expect(p.locator('#status')).to_have_text('Music: playing')
        p.locator('#musicStop').click();expect(p.locator('#status')).to_have_text('Music stopped.')
    def test_touch_canvas_and_responsive(self):
        p=self.page;box=p.locator('#field').bounding_box()
        p.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']/2)
        expect(p.locator('#position')).to_have_text('320,180')
        for w,h in [(320,640),(768,1024),(1440,900)]:
            p.set_viewport_size({'width':w,'height':h});self.assertTrue(p.evaluate('document.documentElement.scrollWidth<=innerWidth'))
if __name__=='__main__':unittest.main(verbosity=2)

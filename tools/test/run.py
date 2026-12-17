# Loads the extension into Chromium and exercises it. The test copy of the manifest holds site
# permission up front, because a script cannot perform the toolbar click that grants activeTab.
import json, shutil, subprocess, sys, time, os, tempfile
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1]; OUT = sys.argv[2]
ext = tempfile.mkdtemp(); shutil.copytree(ROOT + '/extension', ext, dirs_exist_ok=True)
m = json.load(open(ext + '/manifest.json')); m['host_permissions'] = ['http://*/*', 'https://*/*']
json.dump(m, open(ext + '/manifest.json', 'w'))
srv = subprocess.Popen([sys.executable, ROOT + '/tools/test/serve.py', ROOT]); time.sleep(1)
ok = True
def check(name, cond, extra=''):
    global ok; ok = ok and bool(cond); print(('PASS ' if cond else 'FAIL ') + name, extra)
try:
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), channel='chromium', headless=True,
            args=[f'--disable-extensions-except={ext}', f'--load-extension={ext}'], viewport={'width': 1100, 'height': 800})
        sw = ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event('serviceworker')
        ext_id = sw.url.split('/')[2]
        def tab_id(url): return sw.evaluate("async u => (await chrome.tabs.query({})).find(t => (t.url||'').startsWith(u)).id", url)
        state = "() => ({on: !!document.querySelector('style[data-wbf]'), splash: !!document.querySelector('.wbf-enter'), bg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily, marquee: !!document.querySelector('.wbf-marquee'), flat: document.querySelectorAll('[data-wbf-flat]').length, pics: document.querySelectorAll('[data-wbf-pic]').length, pageSees: typeof window.__waybackFilter})"

        for path in ('demo', 'csp', 'strict'):
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:8765/{path}.html')
            before = pg.evaluate("getComputedStyle(document.body).backgroundColor")
            tid = tab_id(f'http://127.0.0.1:8765/{path}')
            sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(500)
            s = pg.evaluate(state)
            check(f'{path}: filter applied', s['on'] and s['marquee'] and s['bg'] != before and 'Comic' in s['font'], json.dumps(s))
            check(f'{path}: badge shows on', sw.evaluate("id => chrome.action.getBadgeText({tabId:id})", tid) == "'98")
            pg.screenshot(path=f'{OUT}/{path}-splash.png')
            pg.click('.wbf-enter'); pg.mouse.move(300, 300); pg.mouse.move(360, 340); pg.wait_for_timeout(300)
            pg.screenshot(path=f'{OUT}/{path}-after.png', full_page=True)
            sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(400)
            s2 = pg.evaluate(state)
            left = pg.evaluate("document.querySelectorAll('.wbf-keep,[data-wbf-flat],[data-wbf-pic],.wbf-wrap,.wbf-rainbowtext').length")
            check(f'{path}: second click restores the page', (not s2['on']) and s2['bg'] == before and left == 0 and pg.title().startswith('Lumen'), f'leftover={left}')
            check(f'{path}: badge cleared', sw.evaluate("id => chrome.action.getBadgeText({tabId:id})", tid) == '')
            check(f'{path}: no page errors', not errs, str(errs))
            pg.close()

        # Chosen theme and extras are honoured
        sw.evaluate("() => chrome.storage.sync.set({theme:'Hot Pink Argyle', splash:false, sparkles:false})")
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8765/demo.html'); tid = tab_id('http://127.0.0.1:8765/demo')
        sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(400)
        s = pg.evaluate(state)
        check('settings: chosen theme used, splash skipped', s['bg'] == 'rgb(255, 0, 170)' and not s['splash'], json.dumps(s))
        pg.mouse.move(200, 200); pg.mouse.move(260, 240); pg.wait_for_timeout(100)
        check('settings: sparkles off', pg.evaluate("document.querySelectorAll('span.wbf-keep').length") == 0)
        pg.screenshot(path=f'{OUT}/pink.png'); pg.close()
        sw.evaluate("() => chrome.storage.sync.set({theme:'random', splash:true, sparkles:true})")

        # Always-on mode: off by default, then on
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8765/demo.html'); pg.wait_for_timeout(600)
        check('always-on: off by default', not pg.evaluate(state)['on']); pg.close()
        op = ctx.new_page(); op.set_viewport_size({'width': 440, 'height': 520}); op.goto(f'chrome-extension://{ext_id}/options.html'); op.wait_for_timeout(300)
        op.screenshot(path=f'{OUT}/options.png')
        op.check('#always'); op.wait_for_timeout(500)
        check('always-on: options switch registers it', op.evaluate("async () => (await chrome.scripting.getRegisteredContentScripts()).length") == 1 and op.evaluate("async () => (await chrome.storage.sync.get('always')).always") is True, op.inner_text('#status'))
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8765/csp.html'); pg.wait_for_timeout(900)
        s = pg.evaluate(state)
        check('always-on: new page is reskinned by itself, no splash', s['on'] and not s['splash'], json.dumps(s))
        pg.goto('http://127.0.0.1:8765/demo.html'); pg.wait_for_timeout(900)
        check('always-on: survives navigation', pg.evaluate(state)['on'])
        tid = tab_id('http://127.0.0.1:8765/demo'); sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(400)
        check('always-on: button still turns one page off', not pg.evaluate(state)['on']); pg.close()
        op.uncheck('#always'); op.wait_for_timeout(500)
        check('always-on: switching off unregisters it', op.evaluate("async () => (await chrome.scripting.getRegisteredContentScripts()).length") == 0)
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8765/demo.html'); pg.wait_for_timeout(700)
        check('always-on: off again', not pg.evaluate(state)['on']); pg.close()

        # Pages Chrome forbids
        pg = ctx.new_page(); pg.goto('chrome://version'); pg.bring_to_front(); tid = sw.evaluate("async () => (await chrome.tabs.query({active:true})).find(t => !t.url).id")
        sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(300)
        check('browser page: fails politely', sw.evaluate("id => chrome.action.getBadgeText({tabId:id})", tid) == 'n/a')
        ctx.close()
finally:
    srv.terminate()
print('ALL PASS' if ok else 'SOME FAILED')

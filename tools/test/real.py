# Optional: try the extension on one real page (argument 3), through the proxy in HTTPS_PROXY if set.
import json, shutil, sys, os, tempfile
from playwright.sync_api import sync_playwright
ROOT, OUT, URL = sys.argv[1], sys.argv[2], sys.argv[3]
ext = tempfile.mkdtemp(); shutil.copytree(ROOT + '/extension', ext, dirs_exist_ok=True)
m = json.load(open(ext + '/manifest.json')); m['host_permissions'] = ['http://*/*', 'https://*/*']
json.dump(m, open(ext + '/manifest.json', 'w'))
with sync_playwright() as p:
    kw = {}
    if os.environ.get('HTTPS_PROXY'): kw['proxy'] = {'server': os.environ['HTTPS_PROXY']}
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), channel='chromium', headless=True,
        args=[f'--disable-extensions-except={ext}', f'--load-extension={ext}'], viewport={'width': 1100, 'height': 800}, **kw)
    sw = ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event('serviceworker')
    sw.evaluate("() => chrome.storage.sync.set({splash:false, theme:'Deep Space'})")
    pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
    pg.goto(URL, wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(2500)
    print('title:', pg.title()); print('csp header:', (pg.evaluate("fetch(location.href).then(r => r.headers.get('content-security-policy'))") or '')[:160])
    pg.screenshot(path=OUT + '/real-before.png')
    tid = sw.evaluate("async () => (await chrome.tabs.query({active:true}))[0].id")
    sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(1500)
    print(pg.evaluate("() => ({on: !!document.querySelector('style[data-wbf]'), bg: getComputedStyle(document.body).backgroundColor, bgimg: getComputedStyle(document.body).backgroundImage.slice(0,30), flat: document.querySelectorAll('[data-wbf-flat]').length, pics: document.querySelectorAll('[data-wbf-pic]').length, h: document.documentElement.scrollHeight})"))
    print('console errors after:', [e for e in errs if 'wbf' in e.lower() or 'Content Security' in e][:5])
    pg.screenshot(path=OUT + '/real-after.png'); pg.screenshot(path=OUT + '/real-full.png', full_page=True)
    pg.evaluate("window.scrollTo(0, 900)"); pg.wait_for_timeout(300); pg.screenshot(path=OUT + '/real-after2.png')
    sw.evaluate("id => run(id, false)", tid); pg.wait_for_timeout(800); pg.evaluate("window.scrollTo(0, 0)")
    pg.screenshot(path=OUT + '/real-restored.png')
    print('restored leftover:', pg.evaluate("document.querySelectorAll('.wbf-keep,[data-wbf-flat],[data-wbf-pic],style[data-wbf]').length"))
    ctx.close()

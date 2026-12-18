# End-to-end test: loads the extension into Chromium and exercises it.
#   python3 tools/test/run.py "$PWD" /tmp/shots
# The test copy of the manifest holds site permission up front, because a script cannot perform the
# toolbar click that grants activeTab.
import json, shutil, subprocess, sys, time, tempfile
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1]; OUT = sys.argv[2]
ext = tempfile.mkdtemp(); shutil.copytree(ROOT + '/extension', ext, dirs_exist_ok=True)
m = json.load(open(ext + '/manifest.json')); m['host_permissions'] = ['http://*/*', 'https://*/*']
json.dump(m, open(ext + '/manifest.json', 'w'))
srv = subprocess.Popen([sys.executable, ROOT + '/tools/test/serve.py', ROOT]); time.sleep(1)
B = 'http://127.0.0.1:8765'
ok = True
def check(name, cond, extra=''):
    global ok; ok = ok and bool(cond); print(('PASS ' if cond else 'FAIL ') + name, '' if cond else extra)
STATE = """() => ({on: !!document.querySelector('style[data-wbf]') && document.querySelector('style[data-wbf]').textContent.length > 0,
  era: document.documentElement.getAttribute('data-wbf-era'), style: document.documentElement.getAttribute('data-wbf-style'), kind: document.documentElement.getAttribute('data-wbf-kind'), splash: !!document.querySelector('.wbf-splash'),
  bg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily,
  bar: !!document.querySelector('.wbf-bar-host'), pending: !!document.getElementById('wbf-pending'),
  secret: /SECRET/.test(document.body.innerText)})"""
LEFT = "document.querySelectorAll('[class*=wbf-],[data-wbf-hide],[data-wbf-flat],[data-wbf-pic],[data-wbf-nav],[data-wbf-head],[data-wbf-show],[data-wbf-h],[data-wbf-embed],[data-wbf-n],style[data-wbf]').length + document.documentElement.getAttributeNames().filter(a => a.startsWith('data-wbf')).length"
try:
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), channel='chromium', headless=True,
            args=[f'--disable-extensions-except={ext}', f'--load-extension={ext}', '--host-resolver-rules=MAP fixture.test 127.0.0.1'], viewport={'width': 1100, 'height': 800})
        sw = ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event('serviceworker')
        ext_id = sw.url.split('/')[2]
        def tab_id(url): return sw.evaluate("async u => (await chrome.tabs.query({})).find(t => (t.url||'').startsWith(u)).id", url)
        def badge(tid): return sw.evaluate("id => chrome.action.getBadgeText({tabId:id})", tid)
        def click_button(tid): sw.evaluate("id => run(id, false)", tid)
        def setting(k): return sw.evaluate("async k => (await chrome.storage.sync.get(k))[k]", k)

        # 1. Toggle on and off, on a plain page and behind two Content-Security-Policies
        for path in ('demo', 'csp', 'strict', 'news'):
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'{B}/{path}.html')
            before = pg.evaluate("getComputedStyle(document.body).backgroundColor"); title = pg.title()
            tid = tab_id(f'{B}/{path}')
            click_button(tid); pg.wait_for_timeout(500)
            s = pg.evaluate(STATE)
            check(f'{path}: filter applied in 1999 with the dial', s['on'] and s['era'] == 'geocities' and s['bar'] and s['bg'] != before and 'Comic' in s['font'], json.dumps(s))
            check(f'{path}: badge shows the year', badge(tid) == '1999', badge(tid))
            check(f'{path}: entrance screen shown', s['splash'])
            pg.click('.wbf-enter'); pg.mouse.move(300, 300); pg.mouse.move(360, 340); pg.wait_for_timeout(200)
            if path == 'news': check('news: hidden drawers, dialogs and utility-hidden text stay hidden', not pg.evaluate(STATE)['secret'])
            click_button(tid); pg.wait_for_timeout(400)
            s2 = pg.evaluate(STATE); left = pg.evaluate(LEFT)
            check(f'{path}: second click restores the page', (not s2['on']) and s2['bg'] == before and left == 0 and pg.title() == title, f'leftover={left} {json.dumps(s2)}')
            check(f'{path}: badge cleared, no page errors', badge(tid) == '' and not errs, str(errs))
            pg.close()

        # 2. The dial: every era applies, the keys work, the choice is remembered
        pg = ctx.new_page(); pg.goto(f'{B}/news.html'); tid = tab_id(f'{B}/news')
        sw.evaluate("() => chrome.storage.sync.set({splash:false})")
        click_button(tid); pg.wait_for_timeout(400)
        eras = pg.evaluate("document.querySelector('.wbf-bar-host').shadowRoot.querySelectorAll('.ticks button').length")
        ORDER = ['archive','teletype','plato','bbs','mosaic','netscape','geocities','phone','portal','profile','web2','skeuo','flat','consent','now','answer','agent','after']
        check('dial: eighteen stops', eras == 18, str(eras))
        for i in range(6): pg.keyboard.press('['); pg.wait_for_timeout(150)
        check('dial: [ walks back to 1934', pg.evaluate(STATE)['era'] == 'archive' and badge(tid) == '1934', f"{pg.evaluate(STATE)['era']} {badge(tid)}")
        order = ['archive']
        for i in range(17):
            pg.keyboard.press(']'); pg.wait_for_timeout(180); order.append(pg.evaluate(STATE)['era'])
        check('dial: ] walks forward through every era in order', order == ORDER, str(order))
        pg.wait_for_timeout(900)
        check('dial: choice saved for next time', setting('era') == 'after' and badge(tid) == '2126', f"{setting('era')} {badge(tid)}")
        hidden = "getComputedStyle(document.querySelector('main')).display == 'none' || !document.querySelector('main').offsetParent"
        drawn = pg.evaluate("(() => { const c = document.querySelector('.wbf-layer canvas'); if (!c) return 0; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4000) if (d[i] + d[i+1] + d[i+2] > 60) n++; return n; })()")
        check('2126: no page, a drawing instead', pg.evaluate(hidden) and drawn > 5, f'drawn={drawn}')
        pg.click('.wbf-layer .wbf-human'); pg.wait_for_timeout(100)
        check('2126: the words come back on request', pg.evaluate("!!document.querySelector('main').offsetParent"))
        pg.keyboard.press('['); pg.wait_for_timeout(250)
        check('2040: page body hidden until asked for', pg.evaluate(STATE)['era'] == 'agent' and pg.evaluate(hidden))
        pg.click('.wbf-top .wbf-human'); pg.wait_for_timeout(100)
        check('2040: human view on request', pg.evaluate("!!document.querySelector('main').offsetParent"))
        pg.keyboard.press('['); pg.keyboard.press('['); pg.wait_for_timeout(250)
        check('now: page shown untouched, dial kept', pg.evaluate(STATE)['era'] == 'now' and not pg.evaluate(STATE)['on'] and pg.evaluate(STATE)['bar'])

        # 2b. Styles: matched to the kind of site, cycled with the backslash key, remembered per site
        for i in range(11): pg.keyboard.press('['); pg.wait_for_timeout(150)
        s = pg.evaluate(STATE)
        check('styles: a news site is recognised and 1985 opens as teletext', s['kind'] == 'news' and s['era'] == 'bbs' and s['style'] == 'teletext', json.dumps(s))
        for i in range(5): pg.keyboard.press(']'); pg.wait_for_timeout(150)
        s = pg.evaluate(STATE)
        check('styles: 2002 opens as the news portal', s['era'] == 'portal' and s['style'] == 'news', json.dumps(s))
        label = "document.querySelector('.wbf-bar-host').shadowRoot.querySelector('.style').textContent"
        check('styles: the dial names the style', 'News portal' in pg.evaluate(label), pg.evaluate(label))
        cyc = [s['style']]
        for i in range(5):
            pg.keyboard.press('\\'); pg.wait_for_timeout(200); cyc.append(pg.evaluate(STATE)['style'])
        check('styles: backslash goes round all five 2002 styles and back', cyc == ['news', 'store', 'directory', 'intro', 'board', 'news'], str(cyc))
        pg.evaluate("document.querySelector('.wbf-bar-host').shadowRoot.querySelector('.style').click()"); pg.wait_for_timeout(200)
        check('styles: so does the button on the dial', pg.evaluate(STATE)['style'] == 'store')
        pg.keyboard.press(']'); pg.wait_for_timeout(150); pg.keyboard.press('['); pg.wait_for_timeout(200)
        check('styles: the choice survives leaving the era and coming back', pg.evaluate(STATE)['style'] == 'store')
        pg.reload(); pg.wait_for_timeout(1500)        # the tab is being followed, so no click is needed
        s = pg.evaluate(STATE)
        check('styles: and a reload of the site', s['era'] == 'portal' and s['style'] == 'store' and badge(tid) == '2002', json.dumps(s) + badge(tid))
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        total = 0
        for i in range(8): pg.keyboard.press('['); pg.wait_for_timeout(120)
        for e in range(18):
            first = pg.evaluate(STATE)['style']; n = 0
            while True:
                n += 1; total += 1
                wide = pg.evaluate("document.documentElement.scrollWidth")
                if wide > 1110: errs.append(f"{pg.evaluate(STATE)['era']}/{pg.evaluate(STATE)['style']} is {wide}px wide")
                pg.keyboard.press('\\'); pg.wait_for_timeout(120)
                if pg.evaluate(STATE)['style'] == first or n > 8: break
            pg.keyboard.press(']'); pg.wait_for_timeout(150)
        check('styles: all of them apply without an error or a sideways scrollbar', total >= 60 and not errs, f'{total} styles, {errs}')
        pg.evaluate("document.querySelector('.wbf-bar-host').shadowRoot.querySelector('.quit').click()"); pg.wait_for_timeout(300)
        check('dial: X turns the filter off and clears the badge', pg.evaluate(LEFT) == 0 and badge(tid) == '', f'{pg.evaluate(LEFT)} {badge(tid)}')
        pg.close()

        # 3. Settings: style choice, sparkles, counter and guestbook
        sw.evaluate("() => chrome.storage.local.clear()")           # forget the styles chosen for this host above
        sw.evaluate("() => chrome.storage.sync.set({era:'geocities', splash:false, sparkles:false})")
        pg = ctx.new_page(); pg.goto(f'{B}/demo.html'); tid = tab_id(f'{B}/demo')
        click_button(tid); pg.wait_for_timeout(400)
        s = pg.evaluate(STATE)
        check('settings: a company page opens 1999 under the sky, entrance screen skipped', s['kind'] == 'corporate' and s['style'] == 'sky' and s['bg'] == 'rgb(102, 204, 255)' and not s['splash'], json.dumps(s))
        pg.mouse.move(200, 200); pg.mouse.move(260, 240); pg.wait_for_timeout(100)
        check('settings: sparkles off', pg.evaluate("document.querySelectorAll('.wbf-sparkle').length") == 0)
        n1 = pg.evaluate("document.querySelector('.wbf-counter').textContent")
        pg.fill('.wbf-gb-form input >> nth=0', 'Tester'); pg.fill('.wbf-gb-form input >> nth=1', 'hello from the test'); pg.click('.wbf-gb-form button'); pg.wait_for_timeout(200)
        pg.reload(); pg.wait_for_timeout(1500)
        n2 = pg.evaluate("document.querySelector('.wbf-counter').textContent")
        check('counter: goes up by one per visit', int(n2) == int(n1) + 1, f'{n1} -> {n2}')
        check('guestbook: entry is still there after a reload', 'hello from the test' in pg.inner_text('.wbf-gb-list'))
        pg.screenshot(path=f'{OUT}/ext-geocities.png'); pg.close()
        sw.evaluate("() => chrome.storage.sync.set({splash:true, sparkles:true})")

        # 3b. Following links
        sw.evaluate("() => chrome.storage.sync.set({splash:false})")
        pg = ctx.new_page(); pg.goto(f'{B}/demo.html'); tid = tab_id(f'{B}/demo')
        click_button(tid); pg.wait_for_timeout(400)
        pg.evaluate(f"location.href = '{B}/news.html'"); pg.wait_for_timeout(1500)
        s = pg.evaluate(STATE)
        check('follow: the next page in the tab is dressed too, with nothing left hiding it', s['on'] and s['era'] == 'geocities' and not s['pending'] and not s['splash'] and badge(tid) == '1999', json.dumps(s) + badge(tid))
        pg.evaluate(f"location.href = '{B}/login'"); pg.wait_for_timeout(1500)
        s = pg.evaluate(STATE)
        check('follow: sign-in pages are left alone and visible', not s['on'] and not s['pending'] and pg.evaluate("getComputedStyle(document.body).opacity") == '1', json.dumps(s))
        pg.evaluate(f"location.href = '{B}/csp.html'"); pg.wait_for_timeout(1500)
        check('follow: and picks up again on the page after', pg.evaluate(STATE)['on'])
        other = ctx.new_page(); other.goto(f'{B}/demo.html'); other.wait_for_timeout(800)
        check('follow: other tabs are not affected', not other.evaluate(STATE)['on']); other.close()
        pg.evaluate("document.querySelector('.wbf-bar-host').shadowRoot.querySelector('.quit').click()"); pg.wait_for_timeout(300)
        pg.evaluate(f"location.href = '{B}/news.html'"); pg.wait_for_timeout(1500)
        s = pg.evaluate(STATE)
        check('follow: switching off ends it', not s['on'] and not s['pending'], json.dumps(s))
        click_button(tid); pg.wait_for_timeout(400)
        sw.evaluate("() => chrome.storage.sync.set({follow:false})")
        pg.evaluate(f"location.href = '{B}/demo.html'"); pg.wait_for_timeout(1500)
        check('follow: can be turned off in the options', not pg.evaluate(STATE)['on'])
        sw.evaluate("() => chrome.storage.sync.set({follow:true, splash:true})"); pg.close()

        # 4. Live mode
        pg = ctx.new_page(); pg.goto(f'{B}/demo.html'); pg.wait_for_timeout(600)
        check('live mode: off by default', not pg.evaluate(STATE)['on']); pg.close()
        op = ctx.new_page(); op.set_viewport_size({'width': 580, 'height': 900}); op.goto(f'chrome-extension://{ext_id}/options.html'); op.wait_for_timeout(300)
        op.screenshot(path=f'{OUT}/options.png', full_page=True)
        op.check('#always'); op.wait_for_timeout(600)
        reg = op.evaluate("async () => (await chrome.scripting.getRegisteredContentScripts()).map(s => [s.runAt, (s.excludeMatches||[]).length])")
        check('live mode: switch registers it, before the page draws, with exceptions', len(reg) == 1 and reg[0][0] == 'document_start' and reg[0][1] >= 5, str(reg))
        pg = ctx.new_page(); pg.goto(f'{B}/csp.html'); pg.wait_for_timeout(1200)
        s = pg.evaluate(STATE)
        check('live mode: new page arrives already reskinned, no entrance screen, nothing left hiding it', s['on'] and not s['splash'] and not s['pending'], json.dumps(s))
        check('live mode: page is visible', pg.evaluate("getComputedStyle(document.body).opacity") == '1')
        pg.goto(f'{B}/login'); pg.wait_for_timeout(1200)
        s = pg.evaluate(STATE)
        check('live mode: sign-in pages are left alone and visible', not s['on'] and not s['pending'] and pg.evaluate("getComputedStyle(document.body).opacity") == '1', json.dumps(s))
        pg.goto(f'{B}/demo.html'); pg.wait_for_timeout(1200)
        tid = tab_id(f'{B}/demo'); click_button(tid); pg.wait_for_timeout(400)
        check('live mode: the button still turns one page off', not pg.evaluate(STATE)['on'])
        # "Never here" from the dial, on a second site
        F = 'http://fixture.test:8765'
        pg.goto(f'{F}/demo.html'); pg.wait_for_timeout(1200)
        check('live mode: a second site is reskinned too', pg.evaluate(STATE)['on'])
        pg.evaluate("document.querySelector('.wbf-bar-host').shadowRoot.querySelector('.never').click()"); pg.wait_for_timeout(900)
        check('never here: filter off and the site added to the exceptions', not pg.evaluate(STATE)['on'] and 'fixture.test' in (setting('exclude') or []), str(setting('exclude')))
        pg.reload(); pg.wait_for_timeout(1200)
        s = pg.evaluate(STATE)
        check('never here: the site is left alone from then on, and visible', not s['on'] and not s['pending'] and pg.evaluate("getComputedStyle(document.body).opacity") == '1', json.dumps(s))
        pg.goto(f'{B}/demo.html'); pg.wait_for_timeout(1200)
        check('exceptions: other sites are still reskinned', pg.evaluate(STATE)['on']); pg.close()
        op.fill('#newsite', 'https://www.Example.org/some/page'); op.click('#addsite button'); op.wait_for_timeout(700)
        check('exceptions: an address typed in the options is tidied and saved', 'example.org' in (setting('exclude') or []), str(setting('exclude')))
        reg = op.evaluate("async () => (await chrome.scripting.getRegisteredContentScripts())[0].excludeMatches")
        check('exceptions: live mode skips them before the page loads', '*://*.fixture.test/*' in reg and '*://*.example.org/*' in reg, str(reg))
        op.uncheck('#always'); op.wait_for_timeout(600)
        check('live mode: switching off unregisters it', op.evaluate("async () => (await chrome.scripting.getRegisteredContentScripts()).length") == 0)
        pg = ctx.new_page(); pg.goto(f'{B}/demo.html'); pg.wait_for_timeout(800)
        check('live mode: off again', not pg.evaluate(STATE)['on']); pg.close()

        # 5. Pages Chrome forbids
        pg = ctx.new_page(); pg.goto('chrome://version'); pg.bring_to_front()
        tid = sw.evaluate("async () => (await chrome.tabs.query({active:true})).find(t => !t.url).id")
        click_button(tid); pg.wait_for_timeout(300)
        check('browser page: fails politely', badge(tid) == 'n/a')
        ctx.close()
finally:
    srv.terminate()
print('ALL PASS' if ok else 'SOME FAILED')
sys.exit(0 if ok else 1)

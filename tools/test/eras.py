# Screenshot every era on a page (file path or URL), in a plain browser with no extension.
# Optional 4th argument: a comma-separated list of era ids. Uses the proxy in HTTPS_PROXY for URLs.
import sys, json, os
from playwright.sync_api import sync_playwright
ROOT, OUT, PAGE = sys.argv[1], sys.argv[2], sys.argv[3]
only = sys.argv[4].split(',') if len(sys.argv) > 4 else None
url = PAGE if PAGE.startswith('http') else 'file://' + PAGE
tag = PAGE.rstrip('/').split('/')[-1].split('.')[0] or 'page'
with sync_playwright() as p:
    kw = {'proxy': {'server': os.environ['HTTPS_PROXY']}} if PAGE.startswith('http') and os.environ.get('HTTPS_PROXY') else {}
    b = p.chromium.launch(**kw); pg = b.new_page(viewport={'width': 1100, 'height': 800}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type in ('error', 'warning') and 'Wayback' in m.text else None)
    pg.goto(url, wait_until='domcontentloaded', timeout=60000); pg.wait_for_timeout(2500 if PAGE.startswith('http') else 400)
    before = pg.evaluate("document.body.innerText.length")
    pg.evaluate("window.__waybackOptions = {era:'geocities', splash:false, theme:'Deep Space'}")
    pg.evaluate(open(ROOT + '/wayback.js').read()); pg.wait_for_timeout(300)      # evaluate, so a page's script policy can't block it
    eras = pg.evaluate("window.__waybackFilter.eras")
    for e in eras:
        if only and e not in only: continue
        pg.evaluate("e => window.__waybackFilter.setEra(e)", e); pg.wait_for_timeout(3200 if e in ('mosaic','netscape','geocities','portal') else 500)
        info = pg.evaluate("() => ({h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, secret: /SECRET/.test(document.body.innerText), reveal: /fades in when you scroll/.test(document.body.innerText), bar: !!document.querySelector('.wbf-bar-host')})")
        print(e, json.dumps(info))
        pg.screenshot(path=f'{OUT}/{tag}-{e}.png', full_page=True)
    pg.evaluate("window.__waybackFilter.off(); window.__waybackFilter = null"); pg.wait_for_timeout(200)
    left = pg.evaluate("document.querySelectorAll('[class*=wbf-],[data-wbf-hide],[data-wbf-flat],[data-wbf-pic],[data-wbf-nav],[data-wbf-show],[data-wbf-h],[data-wbf-embed],style[data-wbf]').length + document.documentElement.getAttributeNames().filter(a => a.startsWith('data-wbf')).length")
    print('restored: leftover', left, 'text same', pg.evaluate("document.body.innerText.length") == before, 'errors', errs)
    b.close()

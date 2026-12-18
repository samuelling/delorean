// ---- The era dial: a small control bar that stays put while the page around it changes decade ---
// It lives in a shadow root, so neither the page's CSS nor an era's CSS can restyle it.
var bar = null;
function makeBar() {
  var hostEl = el('div', 'wbf-keep wbf-bar-host');
  var css = { position: 'fixed', left: '50%', bottom: 'calc(14px + env(safe-area-inset-bottom, 0px))', transform: 'translateX(-50%)', 'z-index': '2147483647', margin: '0', padding: '0', border: '0', background: 'none', width: 'auto', height: 'auto', display: 'block', opacity: '1', visibility: 'visible', filter: 'none', 'max-width': 'calc(100vw - 16px)' };
  Object.keys(css).forEach(function (k) { hostEl.style.setProperty(k, css[k], 'important'); });
  var sh = hostEl.attachShadow({ mode: 'open' });
  sh.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    '*{box-sizing:border-box}' +
    '.bar{display:flex;align-items:center;gap:4px;background:#15161a;color:#f1f1f4;border:1px solid #4a4b55;border-radius:999px;padding:5px 8px;' +
      'font:13px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.5);white-space:nowrap}' +
    'button,a{all:unset;box-sizing:border-box;cursor:pointer;padding:7px 10px;border-radius:999px;min-width:30px;min-height:30px;text-align:center;color:#f1f1f4;font:inherit;display:inline-flex;align-items:center;justify-content:center;gap:5px}' +
    'button:hover,a:hover{background:#2d2e37}' +
    'button:focus-visible,a:focus-visible{outline:2px solid #7fffd4;outline-offset:1px}' +
    'button[aria-pressed=true]{background:#1f5b4c}' +
    '.when{display:flex;flex-direction:column;align-items:center;min-width:150px;padding:0 4px}' +
    '.year{font:700 15px/1.1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#7fffd4;font-variant-numeric:tabular-nums}' +
    '.name{font-size:11px;color:#c9cad3}' +
    '.ticks{display:flex;gap:4px;align-items:center;padding:0 6px}' +
    '.ticks button{min-width:0;min-height:0;width:9px;height:9px;padding:0;border-radius:50%;background:#555661}' +
    '.ticks button.on{background:#7fffd4}' +
    '.ticks button.future{border-radius:2px}' +
    '.sep{width:1px;height:20px;background:#4a4b55;margin:0 2px}' +
    '.style{border:1px solid #4a4b55;font-size:12px;padding:5px 10px;max-width:190px;overflow:hidden;text-overflow:ellipsis}.style b{color:#7fffd4;font-weight:600}' +
    '.real{color:#9ccfff}' +
    '@media (max-width:900px){.ticks{display:none}}' +
    // phones: the essentials only, with the style button as just its arrow
    '@media (max-width:760px){.name,.real,.never,.sep,.sn{display:none}.when{min-width:52px}.style{padding:5px 9px}.bar{gap:2px}button,a{min-width:36px;min-height:36px}}' +
    '</style>' +
    '<div class="bar" role="toolbar" aria-label="Delorean era dial">' +
      '<button class="prev" title="Earlier era  [" aria-label="Earlier era">\u25C0</button>' +
      '<div class="when" aria-live="polite"><span class="year"></span><span class="name"></span></div>' +
      '<button class="next" title="Later era  ]" aria-label="Later era">\u25B6</button>' +
      '<div class="ticks"></div>' +
      '<button class="style" title="Another style from this era"></button>' +
      '<span class="sep"></span>' +
      '<button class="music" title="Music" aria-pressed="false">\u266A</button>' +
      '<a class="real" target="_blank" rel="noopener" title="Open the Internet Archive\u2019s real capture of this page"></a>' +
      '<button class="never" title="Never run Delorean on this site">Never here</button>' +
      '<button class="quit" title="Back to the present (turn the filter off)" aria-label="Turn the filter off">\u2715</button>' +
    '</div>';
  var $ = function (q) { return sh.querySelector(q); };
  var ticks = $('.ticks');
  ERAS.forEach(function (E) {
    var b = el('button', E.future ? 'future' : '');
    b.title = E.label + ' \u00b7 ' + E.name; b.setAttribute('aria-label', E.label + ', ' + E.name);
    b.addEventListener('click', function () { choose(E.id); });
    ticks.appendChild(b);
  });
  function idx() { return ERAS.indexOf(cur); }
  function choose(id) { sset('era', id); tell({ type: 'wbf-era', era: id }); setEra(id, false); }
  function stepEra(d) { var i = Math.max(0, Math.min(ERAS.length - 1, idx() + d)); if (ERAS[i] !== cur) choose(ERAS[i].id); }
  $('.style').addEventListener('click', function () { nextStyle(); });
  $('.prev').addEventListener('click', function () { stepEra(-1); });
  $('.next').addEventListener('click', function () { stepEra(1); });
  $('.music').addEventListener('click', function () {
    if (snd.on) stopMusic(); else playMusic((cur && prop('tune')) || 'ambient');
    update();
  });
  $('.quit').addEventListener('click', function () { if (w[KEY]) { w[KEY].off(); w[KEY] = null; } tell({ type: 'wbf-off' }); });
  $('.never').addEventListener('click', function () {
    tell({ type: 'wbf-exclude', host: w.location.hostname });
    if (w[KEY]) { w[KEY].off(); w[KEY] = null; }
    tell({ type: 'wbf-off' });
  });
  if (!ext) $('.never').style.display = 'none';
  function key(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (e.key === '[') stepEra(-1); else if (e.key === ']') stepEra(1); else if (e.key === '\\') nextStyle();
  }
  doc.addEventListener('keydown', key, true);
  cleanups.push(function () { doc.removeEventListener('keydown', key, true); });

  function update() {
    var i = idx(), E = cur;
    $('.year').textContent = E.label;
    $('.name').textContent = E.name;
    $('.prev').disabled = i <= 0; $('.next').disabled = i >= ERAS.length - 1;
    $('.prev').style.opacity = i <= 0 ? '.35' : '1'; $('.next').style.opacity = i >= ERAS.length - 1 ? '.35' : '1';
    Array.prototype.forEach.call(ticks.children, function (b, k) { b.className = (ERAS[k].future ? 'future ' : '') + (k === i ? 'on' : ''); });
    var sb = $('.style'), many = E.styles.length > 1 && curStyle;
    sb.style.display = many ? '' : 'none';
    if (many) {
      var at = E.styles.indexOf(curStyle) + 1;
      sb.innerHTML = '<b>\u21BB</b><span class="sn"> ' + esc(curStyle.name) + '</span>';
      var why = PAGE.kind === 'general' ? '' : ' This looks like a ' + ({ news: 'news', reference: 'reference', code: 'code', shop: 'shopping', social: 'social', media: 'media', personal: 'personal', corporate: 'company', app: 'web app' }[PAGE.kind]) + ' site, which decides the style that opens first.';
      sb.title = 'Style ' + at + ' of ' + E.styles.length + ' for ' + E.label + '. Click for the next one.' + why;
      sb.setAttribute('aria-label', E.label + ' style: ' + curStyle.name + '. Click for the next style.');
    }
    $('.music').setAttribute('aria-pressed', snd.on ? 'true' : 'false');
    $('.music').title = snd.on ? 'Music is on. Click to stop it.' : 'Play this era\u2019s music';
    var real = $('.real');
    var here = w.location.origin + w.location.pathname;      // no query string or fragment: those can hold private tokens
    if (E.year >= 1996 && !E.future && E.id !== 'now' && /^https?:/.test(w.location.protocol)) {
      real.style.display = '';
      real.textContent = 'Real ' + E.year + ' \u2197';
      real.href = 'https://web.archive.org/web/' + E.year + '0615000000/' + here;
    } else if (E.year >= 1985 && !E.future && E.id !== 'now' && /^https?:/.test(w.location.protocol)) {
      real.style.display = '';
      real.textContent = 'Earliest capture \u2197';
      real.href = 'https://web.archive.org/web/19960101000000/' + here;
    } else {
      real.style.display = 'none';
    }
  }
  root.appendChild(hostEl);
  cleanups.push(function () { if (hostEl.parentNode) hostEl.parentNode.removeChild(hostEl); });
  return { update: update, el: hostEl };
}

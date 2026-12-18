// ---- 2126: a guess a century out. There is no page, no site, and probably no screen. -----------------
// What a publisher has to say reaches you some other way: as something overhead, something you find
// you already know, the weather of a place, or a single mark. A 2026 screen can only draw a picture
// of that, so each form here is a picture, made by rule from this page's own headings. No AI is used.
// The page itself is put away; "as words" brings it back.

function seeded(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function wrapLines(g, text, maxW) {
  var words = String(text).split(/\s+/), lines = [], line = '';
  words.forEach(function (wd) { var test = line ? line + ' ' + wd : wd; if (g.measureText(test).width > maxW && line) { lines.push(line); line = wd; } else line = test; });
  if (line) lines.push(line);
  return lines;
}
function afterCss(bg, ink, dim) {
  return 'html,body{background:' + bg + ';color:' + ink + '}' +
    'body{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-size:18px;line-height:1.6;max-width:640px;padding:70px 24px 140px}' +
    'h1,h2,h3{font-weight:normal;font-size:24px;margin:1.4em 0 .3em}h4,h5,h6{font-size:18px;font-weight:normal;font-style:italic}' +
    'a:link,a:visited,a:link *,a:visited *{color:' + ink + ';text-decoration:underline;text-decoration-color:' + dim + ';text-underline-offset:3px}' +
    'img,svg,iframe,video,canvas:not(.wbf-sprite):not(.wbf-scene){display:none}button,input,select,textarea{background:transparent;color:' + ink + ';border:1px solid ' + dim + ';font:inherit;font-size:15px;padding:2px 10px}' +
    'table{border:0}td,th{border-bottom:1px solid ' + dim + '}hr{border:0;border-top:1px solid ' + dim + ';height:0;margin:1.4em 0}' +
    'html[data-wbf-human] .wbf-layer canvas,html[data-wbf-human] .wbf-tip,html[data-wbf-human] .wbf-said{display:none}html[data-wbf-human] .wbf-layer{pointer-events:none;position:fixed}' +
    '.wbf-layer{z-index:5;overflow:hidden;background:' + bg + '}html[data-wbf-human] .wbf-layer{background:transparent}.wbf-layer canvas{display:block;width:100%;height:100%;cursor:crosshair}' +
    '.wbf-said{position:absolute;left:28px;bottom:78px;max-width:min(520px,calc(100% - 56px));font:italic 17px/1.5 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;color:' + ink + ';pointer-events:none;text-shadow:0 0 12px ' + bg + ',0 0 4px ' + bg + '}' +
    '.wbf-said small{display:block;font:11px/1.5 ui-monospace,Menlo,Consolas,monospace;font-style:normal;letter-spacing:2px;text-transform:uppercase;color:' + dim + ';margin-bottom:8px}' +
    '.wbf-words{position:absolute;right:28px;top:24px;pointer-events:auto;background:transparent;color:' + dim + ';border:1px solid ' + dim + ';border-radius:999px;font:11px ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px;text-transform:uppercase;padding:7px 16px;cursor:pointer}.wbf-words:hover{color:' + ink + ';border-color:' + ink + '}' +
    '.wbf-tip{position:absolute;max-width:300px;font:15px/1.4 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;color:' + ink + ';pointer-events:none;opacity:0;transition:opacity .25s;text-shadow:0 0 10px ' + bg + ',0 0 3px ' + bg + '}.wbf-tip.wbf-in{opacity:1}.wbf-tip small{display:block;font-size:12px;color:' + dim + ';margin-top:3px}' +
    '.wbf-foot{font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;color:' + dim + ';margin-top:60px}';
}
// Sets up the full-window drawing: canvas, the line of explanation, the hover label, the way back
// to words. `scene(g, W, H, t, mouse, items)` draws one frame and returns the item under the pointer.
function afterScene(said, scene, onClick) {
  var items = (PAGE.heads.length ? PAGE.heads : [{ t: PAGE.title, h: '', p: '' }]).slice(0, 36);
  var layer = el('div', 'wbf-keep wbf-layer'), cv = el('canvas', 'wbf-scene'), g = cv.getContext('2d');
  var tip = el('div', 'wbf-tip'), cap = el('div', 'wbf-said', '<small>2126 \u00b7 ' + esc(PAGE.site) + '</small>');
  cap.appendChild(doc.createTextNode(said));
  layer.appendChild(cv); layer.appendChild(tip); layer.appendChild(cap);
  layer.appendChild(humanToggle('As words', 'Put the words away', 'wbf-words'));
  doc.body.appendChild(layer);
  var W = 0, H = 0, dpr = Math.min(2, w.devicePixelRatio || 1), mouse = { x: -999, y: -999 }, hover = null, raf = 0, t0 = Date.now(), stopped = false;
  function size() { W = layer.clientWidth || w.innerWidth; H = layer.clientHeight || w.innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function frame() {
    if (stopped) return;
    if (!root.hasAttribute('data-wbf-human')) {
      hover = scene(g, W, H, calm ? 20000 : Date.now() - t0, mouse, items) || null;
      if (hover && hover.item) {
        tip.textContent = clip(hover.item.t, 140);
        if (hover.item.p) tip.appendChild(el('small', '', esc(clip(hover.item.p, 150))));
        tip.style.left = Math.max(12, Math.min(W - 312, hover.x + 16)) + 'px'; tip.style.top = Math.max(12, Math.min(H - 150, hover.y + 12)) + 'px';
        tip.classList.add('wbf-in'); cv.style.cursor = hover.item.h ? 'pointer' : 'crosshair';
      } else { tip.classList.remove('wbf-in'); cv.style.cursor = 'crosshair'; }
    }
    raf = calm ? 0 : w.requestAnimationFrame(frame);
  }
  function move(e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; if (calm) frame(); }
  function click() { if (onClick && onClick(hover, items) === true) return; if (hover && hover.item && hover.item.h) w.location.href = hover.item.h; }
  cv.addEventListener('mousemove', move); cv.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; if (calm) frame(); }); cv.addEventListener('click', click);
  w.addEventListener('resize', size);
  eraCleanups.push(function () { stopped = true; if (raf) w.cancelAnimationFrame(raf); w.removeEventListener('resize', size); });
  size(); frame();
  return { items: items, layer: layer };
}
var NOTE2126 = 'A guess at 2126, drawn by rule from this page\u2019s own headings. No AI was used.';

era({
  id: 'after', year: 2126, label: '2126', name: 'After the page', tune: 'ambient', noembed: true, future: true, pageoff: true,
  title: function () { return PAGE.site; },
  styles: [
    // Overhead. Each thing the page says is a star; the order it says them in is the line between.
    { id: 'sky', name: 'Overhead', fits: ['news', 'reference', 'code', 'general'],
      css: function () { return afterCss('#05060f', '#e8e6ff', '#6f6c96'); },
      build: function (T) {
        var rnd = seeded(hash(host + 'sky')), dust = [], pts = null;
        for (var i = 0; i < 420; i++) dust.push([rnd(), rnd(), 0.3 + rnd() * 1.1, rnd() * 6.28, 0.4 + rnd()]);
        afterScene('There is nothing to open. What ' + PAGE.site + ' knows is overhead tonight, in the order it was said. Look toward a point and you have it.', function (g, W, H, t, m, items) {
          if (!pts) { var r2 = seeded(hash(host + 'stars')); pts = items.map(function (it, k) { var a = k / items.length * 6.28 * 1.6 + r2() * 0.9, d = 0.16 + 0.3 * Math.sqrt((k + 1) / items.length) + r2() * 0.1; return { a: a, d: d, r: 1.6 + Math.min(3.4, (it.p || '').length / 60) + r2() }; }); }
          var bg = g.createRadialGradient(W * 0.5, H * 1.1, 0, W * 0.5, H * 1.1, H * 1.3);
          bg.addColorStop(0, 'hsl(' + PAGE.hue + ',55%,16%)'); bg.addColorStop(0.5, '#0a0b1e'); bg.addColorStop(1, '#05060f');
          g.fillStyle = bg; g.fillRect(0, 0, W, H);
          var rot = t * 0.000012, cx = W * 0.5, cy = H * 0.52, S = Math.min(W, H * 1.25);
          dust.forEach(function (d) {
            var a = Math.atan2(d[1] - 0.5, d[0] - 0.5) + rot * d[4], rr = Math.hypot(d[0] - 0.5, d[1] - 0.5) * Math.max(W, H) * 1.3;
            g.globalAlpha = 0.25 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.001 * d[4] + d[3])); g.fillStyle = '#cfd4ff';
            g.fillRect(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, d[2], d[2]);
          });
          var P = pts.map(function (p) { return { x: cx + Math.cos(p.a + rot) * p.d * S, y: cy + Math.sin(p.a + rot) * p.d * S * 0.8, r: p.r }; });
          g.globalAlpha = 0.22; g.strokeStyle = '#aab0ff'; g.lineWidth = 0.7; g.beginPath();
          P.forEach(function (p, k) { if (k) g.lineTo(p.x, p.y); else g.moveTo(p.x, p.y); }); g.stroke();
          var hit = null, best = 30;
          P.forEach(function (p, k) { var d = Math.hypot(p.x - m.x, p.y - m.y); if (d < best) { best = d; hit = k; } });
          P.forEach(function (p, k) {
            var tw = 0.75 + 0.25 * Math.sin(t * 0.002 + k * 1.7), on = k === hit;
            var halo = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * (on ? 9 : 5));
            halo.addColorStop(0, 'rgba(235,236,255,' + (on ? 0.95 : 0.55 * tw) + ')'); halo.addColorStop(0.25, 'hsla(' + ((PAGE.hue + 200) % 360) + ',90%,80%,' + (on ? 0.45 : 0.18) + ')'); halo.addColorStop(1, 'rgba(0,0,0,0)');
            g.globalAlpha = 1; g.fillStyle = halo; g.beginPath(); g.arc(p.x, p.y, p.r * (on ? 9 : 5), 0, 6.29); g.fill();
            g.fillStyle = '#fff'; g.beginPath(); g.arc(p.x, p.y, p.r * 0.55, 0, 6.29); g.fill();
            if (k === 0) { g.globalAlpha = 0.5; g.strokeStyle = '#fff'; g.lineWidth = 0.6; g.beginPath(); g.arc(p.x, p.y, p.r * 3.2, 0, 6.29); g.stroke(); }
          });
          g.globalAlpha = 1;
          return hit == null ? null : { item: items[hit], x: P[hit].x, y: P[hit].y };
        });
        T.foot.innerHTML = 'The ringed point is where the page began. ' + NOTE2126;
      } },

    // Remembered. Nobody sends you anything. One at a time, you find you already know it.
    { id: 'recall', name: 'Remembered', fits: ['personal', 'social', 'media', 'general'],
      css: function () { return afterCss('#120d0a', '#f3e6d4', '#8c7560'); },
      build: function (T) {
        var at = 0, since = 0, last = 0, seen = 0, HOLD = 5200;
        afterScene('Nothing arrives. Nobody published this to you and you did not go looking. You find, one thing at a time, that you already know it.', function (g, W, H, t, m, items) {
          if (!last) last = t;
          since += t - last; last = t;
          if (since > HOLD) { since = 0; at = (at + 1) % items.length; seen++; }
          var breath = 0.5 + 0.5 * Math.sin(t * 0.0006);
          g.fillStyle = '#120d0a'; g.fillRect(0, 0, W, H);
          var glow = g.createRadialGradient(W / 2, H * 0.46, 0, W / 2, H * 0.46, Math.max(W, H) * 0.6);
          glow.addColorStop(0, 'hsla(' + ((PAGE.hue % 60) + 15) + ',60%,' + (20 + breath * 6) + '%,1)'); glow.addColorStop(1, 'rgba(18,13,10,0)');
          g.fillStyle = glow; g.fillRect(0, 0, W, H);
          g.textAlign = 'center'; g.textBaseline = 'middle';
          var serif = '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif';
          for (var back = 3; back >= 1; back--) {                      // what you remembered a moment ago, going
            var it = items[(at - back + items.length * 4) % items.length];
            if (items.length <= back || seen < back) continue;
            var drift = back + since / HOLD, y = H * 0.2 - (drift - 1) * H * 0.07;
            g.globalAlpha = Math.max(0, 0.3 - drift * 0.085); g.fillStyle = '#f3e6d4'; g.font = 'italic ' + Math.max(12, 20 - drift * 3) + 'px ' + serif;
            g.fillText(clip(it.t, 70), W / 2, y);
          }
          var p = since / HOLD, a = calm ? 1 : Math.min(1, p * 4, (1 - p) * 5);
          var size = Math.max(22, Math.min(46, W / 22));
          g.font = size + 'px ' + serif;
          var lines = wrapLines(g, items[at].t, Math.min(W - 80, 760)).slice(0, 4), y0 = H * 0.46 - (lines.length - 1) * size * 0.62;
          g.globalAlpha = a * 0.6; g.fillStyle = '#8c7560'; g.font = '11px ui-monospace,Menlo,Consolas,monospace';
          g.fillText('Y O U   R E M E M B E R', W / 2, y0 - size * 1.3);
          g.globalAlpha = a; g.fillStyle = '#f3e6d4'; g.font = size + 'px ' + serif;
          lines.forEach(function (ln, k) { g.fillText(ln, W / 2, y0 + k * size * 1.24); });
          if (items[at].p) {
            g.globalAlpha = a * 0.62; g.font = 'italic ' + Math.max(14, size * 0.42) + 'px ' + serif;
            wrapLines(g, clip(items[at].p, 180), Math.min(W - 100, 620)).slice(0, 3).forEach(function (ln, k) { g.fillText(ln, W / 2, y0 + lines.length * size * 1.24 + 14 + k * size * 0.62); });
          }
          g.globalAlpha = 0.35; g.fillStyle = '#8c7560';
          items.forEach(function (x, k) { g.beginPath(); g.arc(W / 2 + (k - (items.length - 1) / 2) * 10, H * 0.46 + Math.min(H * 0.3, 240), k === at ? 2.4 : 1.2, 0, 6.29); g.fill(); });
          g.globalAlpha = 1; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
          return null;
        }, function () { since = HOLD + 1; return true; });
        T.foot.innerHTML = 'Click anywhere for the next memory. ' + NOTE2126;
      } },

    // Weather. The publisher is a place, and what it has to say today is the weather there.
    { id: 'weather', name: 'Weather', fits: ['shop', 'corporate', 'app', 'general'],
      css: function () { return afterCss('#0e1a24', '#eef4f2', '#7f98a3'); },
      build: function (T) {
        var rainy = Math.min(1, PAGE.links / Math.max(60, PAGE.words) * 3), drops = [], rnd = seeded(hash(host + 'rain'));
        for (var i = 0; i < Math.round(rainy * 260); i++) drops.push([rnd(), rnd(), 0.5 + rnd() * 0.8]);
        var hr = new Date().getHours(), night = hr < 6 || hr >= 20, ridges = null;
        var n = PAGE.heads.length, forecast = PAGE.site + ' today: ' + (n > 14 ? 'a crowded horizon' : n > 5 ? n + ' ridges in view' : 'open country') + ', ' +
          (rainy > 0.66 ? 'steady rain of links' : rainy > 0.3 ? 'light rain of links' : 'dry') + ', ' + (PAGE.words > 2500 ? 'a long day ahead' : PAGE.words > 700 ? 'an ordinary day' : 'over by noon') + '.';
        afterScene(forecast + ' You do not read it. You step outside.', function (g, W, H, t, m, items) {
          if (!ridges) ridges = items.slice(0, 8).map(function (it, k, arr) { var r = seeded(hash(it.t)); return { it: it, base: 0.42 + (k + 1) / (arr.length + 1) * 0.5, amp: 0.05 + r() * 0.07, f1: 1.2 + r() * 2.4, f2: 3 + r() * 5, ph: r() * 6.28, sp: (0.4 + r()) * (k % 2 ? 1 : -1) }; });
          var hue = PAGE.hue, sky = g.createLinearGradient(0, 0, 0, H);
          if (night) { sky.addColorStop(0, '#070b16'); sky.addColorStop(0.7, 'hsl(' + hue + ',35%,16%)'); sky.addColorStop(1, 'hsl(' + ((hue + 30) % 360) + ',40%,24%)'); }
          else { sky.addColorStop(0, 'hsl(' + ((hue + 190) % 360) + ',' + (50 - rainy * 30) + '%,' + (58 - rainy * 18) + '%)'); sky.addColorStop(0.75, 'hsl(' + ((hue + 20) % 360) + ',' + (70 - rainy * 40) + '%,' + (80 - rainy * 14) + '%)'); sky.addColorStop(1, 'hsl(' + hue + ',50%,80%)'); }
          g.fillStyle = sky; g.fillRect(0, 0, W, H);
          var sunR = 22 + Math.min(60, Math.log(PAGE.words + 10) * 6), sx = W * (0.22 + 0.5 * ((hr % 12) / 12)), sy = H * 0.26;
          var sg = g.createRadialGradient(sx, sy, 0, sx, sy, sunR * 4);
          sg.addColorStop(0, night ? 'rgba(240,244,255,.95)' : 'rgba(255,250,225,' + (1 - rainy * 0.5) + ')'); sg.addColorStop(0.25, night ? 'rgba(200,210,255,.18)' : 'rgba(255,235,170,.35)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
          g.fillStyle = sg; g.fillRect(sx - sunR * 4, sy - sunR * 4, sunR * 8, sunR * 8);
          function yOf(r, x) { var u = x / W; return H * (r.base - r.amp * (Math.sin(u * r.f1 * 6.28 + r.ph + t * 0.00004 * r.sp) * 0.65 + Math.sin(u * r.f2 * 6.28 + r.ph * 2.3) * 0.35) - r.amp * 0.3); }
          var hit = null;
          for (var k = ridges.length - 1; k >= 0; k--) { if (m.y >= yOf(ridges[k], m.x) && m.x >= 0) { hit = k; break; } }
          ridges.forEach(function (r, k) {
            var depth = (k + 1) / ridges.length, L = night ? 10 + (1 - depth) * 16 : 62 - depth * 44;
            g.fillStyle = 'hsl(' + ((hue + 150 + k * 8) % 360) + ',' + (18 + depth * 22) + '%,' + (k === hit ? L + 9 : L) + '%)';
            g.beginPath(); g.moveTo(0, H);
            for (var x = 0; x <= W + 8; x += 8) g.lineTo(x, yOf(r, x));
            g.lineTo(W, H); g.closePath(); g.fill();
          });
          g.strokeStyle = night ? 'rgba(190,210,255,.4)' : 'rgba(255,255,255,.55)'; g.lineWidth = 1; g.beginPath();
          drops.forEach(function (d) { var x = ((d[0] * W + t * 0.02 * d[2]) % W), y = ((d[1] * H + t * 0.5 * d[2]) % H); g.moveTo(x, y); g.lineTo(x - 2, y + 11 * d[2]); });
          g.stroke();
          return hit == null ? null : { item: ridges[hit].it, x: m.x, y: m.y };
        });
        T.foot.innerHTML = 'Each ridge is one heading; the rain is the page\u2019s links per word; the sun is as large as the page is long. ' + NOTE2126;
      } },

    // The mark. Everything the page says, folded into one sign and handed over whole.
    { id: 'mark', name: 'One mark', fits: ['code', 'app', 'reference', 'general'],
      css: function () { return afterCss('#0b0b0d', '#efe9d8', '#7d776a'); },
      build: function (T) {
        afterScene('The whole of ' + PAGE.site + ' is one mark. It is not read from left to right. Whoever is handed it has all of it at once.', function (g, W, H, t, m, items) {
          var rings = items.slice(0, 11), cx = W / 2, cy = H * 0.47, R0 = Math.min(W, H) * 0.075, step = Math.min((Math.min(W, H) * 0.42 - R0) / rings.length, 34);
          g.fillStyle = '#0b0b0d'; g.fillRect(0, 0, W, H);
          var d = Math.hypot(m.x - cx, m.y - cy), hit = d > R0 && d < R0 + step * rings.length ? Math.floor((d - R0) / step) : null;
          var gold = 'hsl(' + ((PAGE.hue % 50) + 28) + ',55%,68%)';
          g.lineCap = 'round';
          rings.forEach(function (it, k) {
            var r = R0 + step * (k + 0.5), txt = it.t.slice(0, 64), nCh = txt.length, rot = t * 0.00006 * (k % 2 ? 1 : -1) * (1 + 3 / (k + 2)) + k;
            g.globalAlpha = k === hit ? 1 : 0.72; g.strokeStyle = k === hit ? '#fff' : (k % 3 === 0 ? gold : '#efe9d8'); g.fillStyle = g.strokeStyle;
            g.lineWidth = 0.6; g.globalAlpha *= 0.35; g.beginPath(); g.arc(cx, cy, r - step * 0.42, 0, 6.29); g.stroke(); g.globalAlpha = k === hit ? 1 : 0.8;
            for (var c = 0; c < nCh; c++) {
              var code = txt.charCodeAt(c), a = rot + c / nCh * 6.28318, ca = Math.cos(a), sa = Math.sin(a);
              if (code === 32) continue;                                    // a space is a gap in the ring
              var kind = code % 5, len = step * (0.18 + (code % 7) / 7 * 0.5), r1 = r - step * 0.3;
              g.lineWidth = 1 + (code % 3) * 0.6;
              if (kind === 0) { g.beginPath(); g.arc(cx + ca * r, cy + sa * r, 1.6 + (code % 3), 0, 6.29); g.fill(); }
              else if (kind === 1) { g.beginPath(); g.arc(cx, cy, r + step * 0.1, a, a + 5.2 / nCh); g.stroke(); }
              else if (kind === 2) { g.beginPath(); g.moveTo(cx + ca * r1, cy + sa * r1); g.lineTo(cx + ca * (r1 + len), cy + sa * (r1 + len)); g.stroke(); g.beginPath(); g.arc(cx + ca * (r1 + len), cy + sa * (r1 + len), 1.4, 0, 6.29); g.fill(); }
              else { g.beginPath(); g.moveTo(cx + ca * r1, cy + sa * r1); g.lineTo(cx + ca * (r1 + len), cy + sa * (r1 + len)); g.stroke(); }
            }
          });
          g.globalAlpha = 1; g.strokeStyle = gold; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R0 * 0.82, 0, 6.29); g.stroke();
          g.fillStyle = '#efe9d8'; g.font = R0 * 0.95 + 'px "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(PAGE.site.charAt(0).toUpperCase(), cx, cy + R0 * 0.04); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
          return hit == null ? null : { item: rings[hit], x: m.x, y: m.y };
        });
        T.foot.innerHTML = 'Each ring is one heading, innermost first; each stroke is one of its letters. ' + NOTE2126;
      } }
  ]
});

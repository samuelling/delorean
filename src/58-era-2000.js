// ---- 2000: the web on a phone. A green screen 96 dots wide, numbered links and "Loading..." --------
// Phones of the time showed specially cut-down pages on tiny one-colour screens, a few short lines at a
// time, moved with arrow keys and two soft keys, over a connection that took seconds per page.

era({
  id: 'phone', year: 2000, label: '2000', name: 'The phone web', tune: 'ambient', navhide: true, headhide: true, noembed: true, pageoff: true,
  styles: [
    { id: 'mono', name: 'Mono phone', fits: [],
      title: function () { return PAGE.site + ' (mobile)'; },
      css: function () {
        return 'html{background:#cfd8dc radial-gradient(circle at 50% 30%,#eef2f3,#b0bcc2);background-attachment:fixed}' +
          'body{background:transparent;max-width:none;padding:0 0 120px}' +
          '.wbf-top{display:flex;flex-direction:column;align-items:center;padding:30px 0 0}' +
          '.wbf-phone{width:300px;background:linear-gradient(90deg,#2b3a44,#4a5b66 18%,#3b4a54 50%,#4a5b66 82%,#2b3a44);border-radius:60px 60px 80px 80px / 40px 40px 120px 120px;padding:34px 22px 40px;box-shadow:0 18px 40px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,255,255,.2)}' +
          '.wbf-ear{width:60px;height:8px;margin:0 auto 16px;border-radius:4px;background:#1b252c;box-shadow:inset 0 1px 2px #000}' +
          '.wbf-brand{text-align:center;font:bold 11px Arial,sans-serif;letter-spacing:4px;color:#9fb0ba;margin-bottom:8px}' +
          '.wbf-glass{background:#0c1216;border-radius:10px;padding:12px}.wbf-glass canvas{display:block;width:256px;height:174px;image-rendering:pixelated;border-radius:2px}' +
          '.wbf-soft{display:flex;justify-content:space-between;margin:16px 6px 10px}' +
          '.wbf-soft button,.wbf-pad button{background:linear-gradient(#e6ecef,#a9b6bd);color:#1b252c;border:0;border-radius:14px;font:bold 12px Arial,sans-serif;padding:6px 0;width:74px;box-shadow:0 2px 0 #1b252c;cursor:pointer}' +
          '.wbf-nav{display:flex;justify-content:center;gap:10px;margin:4px 0 12px}.wbf-nav button{width:52px;height:30px;border-radius:15px;background:linear-gradient(#c3ced3,#8797a0);border:0;box-shadow:0 2px 0 #1b252c;font:bold 14px Arial,sans-serif;color:#1b252c;cursor:pointer}' +
          '.wbf-nav button.wbf-ok{width:64px;background:linear-gradient(#9bd36a,#5a9a2e)}' +
          '.wbf-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 14px;padding:0 10px}.wbf-pad button{width:auto;border-radius:12px;padding:5px 0}.wbf-pad button small{display:block;font:9px Arial,sans-serif;color:#46555e}' +
          '.wbf-tip{font:13px/1.5 Arial,sans-serif;color:#33434c;text-align:center;margin:18px 0 6px;max-width:420px}' +
          '.wbf-human{background:#33434c;color:#fff;border:0;border-radius:14px;padding:6px 14px;font:13px Arial,sans-serif;cursor:pointer}' +
          'html[data-wbf-human] body{max-width:760px;padding:0 20px 120px;background:#fff;font:14px/1.4 Arial,sans-serif;color:#222}' +
          '.wbf-foot{text-align:center;font:12px Arial,sans-serif;color:#51626b;margin-top:20px}';
      },
      build: function (T) {
        var W = 96, H = 65;
        var phone = el('div', 'wbf-phone', '<div class="wbf-ear"></div><div class="wbf-brand">' + esc(PAGE.site.toUpperCase().slice(0, 14)) + '</div>');
        var glass = el('div', 'wbf-glass'), cv = doc.createElement('canvas'); cv.width = W; cv.height = H; glass.appendChild(cv); phone.appendChild(glass);
        var g = cv.getContext('2d');
        // Screens: the home deck (a numbered list), a loading bar, or a card of text.
        var items = PAGE.nav.slice(0, 9).map(function (n) { return { t: n.t, h: n.h, link: true }; })
          .concat(PAGE.heads.slice(0, 12).map(function (h) { return { t: h.t, h: h.h, p: h.p }; }));
        if (!items.length) items = [{ t: PAGE.title, p: 'This page has nothing small enough for a phone.' }];
        var mode = 'home', sel = 0, top = 0, card = [], cardTop = 0, loadT = 0, after = null, timer = null;
        function wrap(text, width) {
          g.font = '8px Arial'; var words = String(text).split(/\s+/), lines = [], line = '';
          words.forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (g.measureText(t).width > width && line) { lines.push(line); line = wd; } else line = t; });
          if (line) lines.push(line); return lines;
        }
        function draw() {
          g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = '#000'; g.textBaseline = 'top';
          g.font = '8px Arial';
          // status line: signal and battery
          for (var s = 0; s < 4; s++) g.fillRect(1 + s * 2, 6 - s * 1.5, 1, 1 + s * 1.5);
          g.fillRect(W - 9, 2, 7, 4); g.fillRect(W - 2, 3, 1, 2);
          var head = mode === 'card' ? clip(card.title, 16) : PAGE.site.slice(0, 16);
          g.fillText(head, 12, -1);
          g.fillRect(0, 8, W, 1);
          if (mode === 'home') {
            var rows = 5; if (sel < top) top = sel; if (sel >= top + rows) top = sel - rows + 1;
            for (var r = 0; r < rows && top + r < items.length; r++) {
              var i = top + r, y = 10 + r * 9, label = (i < 9 ? (i + 1) + ' ' : '') + items[i].t;
              if (i === sel) { g.fillRect(0, y, W - 3, 9); g.fillStyle = '#fff'; }
              g.fillText(clip(label, 22), 1, y);
              g.fillStyle = '#000';
            }
            var bh = Math.max(4, 45 * rows / Math.max(rows, items.length));
            g.fillRect(W - 2, 10 + (45 - bh) * (top / Math.max(1, items.length - rows)), 2, bh);
          } else if (mode === 'load') {
            g.fillText('Loading...', 22, 22);
            g.strokeStyle = '#000'; g.strokeRect(10.5, 36.5, 75, 7); g.fillRect(12, 38, Math.min(72, loadT * 72), 4);
            var dots = Math.floor(loadT * 12) % 4; g.fillText('\u00b7'.repeat(dots), 40, 46);
          } else {
            for (var c = 0; c < 6 && cardTop + c < card.lines.length; c++) g.fillText(card.lines[cardTop + c], 1, 10 + c * 9);
          }
          g.fillRect(0, H - 9, W, 1);
          g.fillText(mode === 'home' ? 'Select' : mode === 'load' ? 'Stop' : (card.h ? 'Go' : ''), 1, H - 9);
          var right = mode === 'home' ? 'Options' : 'Back'; g.fillText(right, W - g.measureText(right).width - 1, H - 9);
          // one bit per dot, in the colour of a backlit LCD
          var im = g.getImageData(0, 0, W, H), d = im.data;
          for (var k = 0; k < d.length; k += 4) { var on = d[k] < 150; d[k] = on ? 26 : 150; d[k + 1] = on ? 38 : 182; d[k + 2] = on ? 20 : 108; }
          g.putImageData(im, 0, 0);
        }
        function load(then) { mode = 'load'; loadT = 0; after = then; clearInterval(timer); timer = setInterval(function () { loadT += calm ? 1 : 0.06 + Math.random() * 0.05; if (loadT >= 1) { clearInterval(timer); after(); } draw(); }, 120); draw(); }
        function open(i) {
          var it = items[i];
          if (it.link) { load(function () { w.location.href = it.h; }); return; }
          load(function () { card = { title: it.t, h: it.h, lines: wrap(it.t, 92).concat(['']).concat(wrap(it.p || '(no more text)', 92)) }; cardTop = 0; mode = 'card'; draw(); });
        }
        function key(k) {
          if (mode === 'load') { if (k === 'back' || k === 'left') { clearInterval(timer); mode = card.lines ? 'card' : 'home'; draw(); } return; }
          if (mode === 'home') {
            if (k === 'up') sel = (sel - 1 + items.length) % items.length;
            else if (k === 'down') sel = (sel + 1) % items.length;
            else if (k === 'ok' || k === 'left') open(sel);
            else if (/^[1-9]$/.test(k) && +k <= items.length) { sel = +k - 1; open(sel); return; }
          } else {
            if (k === 'up') cardTop = Math.max(0, cardTop - 1);
            else if (k === 'down') cardTop = Math.min(Math.max(0, card.lines.length - 6), cardTop + 1);
            else if (k === 'back' || k === 'right') { mode = 'home'; card = {}; }
            else if ((k === 'ok' || k === 'left') && card.h) { var to = card.h; load(function () { w.location.href = to; }); return; }
          }
          draw();
        }
        var soft = el('div', 'wbf-soft'), nav = el('div', 'wbf-nav'), pad = el('div', 'wbf-pad');
        function btn(box, label, k, cls) { var b = el('button', cls || '', label); b.type = 'button'; b.addEventListener('click', function () { key(k); }); box.appendChild(b); }
        btn(soft, '\u2014', 'left'); btn(soft, '\u2014', 'right');
        btn(nav, '\u25B2', 'up'); btn(nav, 'OK', 'ok', 'wbf-ok'); btn(nav, '\u25BC', 'down');
        ['1', '2 <small>abc</small>', '3 <small>def</small>', '4 <small>ghi</small>', '5 <small>jkl</small>', '6 <small>mno</small>', '7 <small>pqrs</small>', '8 <small>tuv</small>', '9 <small>wxyz</small>'].forEach(function (l, i) { btn(pad, l, String(i + 1)); });
        phone.appendChild(soft); phone.appendChild(nav); phone.appendChild(pad);
        T.top.appendChild(phone);
        T.top.appendChild(el('div', 'wbf-tip', 'Arrow keys and Enter work too; Backspace goes back. Number keys jump straight to a link.'));
        T.top.appendChild(humanToggle('Show the full page', 'Back to the phone'));
        function onKey(e) {
          if (root.hasAttribute('data-wbf-human') || e.metaKey || e.ctrlKey || e.altKey) return;
          var t = e.target, tag = t && t.tagName; if (tag === 'INPUT' || tag === 'TEXTAREA') return;
          var k = { ArrowUp: 'up', ArrowDown: 'down', Enter: 'ok', Backspace: 'back', ArrowLeft: 'back' }[e.key] || (/^[1-9]$/.test(e.key) ? e.key : '');
          if (!k) return; e.preventDefault(); key(k);
        }
        doc.addEventListener('keydown', onKey, true);
        eraCleanups.push(function () { doc.removeEventListener('keydown', onKey, true); clearInterval(timer); });
        draw();
        T.foot.innerHTML = 'Each link takes a few seconds to load, as it did. ' + num(PAGE.words) + ' words would have been about ' + Math.max(1, Math.round(PAGE.words / 60)) + ' screens.';
      } }
  ]
});

// ---- 1969: the ARPANET. There is no screen; the page comes out of a printer. -------------------------
// On 29 October 1969 the first message between two ARPANET hosts was "LOGIN", and the receiving
// machine crashed after "LO". Terminals were Teletypes printing ten characters a second onto a roll of
// paper, in capitals only. Later in the decade big jobs came off line printers onto green-bar paper.

// The page's words in reading order: headings and paragraphs, as plain capitals.
function readingOrder(max) {
  var out = [], seenT = {};
  Array.prototype.forEach.call(doc.querySelectorAll('h1,h2,h3,[data-wbf-h],p,li'), function (n) {
    if (out.length >= max) return;
    if (n.closest('.wbf-keep,[data-wbf-hide],[data-wbf-none],nav,footer,[data-wbf-head],[data-wbf-nav],button,label')) return;
    if (/^LI$/.test(n.tagName) && n.querySelector('p,h1,h2,h3')) return;
    var head = /^H[1-3]$/.test(n.tagName) || n.hasAttribute('data-wbf-h');
    if (!head && n.parentNode && n.parentNode.closest && n.parentNode.closest('p,li')) return;
    var t = clip(n.innerText || n.textContent || '', head ? 140 : 600);
    if (t.length < (head ? 6 : 30) || seenT[t]) return;
    seenT[t] = 1;
    var a = head ? (n.closest('a[href]') || n.querySelector('a[href]')) : null;
    out.push({ t: t.toUpperCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/[^\x20-\x5f]/g, ''), head: head, h: a ? a.href : '' });
  });
  return out;
}
function wrapCols(t, cols) {
  var words = t.split(/\s+/), lines = [], line = '';
  words.forEach(function (wd) { if ((line + ' ' + wd).trim().length > cols && line) { lines.push(line); line = wd; } else line = (line + ' ' + wd).trim(); });
  if (line) lines.push(line);
  return lines;
}

era({
  id: 'teletype', year: 1969, label: '1969', name: 'The page by wire', tune: 'teletype', navhide: true, headhide: true, noembed: true,
  styles: [
    // The Teletype: the page types itself out, ten characters a second, onto a paper roll.
    { id: 'tty', name: 'Teletype printout', fits: ['news', 'reference', 'personal', 'social', 'general'], pageoff: true,
      title: function () { return 'TTY1: ' + PAGE.host.toUpperCase(); },
      css: function () {
        return 'html{background:#5d5a52 linear-gradient(#6b675e,#4a4740);background-attachment:fixed}' +
          'body{background:transparent;max-width:none;padding:0 0 120px}' +
          '.wbf-top{max-width:760px;margin:0 auto}' +
          '.wbf-roll{background:#f3edcf linear-gradient(90deg,rgba(0,0,0,.06),transparent 6%,transparent 94%,rgba(0,0,0,.06));min-height:70vh;padding:40px 46px 60px;box-shadow:0 0 18px rgba(0,0,0,.5);position:relative}' +
          '.wbf-roll::before{content:"";position:absolute;left:0;right:0;top:0;height:18px;background:repeating-linear-gradient(90deg,transparent 0 10px,rgba(0,0,0,.05) 10px 11px)}' +
          '.wbf-paper{margin:0;white-space:pre-wrap;font:16px/22px "Courier Prime","Courier New",Courier,monospace;color:#1d1b19;letter-spacing:.5px;text-shadow:0 0 1px rgba(0,0,0,.45);overflow-wrap:anywhere}' +
          '.wbf-paper a:link,.wbf-paper a:visited{color:#1d1b19;text-decoration:underline}.wbf-paper .wbf-dim{color:#6a645a}' +
          '.wbf-head{display:inline-block;width:10px;height:18px;background:#1d1b19;vertical-align:-3px;animation:wbfCursor .6s steps(1) infinite}' +
          '.wbf-ctl{position:sticky;top:0;z-index:3;display:flex;gap:8px;align-items:center;justify-content:center;background:#3b3934;color:#d9d3bd;padding:8px;font:12px "Courier New",monospace;letter-spacing:1px}' +
          '.wbf-ctl button{background:#d9d3bd;color:#1d1b19;border:0;border-radius:3px;padding:4px 10px;font:bold 12px "Courier New",monospace;cursor:pointer}.wbf-ctl button[aria-pressed=true]{background:#f2b84b}' +
          '.wbf-human{background:#d9d3bd;color:#1d1b19;border:0;border-radius:3px;padding:4px 10px;font:bold 12px "Courier New",monospace;cursor:pointer}' +
          'html[data-wbf-human] body{max-width:760px;padding:0 20px 120px;background:#f3edcf;font:15px/22px "Courier New",monospace;color:#1d1b19;text-transform:uppercase}' +
          '.wbf-foot{max-width:760px;margin:20px auto 0;color:#d9d3bd;font:12px/1.5 "Courier New",monospace;text-align:center}' +
          '@media (max-width:640px){.wbf-roll{padding:28px 18px 40px}.wbf-paper{font-size:13px;line-height:19px}.wbf-ctl{flex-wrap:wrap}}';
      },
      build: function (T) {
        var ctl = el('div', 'wbf-ctl', '<span>110 BAUD \u00b7 ASR-33</span>');
        var roll = el('div', 'wbf-roll'), paper = el('pre', 'wbf-paper'), headEl = el('span', 'wbf-head');
        roll.appendChild(paper); paper.appendChild(headEl);
        T.top.appendChild(ctl); T.top.appendChild(roll);
        // What gets printed: a log-in (the first one failed), then the page, then its links.
        var d = new Date(), hhmm = two(d.getHours()) + two(d.getMinutes());
        var job = [
          { t: 'LO' }, { t: '\n\n*** HOST NOT RESPONDING ***\n\n', dim: true, pause: 1800 },
          { t: 'LOGIN GUEST\n' }, { t: 'CONNECTED TO ' + PAGE.host.toUpperCase() + ' VIA IMP 4  ' + hhmm + '  ' + (d.getMonth() + 1) + '/' + d.getDate() + '/69\n', dim: true },
          { t: 'READY\n\n' }, { t: 'TYPE ' + PAGE.site.toUpperCase().replace(/[^A-Z0-9]+/g, '.').replace(/^\.|\.$/g, '').slice(0, 20) + '.TXT\n\n' }
        ];
        readingOrder(48).forEach(function (b) {
          var lines = wrapCols(b.t, 64);
          if (b.head) job.push({ t: '\x07' + lines.join('\n') + '\n', h: b.h, under: true });
          else job.push({ t: lines.join('\n') + '\n\n' });
        });
        var links = PAGE.nav.slice(0, 10);
        if (links.length) { job.push({ t: '\nSEE ALSO:\n', dim: true }); links.forEach(function (n, i) { job.push({ t: '  ' + (i + 1) + '. ' + n.t.toUpperCase().replace(/[^\x20-\x5f]/g, '') + '\n', h: n.h }); }); }
        job.push({ t: '\nEND OF FILE\n\x07READY\n' });
        // The printing.
        var at = 0, pos = 0, target = null, rate = calm ? 0 : 10, timer = null, waitUntil = 0;
        function nextTarget() {
          var b = job[at];
          if (b.h) { target = el('a'); target.href = b.h; }
          else target = el('span', b.dim ? 'wbf-dim' : '');
          paper.insertBefore(target, headEl);
        }
        function strike() {
          if (at >= job.length) { stop(); headEl.remove(); return false; }
          if (Date.now() < waitUntil) return true;
          if (!target) nextTarget();
          var b = job[at], ch = b.t.charAt(pos++);
          if (ch !== '\x07') target.appendChild(doc.createTextNode(ch));
          clack(ch);
          if (pos >= b.t.length) {
            at++; pos = 0; target = null;
            if (b.pause) waitUntil = Date.now() + (rate ? b.pause : 0);
          }
          return true;
        }
        function follow() { var r = headEl.getBoundingClientRect(); if (r.bottom > w.innerHeight - 140 && r.bottom < w.innerHeight + 200) w.scrollBy(0, r.bottom - w.innerHeight + 160); }
        function stop() { if (timer) clearInterval(timer); timer = null; }
        function go() {
          stop();
          if (!rate) { while (strike()) {} return; }
          var per = Math.max(1, Math.round(rate / 50));
          timer = setInterval(function () { for (var k = 0; k < per; k++) if (!strike()) return; follow(); }, 1000 / Math.min(rate, 50));
        }
        eraCleanups.push(stop);
        [['10 CPS', 10], ['100 CPS', 100], ['ALL AT ONCE', 0]].forEach(function (o) {
          var b = el('button', '', o[0]); b.type = 'button'; b.setAttribute('aria-pressed', String(o[1] === rate));
          b.addEventListener('click', function () { rate = o[1]; Array.prototype.forEach.call(ctl.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); go(); });
          ctl.appendChild(b);
        });
        ctl.appendChild(humanToggle('SHOW THE PAGE', 'BACK TO THE ROLL'));
        go();
        T.foot.innerHTML = 'Press \u266A on the dial to hear the machine. Ten characters a second was the real speed: a full news page took about a quarter of an hour.';
      } },

    // The line printer: the whole page at once, in capitals, on striped fanfold paper with a banner page.
    { id: 'greenbar', name: 'Line-printer listing', fits: ['code', 'app', 'shop', 'corporate', 'media'],
      title: function () { return PAGE.host.toUpperCase() + '.LST'; },
      css: function () {
        var holes = 'radial-gradient(circle at 15px 12px,#c9c6bd 5px,transparent 5.5px)';
        return 'html{background:#c9c6bd}' +
          'body{max-width:900px;padding:0 58px 60px;margin:20px auto 80px;color:#202020;font:13px/18px "Courier New",Courier,monospace;text-transform:uppercase;letter-spacing:.3px;' +
            'background:' + holes + ' left top/30px 24px repeat-y,' + holes + ' right top/30px 24px repeat-y,' +
            'linear-gradient(90deg,transparent 30px,#b9b6ac 30px 31px,transparent 31px calc(100% - 31px),#b9b6ac calc(100% - 31px) calc(100% - 30px),transparent calc(100% - 30px)),' +
            'repeating-linear-gradient(#fbfbf6 0 54px,#d8ecd3 54px 108px);box-shadow:0 3px 10px rgba(0,0,0,.3)}' +
          'h1,h2,h3,h4,h5,h6{font:inherit;font-weight:normal;text-shadow:.6px 0 0 #202020,1.2px 0 0 #202020;margin:18px 0}' +
          'h1::before,h2::before{content:"****  ";}h1::after,h2::after{content:"  ****"}' +
          'p,ul,ol,blockquote,table,figure{margin:18px 0}li{margin:0}ul{list-style:none;padding-left:4ch}li::before{content:"- "}' +
          'a:link,a:visited,a:link *,a:visited *{color:#202020;text-decoration:none}' +
          'img,svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
          'table{border:0}td,th{border:0;padding:0 2ch 0 0}hr{border:0;height:18px;margin:0;background:none}hr::before{content:"------------------------------------------------------------"}' +
          'button,input,select,textarea{background:transparent;color:#202020;border:1px solid #202020;font:inherit;text-transform:uppercase}' +
          'pre,code{font:inherit;background:none}' +
          '.wbf-banner{white-space:pre;font:7px/7px "Courier New",monospace;letter-spacing:0;margin:18px 0;overflow:hidden;text-shadow:none}' +
          '.wbf-job{white-space:pre-wrap;margin:18px 0}.wbf-foot{white-space:pre-wrap;margin-top:36px}' +
          '@media (max-width:640px){body{padding:0 40px 60px;margin:10px auto 80px;font-size:12px}}';
      },
      build: function (T) {
        // The banner page: the job's name in big letters made of letters.
        var word = PAGE.site.toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim().slice(0, 12) || 'LISTING';
        var cv = doc.createElement('canvas'), g = cv.getContext('2d'), Wd = word.length * 9 + 4, Hd = 11;
        cv.width = Wd; cv.height = Hd;
        g.fillStyle = '#fff'; g.fillRect(0, 0, Wd, Hd); g.fillStyle = '#000'; g.font = 'bold 11px "Courier New",monospace'; g.textBaseline = 'top'; g.fillText(word, 2, 0);
        var px = g.getImageData(0, 0, Wd, Hd).data, art = '';
        for (var y = 0; y < Hd; y++) { var row = ''; for (var x = 0; x < Wd; x++) { var on = px[(y * Wd + x) * 4] < 128; row += on ? word.charAt(Math.floor((x - 2) / 9)) || 'X' : ' '; } art += row.replace(/\s+$/, '') + '\n'; }
        var b = el('div', 'wbf-banner'); b.textContent = art.replace(/^\n+|\n+$/g, ''); b.style.setProperty('font-size', Math.max(5, Math.min(12, 820 / Wd)) + 'px', 'important'); b.style.setProperty('line-height', Math.max(5, Math.min(12, 820 / Wd)) + 'px', 'important');
        T.top.appendChild(b);
        var d = new Date();
        var job = el('div', 'wbf-job'); job.textContent = 'JOB ' + (1000 + hash(host) % 9000) + '   USER GUEST   QUEUE PRINT   ' + PAGE.host.toUpperCase() + '\nSTARTED ' + two(d.getHours()) + ':' + two(d.getMinutes()) + '   ' + num(PAGE.words) + ' WORDS   ' + Math.max(1, Math.round(PAGE.words / 400)) + ' PAGES';
        T.top.appendChild(job);
        T.foot.textContent = '*** END OF LISTING ***   ' + num(PAGE.words) + ' WORDS   ' + num(PAGE.links) + ' REFERENCES\n*** PLEASE TEAR AT PERFORATION ***';
      } }
  ]
});

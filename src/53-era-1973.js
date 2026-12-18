// ---- 1973: PLATO. A university teaching network whose users invented online community. -------------
// PLATO IV terminals had an orange plasma panel, 512 by 512 dots, with a touch screen divided into a
// 16 by 16 grid. Lessons were paged with NEXT and BACK keys; the Notes files were the first message
// boards and Talkomatic the first chat rooms. Everything glowed one colour, on black.

function platoCss() {
  var o = '#ff9a2e', grid = 'linear-gradient(rgba(255,140,30,.045) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,rgba(255,140,30,.045) 1px,transparent 1px) 0 0/48px 48px';
  return 'html{background:#2b241c linear-gradient(#3a3026,#1e1913);background-attachment:fixed}' +
    'body{background:#050200;background-image:' + grid + ';color:' + o + ';font-family:"Lucida Console",Monaco,"Courier New",monospace;font-size:16px;line-height:24px;max-width:768px;min-height:100vh;padding:20px 32px 150px;margin:0 auto;' +
      'border-left:22px solid #b9aa8e;border-right:22px solid #b9aa8e;box-shadow:inset 0 0 90px rgba(255,110,0,.12),0 0 0 3px #7a6c55;text-shadow:0 0 5px rgba(255,130,20,.75),0 0 1px #ffb35c;cursor:crosshair}' +
    'h1,h2,h3{font-family:inherit;font-weight:normal;color:#ffc27a;text-align:center;letter-spacing:4px;margin:24px 0}h1{font-size:28px;line-height:36px}h2{font-size:22px;line-height:30px}h3{font-size:18px}h4,h5,h6{font-size:16px;text-decoration:underline}' +
    'a:link,a:visited,a:link *,a:visited *{color:' + o + ';text-decoration:underline;text-decoration-thickness:1px}a:hover,a:hover *{background:' + o + ';color:#050200;text-shadow:none}' +
    'b,strong{color:#ffc27a;font-weight:normal}i,em{font-style:normal;text-decoration:underline}' +
    'img[data-wbf-pic]{max-width:min(100%,320px);margin:16px auto;mix-blend-mode:screen}' +
    'img:not([data-wbf-pic]),svg,iframe,video{display:none}' +
    'ul,ol{list-style:none;padding-left:3ch}li::before{content:"\\25B8  "}' +
    'hr{border:0;border-top:1px solid ' + o + ';height:0;margin:24px 0;background:none;opacity:.6}' +
    'table{border:1px solid ' + o + '}td,th{border:1px solid rgba(255,140,30,.35)}' +
    'button,input[type=submit],input[type=button]{background:#050200;color:' + o + ';border:1px solid ' + o + ';font:14px "Lucida Console",Monaco,monospace;padding:2px 10px;text-shadow:inherit}' +
    'input,textarea,select{background:#050200;color:' + o + ';border:0;border-bottom:1px solid ' + o + ';font:16px "Lucida Console",Monaco,monospace}' +
    'pre,code{font:inherit;color:#ffc27a;background:none}' +
    '.wbf-top{margin:0 -32px 20px;padding:0 32px}.wbf-pbar{display:flex;justify-content:space-between;font-size:13px;border-bottom:1px solid rgba(255,140,30,.5);padding-bottom:6px;margin-bottom:18px}' +
    '.wbf-ptitle{text-align:center;font-size:30px;line-height:40px;letter-spacing:6px;color:#ffc27a;margin:20px 0 8px}' +
    '.wbf-psub{text-align:center;font-size:14px;margin-bottom:22px}' +
    '.wbf-index{columns:2;column-gap:40px;list-style:none;margin:0 0 16px;padding:0}.wbf-index li{break-inside:avoid;margin:0}.wbf-index li::before{content:none}.wbf-index kbd{color:#ffc27a;font:inherit}' +
    '.wbf-press{text-align:center;margin:20px 0 6px;animation:wbfBlink 1.6s steps(1) infinite}' +
    '.wbf-keys{position:fixed;left:50%;bottom:58px;transform:translateX(-50%);display:flex;gap:6px;z-index:5;background:#2b241c;padding:6px;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.6)}' +
    '.wbf-keys button{background:#d9cfb8;color:#2b241c;border:0;border-bottom:3px solid #8a7d64;border-radius:3px;font:bold 11px "Helvetica Neue",Arial,sans-serif;letter-spacing:1px;padding:5px 9px;text-shadow:none;cursor:pointer}.wbf-keys button.wbf-k1{background:#e9a33f}' +
    '.wbf-msg{text-align:center;font-size:14px;min-height:24px;margin:8px 0}' +
    '.wbf-notes{list-style:none;margin:0 0 20px;padding:0;font-size:15px}.wbf-notes li{display:grid;grid-template-columns:5ch 1fr 9ch 8ch;gap:10px;margin:0;padding:2px 0;border-bottom:1px dotted rgba(255,140,30,.3)}.wbf-notes li::before{content:none}' +
    '.wbf-notes .wbf-h{color:#ffc27a}' +
    '.wbf-gb{border:1px solid ' + o + ';margin:30px 0 0;padding:10px 14px}.wbf-gb-title{color:#ffc27a;letter-spacing:3px}.wbf-gb-row{border-bottom:1px dotted rgba(255,140,30,.3);padding:4px 0}.wbf-gb-row b{font-weight:normal;color:#ffc27a}' +
    '.wbf-gb-form{margin:8px 0}.wbf-gb-note{font-size:12px;opacity:.7}' +
    '.wbf-foot{font-size:12px;line-height:18px;opacity:.75;text-align:center;margin-top:30px}' +
    '@media (max-width:640px){body{border-width:8px;padding:14px 14px 150px;font-size:14px;line-height:21px}.wbf-top{margin:0 -14px 16px;padding:0 14px}.wbf-ptitle{font-size:22px;letter-spacing:3px}.wbf-index{columns:1}' +
      '.wbf-notes li{grid-template-columns:3ch 1fr 4ch}.wbf-notes li>:nth-child(3){display:none}.wbf-keys{gap:3px;padding:4px}.wbf-keys button{padding:5px 6px;font-size:10px}}';
}
function platoKeys(T, msg) {
  var keys = el('div', 'wbf-keys');
  [['NEXT', 1, 'wbf-k1'], ['BACK', -1, ''], ['HELP', 0, ''], ['LAB', 2, ''], ['DATA', 3, ''], ['STOP', 4, '']].forEach(function (k) {
    var b = el('button', k[2], k[0]); b.type = 'button';
    b.addEventListener('click', function () {
      if (k[1] === 1 || k[1] === -1) w.scrollBy({ top: k[1] * (w.innerHeight - 120), behavior: calm ? 'auto' : 'smooth' });
      else if (k[1] === 0) msg.textContent = 'Press NEXT to go on, BACK to go back. Touch any underlined word to go there.';
      else if (k[1] === 2) msg.textContent = 'The lab is busy. ' + (3 + hash(host) % 40) + ' terminals signed on.';
      else if (k[1] === 3) msg.textContent = num(PAGE.words) + ' words \u00b7 ' + num(PAGE.links) + ' links \u00b7 ' + PAGE.heads.length + ' notes';
      else w.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
    keys.appendChild(b);
  });
  T.foot.appendChild(keys);
}
function platoBar(T, what) {
  var d = new Date();
  T.top.appendChild(el('div', 'wbf-pbar', '<span>' + what + ': ' + esc(PAGE.site.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 8) || 'lesson') + '</span><span>' + two(d.getMonth() + 1) + '/' + two(d.getDate()) + '/73 \u00b7 ' + two(d.getHours()) + '.' + two(d.getMinutes()) + '</span>'));
}

era({
  id: 'plato', year: 1973, label: '1973', name: 'PLATO', tune: null, navhide: true, headhide: true, noembed: true, dither: 'plato',
  styles: [
    // A lesson: a title page, an index of topics by key, and NEXT to go on.
    { id: 'lesson', name: 'PLATO lesson', fits: ['reference', 'code', 'app', 'shop', 'corporate', 'general'],
      title: function () { return 'PLATO \u00b7 ' + PAGE.site; },
      css: platoCss,
      build: function (T) {
        platoBar(T, 'lesson');
        T.top.appendChild(el('div', 'wbf-ptitle', esc(PAGE.site.toUpperCase())));
        T.top.appendChild(el('div', 'wbf-psub', esc(clip(PAGE.title, 70))));
        if (PAGE.nav.length) {
          T.top.appendChild(el('div', '', 'Choose a topic:'));
          var idx = el('ul', 'wbf-index');
          PAGE.nav.slice(0, 16).forEach(function (n, i) { var li = el('li'), a = el('a'); a.href = n.h; a.textContent = n.t; li.innerHTML = '<kbd>' + String.fromCharCode(97 + i) + '.</kbd> '; li.appendChild(a); idx.appendChild(li); });
          T.top.appendChild(idx);
        }
        var msg = el('div', 'wbf-msg');
        T.top.appendChild(el('div', 'wbf-press', 'Press NEXT to begin.'));
        T.top.appendChild(msg);
        T.foot.appendChild(guestbook({ title: '=pad= notes on this lesson', button: 'NEXT1', msg: 'Your note', sep: ':  ', note: 'Notes stay on this terminal.', seeds: [{ n: 'dan/uiuc', m: 'nice lesson. try the space game in lesson "empire".' }, { n: 'consultant', m: 'Remember to sign off when you leave the lab.' }] }));
        platoKeys(T, msg);
        T.foot.appendChild(el('div', '', 'PLATO IV \u00b7 University of Illinois \u00b7 512 \u00d7 512 orange plasma panel with a 16 \u00d7 16 touch grid.'));
      } },

    // A Notes file: the page's headlines as the first message board.
    { id: 'notes', name: 'Notes file', fits: ['news', 'social', 'media', 'personal'],
      title: function () { return 'notes: ' + PAGE.site; },
      css: platoCss,
      build: function (T) {
        platoBar(T, 'notesfile');
        T.top.appendChild(el('div', 'wbf-ptitle', esc(PAGE.site.toLowerCase()) + ' notes'));
        var d = new Date(), ul = el('ul', 'wbf-notes');
        ul.appendChild(el('li', 'wbf-h', '<span>note</span><span>title</span><span>date</span><span>resp</span>'));
        (PAGE.heads.length ? PAGE.heads : PAGE.nav.map(function (n) { return { t: n.t, h: n.h }; })).slice(0, 16).forEach(function (h, i) {
          var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = clip(h.t, 52);
          li.appendChild(el('span', '', String(i + 1))); li.appendChild(a);
          li.appendChild(el('span', '', two(d.getMonth() + 1) + '/' + two(Math.max(1, d.getDate() - (i % 4))) + '/73'));
          li.appendChild(el('span', '', String(hash(h.t) % 40)));
          ul.appendChild(li);
        });
        T.top.appendChild(ul);
        var msg = el('div', 'wbf-msg', 'Touch a note to read it. Press NEXT for the page itself.');
        T.top.appendChild(msg);
        T.foot.appendChild(guestbook({ title: 'write a response', button: 'NEXT1', msg: 'Your response', sep: ':  ', note: 'Responses stay on this terminal.', seeds: [{ n: 'kim/cerl', m: 'anyone up for talkomatic on channel 3 tonight?' }] }));
        platoKeys(T, msg);
        T.foot.appendChild(el('div', '', 'Notes files on PLATO were among the first online message boards, years before the BBS.'));
      } }
  ]
});

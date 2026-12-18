// ---- Eras, part 3: two guesses about what comes next ------------------------------------------------
// Both are built by rule from the page's own headings, links and buttons. No AI is involved; the
// point is the shape of the thing, extrapolated from where pages have been heading since 2020:
// less a document for people to read, more a source for software to read on their behalf.

function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

// 2030: you no longer read the page. You ask it, and it composes an answer with the page below
// as a footnote.
era({
  id: 'answer', noembed: true, year: 2030, label: '2030', name: 'The answer page', tune: 'ambient', future: true,
  title: function (t) { return 'Ask ' + PAGE.site; },
  css: function () {
    return 'html{background:#f3efff radial-gradient(1200px 700px at 15% -10%,#ffd9c7 0%,transparent 60%),radial-gradient(1000px 700px at 95% 0%,#c9e4ff 0%,transparent 55%),radial-gradient(900px 800px at 50% 110%,#e3d4ff 0%,transparent 60%);background-attachment:fixed;background-color:#f3efff}' +
      'body{background:transparent;color:#55506a;font-family:Inter,"SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:13px;line-height:1.5;max-width:760px;padding:0 20px 120px}' +
      'h1,h2,h3,h4,h5,h6{font-size:14px;color:#3d3852;font-weight:600;margin:14px 0 2px}' +
      'a:link,a:visited,a:link *,a:visited *{color:#5b46d6;text-decoration:none}a:hover,a:hover *{text-decoration:underline}' +
      'img[data-wbf-pic]{max-width:min(100%,200px);border-radius:14px;margin:8px 0;opacity:.85}' +
      'img:not([data-wbf-pic]),svg,iframe,video{display:none}' +
      'button,input[type=submit],input[type=button]{background:#fff;color:#3d3852;border:1px solid #d9d2f0;border-radius:999px;padding:4px 12px;font:500 12px Inter,system-ui,sans-serif}' +
      'input,textarea,select{background:rgba(255,255,255,.7);color:#3d3852;border:1px solid #d9d2f0;border-radius:10px;padding:4px 8px;font:13px Inter,system-ui,sans-serif}' +
      'table{border:0}td,th{border-bottom:1px solid #e4def5}hr{border:0;height:1px;background:#e4def5;margin:14px 0}' +
      '.wbf-top{padding:64px 0 0;color:#2b2640}' +
      '.wbf-ask{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.78);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.9);border-radius:999px;padding:8px 10px 8px 22px;box-shadow:0 10px 40px rgba(80,60,160,.18)}' +
      '.wbf-ask input{flex:1;border:0;background:transparent;font:400 19px Inter,system-ui,sans-serif;color:#2b2640;padding:8px 0;outline:0;min-width:0;width:auto;margin:0}' +
      '.wbf-orb{width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#a78bfa 45%,#5b46d6);animation:wbfPulse 2.4s ease-in-out infinite;flex:none}' +
      '.wbf-hello{font:600 34px/1.15 Inter,"SF Pro Display",system-ui,sans-serif;letter-spacing:-1px;margin:0 0 20px;color:#2b2640}' +
      '.wbf-meta{font-size:12px;color:#8a84a3;margin:14px 4px 22px}' +
      '.wbf-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}' +
      '.wbf-brief{background:rgba(255,255,255,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);border-radius:20px;padding:16px 18px;box-shadow:0 6px 24px rgba(80,60,160,.10);font-size:14px;color:#55506a}' +
      '.wbf-brief b{display:block;font:600 16px/1.25 Inter,system-ui,sans-serif;color:#2b2640;margin:0 0 6px}' +
      '.wbf-brief a:link,.wbf-brief a:visited{display:inline-block;margin-top:8px;font-size:12px;font-weight:600}' +
      '.wbf-none{grid-column:1/-1;color:#8a84a3;font-size:14px;padding:8px 4px}' +
      '.wbf-chips{margin:18px 0 0;line-height:2.4}.wbf-chips a:link,.wbf-chips a:visited{background:rgba(255,255,255,.7);border:1px solid #e0d8f7;border-radius:999px;padding:6px 14px;margin-right:6px;font-size:13px;font-weight:500;white-space:nowrap}' +
      '.wbf-legacy{margin:56px 0 10px;padding:10px 0;border-top:1px dashed #c9c0e8;font:600 11px Inter,system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#8a84a3}' +
      '.wbf-foot{margin-top:40px;font-size:12px;color:#8a84a3;text-align:center}';
  },
  build: function (T) {
    T.top.innerHTML = '<div class="wbf-hello">What would you like from ' + esc(PAGE.site) + '?</div>' +
      '<form class="wbf-ask"><input type="text" aria-label="Ask this page" placeholder="Ask, or type to narrow the briefing\u2026" autocomplete="off"><span class="wbf-orb" aria-hidden="true"></span></form>' +
      '<div class="wbf-meta">Briefing composed from ' + num(PAGE.words) + ' words, ' + num(PAGE.links) + ' links and ' + num(PAGE.imgs) + ' images on this page. You were shown none of them.</div>' +
      '<div class="wbf-cards"></div>';
    var cards = T.top.querySelector('.wbf-cards'), input = T.top.querySelector('input'), form = T.top.querySelector('form');
    var items = PAGE.heads.length ? PAGE.heads : [{ t: PAGE.title, h: '', p: 'This page has no headings to brief you on. The original is below.' }];
    function draw(q) {
      cards.textContent = '';
      var shown = 0;
      items.forEach(function (it) {
        if (q && (it.t + ' ' + it.p).toLowerCase().indexOf(q) < 0) return;
        var c = el('div', 'wbf-brief'), b = el('b'); b.textContent = it.t; c.appendChild(b);
        if (it.p) c.appendChild(doc.createTextNode(it.p));
        if (it.h) { var a = el('a'); a.href = it.h; a.textContent = 'Source \u2197'; c.appendChild(doc.createElement('br')); c.appendChild(a); }
        cards.appendChild(c); shown++;
      });
      if (!shown) cards.appendChild(el('div', 'wbf-none', 'Nothing in the briefing matches. Press Enter to search the original page below.'));
    }
    draw('');
    input.addEventListener('input', function () { draw(input.value.trim().toLowerCase()); });
    form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value.trim(); if (q && w.find) { input.blur(); w.find(q); } });
    ['keydown', 'keyup', 'keypress'].forEach(function (t) { form.addEventListener(t, function (e) { e.stopPropagation(); }); });
    var chips = navList('wbf-chips', 8, 'div');
    if (chips) { chips.insertBefore(doc.createTextNode('Go deeper: '), chips.firstChild); T.top.appendChild(chips); }
    T.top.appendChild(el('div', 'wbf-legacy', 'Original page \u00b7 legacy view'));
    T.foot.innerHTML = 'A guess at 2030, built by rule from this page\u2019s own headings. No AI was used.';
  }
});

// 2040: pages are written for software. Your agent read this one; you get the receipt.
era({
  id: 'agent', noembed: true, year: 2040, label: '2040', name: 'The agent web', tune: 'ambient', future: true,
  title: function (t) { return PAGE.host + ' \u00b7 read by your agent'; },
  css: function () {
    return 'html{background:#f7f6f1}body{background:#f7f6f1;color:#3b3a36;font-family:"IBM Plex Mono","JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.55;max-width:720px;padding:56px 20px 130px}' +
      'html:not([data-wbf-human]) body>*:not(.wbf-keep){display:none}' +
      'h1,h2,h3,h4,h5,h6{font-size:12px;font-weight:700;margin:14px 0 0;color:#1d1c1a}h1::before,h2::before,h3::before{content:"# ";color:#a8a59a}' +
      'a:link,a:visited,a:link *,a:visited *{color:#1d1c1a;text-decoration:underline;text-decoration-color:#b9b6aa;text-underline-offset:3px}a:hover{background:#1d1c1a;color:#f7f6f1}' +
      'img,svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
      'button,input,select,textarea{background:#f7f6f1;color:#1d1c1a;border:1px solid #1d1c1a;font:inherit;padding:2px 8px}' +
      'table{border:0}td,th{border-bottom:1px solid #dcd9cd}hr{border:0;border-top:1px solid #dcd9cd;height:0;margin:14px 0}ul,ol{list-style:none;padding-left:2ch}li::before{content:"- ";color:#a8a59a}' +
      '.wbf-receipt{font-family:"IBM Plex Sans",Inter,-apple-system,"Segoe UI",sans-serif;background:#fff;border:1px solid #1d1c1a;padding:26px 28px;box-shadow:6px 6px 0 #1d1c1a;color:#1d1c1a}' +
      '.wbf-receipt h6{font:600 11px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;color:#8a877c;margin:0 0 10px}' +
      '.wbf-receipt p{font-size:22px;line-height:1.3;font-weight:500;margin:0 0 14px;letter-spacing:-.3px}' +
      '.wbf-receipt ul{list-style:none;margin:0 0 16px;padding:0;font-size:14px;color:#4c4a44}.wbf-receipt li{margin:4px 0}.wbf-receipt li::before{content:"\\2713  ";color:#1d1c1a}' +
      '.wbf-acts{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}' +
      '.wbf-acts a:link,.wbf-acts a:visited,.wbf-acts button{background:#1d1c1a;color:#f7f6f1;text-decoration:none;border:1px solid #1d1c1a;padding:8px 14px;font:500 13px "IBM Plex Sans",Inter,system-ui,sans-serif;cursor:pointer}' +
      '.wbf-acts .wbf-alt{background:#fff;color:#1d1c1a}' +
      '.wbf-man{margin:34px 0 0;border-collapse:collapse;width:100%;border:0}.wbf-man td{border:0;border-bottom:1px solid #dcd9cd;padding:5px 0;vertical-align:top}.wbf-man td:first-child{color:#8a877c;width:13ch;white-space:nowrap}' +
      '.wbf-man ol{margin:0;padding:0;list-style:none}.wbf-man li::before{content:none}' +
      '.wbf-legacy{margin:34px 0 6px;color:#8a877c;letter-spacing:1px;text-transform:uppercase;font-size:11px}' +
      'html:not([data-wbf-human]) .wbf-legacy{display:none}' +
      '.wbf-foot{margin-top:40px;color:#8a877c;font-size:11px;border-top:1px solid #dcd9cd;padding-top:12px}';
  },
  build: function (T) {
    var r = el('div', 'wbf-receipt', '<h6>Agent receipt \u00b7 ' + esc(PAGE.host) + '</h6>' +
      '<p>Your agent visited ' + esc(PAGE.site) + ' so you didn\u2019t have to.</p>' +
      '<ul><li>Read ' + num(PAGE.words) + ' words and followed none of ' + num(PAGE.links) + ' links</li>' +
      '<li>Skipped ' + num(PAGE.imgs) + ' images, every animation and the layout</li>' +
      '<li>Found ' + (PAGE.actions.length || 'no') + ' thing' + (PAGE.actions.length === 1 ? '' : 's') + ' you can do here</li></ul>' +
      '<div class="wbf-acts"></div>');
    var acts = r.querySelector('.wbf-acts');
    PAGE.actions.forEach(function (a) {
      var b = el(a.h ? 'a' : 'button'); if (a.h) b.href = a.h; else b.type = 'button';
      b.textContent = a.t; acts.appendChild(b);
    });
    var human = el('button', 'wbf-alt'); human.type = 'button';
    function label() { human.textContent = root.hasAttribute('data-wbf-human') ? 'Hide the human view' : 'Show me the page myself'; }
    human.addEventListener('click', function () {
      if (root.hasAttribute('data-wbf-human')) root.removeAttribute('data-wbf-human'); else root.setAttribute('data-wbf-human', '1');
      label();
    });
    eraCleanups.push(function () { root.removeAttribute('data-wbf-human'); });
    label(); acts.appendChild(human);
    T.top.appendChild(r);

    var man = el('table', 'wbf-man');
    function rowOf(k, v) { var tr = el('tr'), a = el('td'), b = el('td'); a.textContent = k; if (typeof v === 'string') b.textContent = v; else b.appendChild(v); tr.appendChild(a); tr.appendChild(b); man.appendChild(tr); }
    rowOf('site', PAGE.host);
    rowOf('title', clip(PAGE.title, 90));
    rowOf('kind', PAGE.links > 150 ? 'index page (many links, little prose)' : PAGE.words > 1500 ? 'long document' : PAGE.forms > 1 ? 'form or application' : 'short page');
    rowOf('retrieved', NOWD.toISOString().slice(0, 10).replace(/^\d{4}/, '2040'));
    rowOf('content', num(PAGE.words) + ' words \u00b7 ' + num(PAGE.links) + ' links \u00b7 ' + num(PAGE.imgs) + ' images \u00b7 ' + PAGE.forms + ' forms');
    if (PAGE.heads.length) {
      var ol = el('ol');
      PAGE.heads.forEach(function (h, i) {
        var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = h.t;
        li.appendChild(doc.createTextNode((i + 1 < 10 ? '0' : '') + (i + 1) + '  ')); li.appendChild(a); ol.appendChild(li);
      });
      rowOf('headings', ol);
    }
    if (PAGE.nav.length) rowOf('sections', PAGE.nav.map(function (n) { return n.t; }).join(' \u00b7 '));
    rowOf('actions', PAGE.actions.length ? PAGE.actions.map(function (a) { return a.t.toLowerCase(); }).join(' \u00b7 ') : 'none found');
    rowOf('for humans', 'on request');
    T.top.appendChild(man);
    T.top.appendChild(el('div', 'wbf-legacy', 'Human view \u00b7 rendered on request'));
    T.foot.innerHTML = 'In 1985 the page was plain text because the wire was slow. In 2040 it is plain text because the reader is a machine.<br>' +
      'A guess, built by rule from this page\u2019s own headings, links and buttons. No AI was used.';
  }
});

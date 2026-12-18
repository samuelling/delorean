// ---- 2040: a guess. Pages are written for software; people are told what happened. -------------------
// Four ways of being told. All of them put the page away; each will show it to you if you ask.

var MONO = '"IBM Plex Mono","JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
var PLAIN = '"IBM Plex Sans",Inter,-apple-system,"Segoe UI",sans-serif';
// The page, when a person insists on seeing it: plain text, like 1985, for a different reason.
function legacy40(bg, ink, dim, rule) {
  return 'html{background:' + bg + '}body{background:' + bg + ';color:' + ink + ';font-family:' + MONO + ';font-size:12px;line-height:1.55;max-width:720px;padding:56px 20px 130px}' +
    'h1,h2,h3,h4,h5,h6{font-size:12px;font-weight:700;margin:14px 0 0}h1::before,h2::before,h3::before{content:"# ";color:' + dim + '}' +
    'a:link,a:visited,a:link *,a:visited *{color:' + ink + ';text-decoration:underline;text-decoration-color:' + dim + ';text-underline-offset:3px}' +
    'img,svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
    'button,input,select,textarea{background:' + bg + ';color:' + ink + ';border:1px solid ' + ink + ';font:inherit;padding:2px 8px}' +
    'table{border:0}td,th{border-bottom:1px solid ' + rule + '}hr{border:0;border-top:1px solid ' + rule + ';height:0;margin:14px 0}ul,ol{list-style:none;padding-left:2ch}li::before{content:"- ";color:' + dim + '}' +
    '.wbf-legacy{margin:34px 0 6px;color:' + dim + ';letter-spacing:1px;text-transform:uppercase;font-size:11px}html:not([data-wbf-human]) .wbf-legacy{display:none}' +
    '.wbf-foot{margin-top:40px;color:' + dim + ';font-size:11px;border-top:1px solid ' + rule + ';padding-top:12px}';
}
function kindWords() { return PAGE.links > 150 ? 'index page (many links, little prose)' : PAGE.words > 1500 ? 'long document' : PAGE.forms > 1 ? 'form or application' : 'short page'; }
function date2040() { return NOWD.toISOString().slice(0, 10).replace(/^\d{4}/, '2040'); }
var NOTE40 = 'A guess, built by rule from this page\u2019s own headings, links and buttons. No AI was used.';

era({
  id: 'agent', year: 2040, label: '2040', name: 'The agent web', tune: 'ambient', noembed: true, future: true, pageoff: true,
  styles: [
    // The receipt: your agent went, did the reading, and hands you a slip.
    { id: 'receipt', name: 'Agent receipt', fits: ['shop', 'corporate', 'app', 'general'],
      title: function () { return PAGE.host + ' \u00b7 read by your agent'; },
      css: function () {
        return legacy40('#f7f6f1', '#3b3a36', '#a8a59a', '#dcd9cd') +
          '.wbf-receipt{font-family:' + PLAIN + ';background:#fff;border:1px solid #1d1c1a;padding:26px 28px;box-shadow:6px 6px 0 #1d1c1a;color:#1d1c1a}' +
          '.wbf-receipt h6{font:600 11px ' + MONO + ';letter-spacing:2px;text-transform:uppercase;color:#8a877c;margin:0 0 10px}' +
          '.wbf-receipt p{font-size:22px;line-height:1.3;font-weight:500;margin:0 0 14px;letter-spacing:-.3px}' +
          '.wbf-receipt ul{list-style:none;margin:0 0 16px;padding:0;font-size:14px;color:#4c4a44}.wbf-receipt li{margin:4px 0}.wbf-receipt li::before{content:"\\2713  ";color:#1d1c1a}' +
          '.wbf-acts{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}' +
          '.wbf-acts a:link,.wbf-acts a:visited,.wbf-acts button{background:#1d1c1a;color:#f7f6f1;text-decoration:none;border:1px solid #1d1c1a;padding:8px 14px;font:500 13px ' + PLAIN + ';cursor:pointer}.wbf-acts .wbf-alt{background:#fff;color:#1d1c1a}' +
          '.wbf-man{margin:34px 0 0;border-collapse:collapse;width:100%;border:0}.wbf-man td{border:0;border-bottom:1px solid #dcd9cd;padding:5px 0;vertical-align:top}.wbf-man td:first-child{color:#8a877c;width:13ch;white-space:nowrap}' +
          '.wbf-man ol{margin:0;padding:0;list-style:none}.wbf-man li::before{content:none}';
      },
      build: function (T) {
        var r = el('div', 'wbf-receipt', '<h6>Agent receipt \u00b7 ' + esc(PAGE.host) + '</h6><p>Your agent visited ' + esc(PAGE.site) + ' so you didn\u2019t have to.</p>' +
          '<ul><li>Read ' + num(PAGE.words) + ' words and followed none of ' + num(PAGE.links) + ' links</li><li>Skipped ' + num(PAGE.imgs) + ' images, every animation and the layout</li>' +
          '<li>Found ' + (PAGE.actions.length || 'no') + ' thing' + (PAGE.actions.length === 1 ? '' : 's') + ' you can do here</li></ul><div class="wbf-acts"></div>');
        var acts = r.querySelector('.wbf-acts');
        PAGE.actions.forEach(function (a) { var b = el(a.h ? 'a' : 'button'); if (a.h) b.href = a.h; else b.type = 'button'; b.textContent = a.t; acts.appendChild(b); });
        acts.appendChild(humanToggle('Show me the page myself', 'Hide the human view', 'wbf-alt'));
        T.top.appendChild(r);
        var man = el('table', 'wbf-man');
        function rowOf(k, v) { var tr = el('tr'), a = el('td'), b = el('td'); a.textContent = k; if (typeof v === 'string') b.textContent = v; else b.appendChild(v); tr.appendChild(a); tr.appendChild(b); man.appendChild(tr); }
        rowOf('site', PAGE.host); rowOf('title', clip(PAGE.title, 90)); rowOf('kind', kindWords()); rowOf('retrieved', date2040());
        rowOf('content', num(PAGE.words) + ' words \u00b7 ' + num(PAGE.links) + ' links \u00b7 ' + num(PAGE.imgs) + ' images \u00b7 ' + PAGE.forms + ' forms');
        if (PAGE.heads.length) {
          var ol = el('ol');
          PAGE.heads.forEach(function (h, i) { var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = h.t; li.appendChild(doc.createTextNode(two(i + 1) + '  ')); li.appendChild(a); ol.appendChild(li); });
          rowOf('headings', ol);
        }
        if (PAGE.nav.length) rowOf('sections', PAGE.nav.map(function (n) { return n.t; }).join(' \u00b7 '));
        rowOf('actions', PAGE.actions.length ? PAGE.actions.map(function (a) { return a.t.toLowerCase(); }).join(' \u00b7 ') : 'none found');
        rowOf('for humans', 'on request');
        T.top.appendChild(man);
        T.top.appendChild(el('div', 'wbf-legacy', 'Human view \u00b7 rendered on request'));
        T.foot.innerHTML = 'In 1985 the page was plain text because the wire was slow. In 2040 it is plain text because the reader is a machine.<br>' + NOTE40;
      } },

    // The log: your agent and the site's agent settled it between themselves. Here is the transcript.
    { id: 'log', name: 'Agent-to-agent log', fits: ['news', 'social', 'media', 'general'],
      title: function () { return 'session ' + (hash(PAGE.host) % 0xffff).toString(16) + ' \u00b7 ' + PAGE.host; },
      css: function () {
        return legacy40('#0e1512', '#b6c9bf', '#5c7468', '#22302a') +
          '.wbf-log2{font:13px/1.7 ' + MONO + ';color:#b6c9bf}.wbf-ln{display:grid;grid-template-columns:8ch 7ch 1fr;gap:1ch;opacity:0;transition:opacity .3s}.wbf-ln.wbf-in{opacity:1}' +
          '.wbf-ln time{color:#5c7468}.wbf-ln i{font-style:normal;color:#7fd6a8}.wbf-ln.wbf-them i{color:#e0b46a}.wbf-ln.wbf-sys i{color:#5c7468}.wbf-ln.wbf-sys span{color:#5c7468}' +
          '.wbf-ln b{color:#eaf5ee;font-weight:600}.wbf-ln s{color:#c9766a;text-decoration:line-through}.wbf-ln a:link,.wbf-ln a:visited{color:#eaf5ee}' +
          '.wbf-out{margin:26px 0 0;border:1px solid #7fd6a8;padding:16px 18px;font:15px/1.5 ' + PLAIN + ';color:#eaf5ee;opacity:0;transition:opacity .5s}.wbf-out.wbf-in{opacity:1}.wbf-out small{display:block;font:11px ' + MONO + ';letter-spacing:2px;text-transform:uppercase;color:#7fd6a8;margin-bottom:6px}' +
          '.wbf-out button{margin-top:12px;background:transparent;color:#7fd6a8;border:1px solid #7fd6a8;font:12px ' + MONO + ';padding:5px 12px;cursor:pointer}';
      },
      build: function (T) {
        var log = el('div', 'wbf-log2'), t = 0, lines = [], heads = PAGE.heads.slice(0, 7);
        function ln(who, cls, html, dt) { t += dt == null ? 40 + hash(html) % 200 : dt; lines.push({ who: who, cls: cls, html: html, t: t }); }
        var you = 'yours', them = PAGE.host.split('.')[0].slice(0, 6) || 'site';
        ln('\u2014', 'wbf-sys', 'session opened \u00b7 ' + date2040() + ' \u00b7 no human present on either side', 0);
        ln(you, '', 'HELLO ' + esc(PAGE.host) + '. I act for one reader. I want what is new, without the furniture.');
        ln(them, 'wbf-them', 'HELLO. I act for <b>' + esc(PAGE.site) + '</b>. I hold ' + num(PAGE.words) + ' words, ' + num(PAGE.links) + ' links, ' + num(PAGE.imgs) + ' images.');
        ln(them, 'wbf-them', 'OFFER layout, images, ' + (PAGE.forms ? PAGE.forms + ' sign-up form' + (PAGE.forms === 1 ? '' : 's') + ', ' : '') + 'recommendations.');
        ln(you, '', 'DECLINE <s>layout</s> <s>images</s> <s>recommendations</s>' + (PAGE.forms ? ' <s>forms</s>' : '') + '. REQUEST headings with one sentence each.');
        heads.forEach(function (h, i) {
          ln(them, 'wbf-them', 'ITEM ' + two(i + 1) + ' <b>' + esc(clip(h.t, 90)) + '</b>');
          if (i % 3 === 1) ln(you, '', 'SKIP ' + two(i + 1) + ' \u00b7 my reader has seen this elsewhere');
          else if (h.h) ln(you, '', 'KEEP ' + two(i + 1) + ' \u00b7 <a href="' + esc(h.h) + '">source</a>');
          else ln(you, '', 'KEEP ' + two(i + 1));
        });
        if (PAGE.actions.length) { ln(them, 'wbf-them', 'ACTIONS ' + esc(PAGE.actions.map(function (a) { return a.t.toLowerCase(); }).slice(0, 5).join(' \u00b7 '))); ln(you, '', 'NOTED. I do not act without asking my reader.'); }
        ln(them, 'wbf-them', 'TERMS attribution required. ACCEPT?');
        ln(you, '', 'ACCEPT.');
        ln('\u2014', 'wbf-sys', 'session closed \u00b7 ' + (t / 1000).toFixed(2) + ' s \u00b7 a person would have needed about ' + Math.max(1, Math.round(PAGE.words / 240)) + ' min');
        lines.forEach(function (l, i) {
          var row = el('div', 'wbf-ln ' + l.cls, '<time>+' + (l.t / 1000).toFixed(3) + '</time><i>' + esc(l.who) + '</i><span>' + l.html + '</span>');
          log.appendChild(row);
          if (calm) row.classList.add('wbf-in'); else { var tm = setTimeout(function () { row.classList.add('wbf-in'); }, 120 + i * 130); eraCleanups.push(function () { clearTimeout(tm); }); }
        });
        T.top.appendChild(log);
        var kept = heads.filter(function (h, i) { return i % 3 !== 1; });
        var out = el('div', 'wbf-out', '<small>Passed to you</small>' + (kept.length ? esc(kept.length + ' of ' + heads.length + ' items were worth your time. The first: \u201c' + clip(kept[0].t, 100) + '\u201d') : 'Nothing here needed you.'));
        out.appendChild(doc.createElement('br')); out.appendChild(humanToggle('Read the page yourself', 'Leave it to the agents'));
        var tm2 = setTimeout(function () { out.classList.add('wbf-in'); }, calm ? 0 : 300 + lines.length * 130); eraCleanups.push(function () { clearTimeout(tm2); });
        T.top.appendChild(out);
        T.top.appendChild(el('div', 'wbf-legacy', 'Human view \u00b7 rendered on request'));
        T.foot.innerHTML = 'The transcript is made up; the counts and headings are this page\u2019s own. ' + NOTE40;
      } },

    // The manifest: the page is published as data. This is all of it, and it was never meant for eyes.
    { id: 'manifest', name: 'Machine-readable page', fits: ['code', 'reference'],
      title: function () { return PAGE.host + '/index.agent.json'; },
      css: function () {
        return legacy40('#fbfbfa', '#33312c', '#9a978c', '#e4e2da') +
          '.wbf-jbar{display:flex;justify-content:space-between;align-items:center;font:12px ' + MONO + ';color:#9a978c;border-bottom:1px solid #e4e2da;padding-bottom:8px;margin-bottom:12px}' +
          '.wbf-jbar button{background:#33312c;color:#fbfbfa;border:0;font:12px ' + MONO + ';padding:5px 12px;cursor:pointer}' +
          '.wbf-json{font:13px/1.6 ' + MONO + ';color:#33312c;white-space:pre-wrap;overflow-wrap:anywhere;margin:0;counter-reset:wbfj}' +
          '.wbf-json .wbf-k{color:#8a3ffc}.wbf-json .wbf-s{color:#0f6e3d}.wbf-json .wbf-n{color:#b3541e}.wbf-json .wbf-c{color:#9a978c;font-style:italic}.wbf-json a:link,.wbf-json a:visited{color:#0f6e3d}';
      },
      build: function (T) {
        var bar2 = el('div', 'wbf-jbar', '<span>GET /index.agent.json \u00b7 200 \u00b7 schema web/2040 \u00b7 ' + num(PAGE.words * 6) + ' bytes of prose not sent</span>');
        bar2.appendChild(humanToggle('Render for a person', 'Back to the data'));
        T.top.appendChild(bar2);
        function s(v) { return '<span class="wbf-s">"' + esc(String(v)).replace(/\\/g, '\\\\') + '"</span>'; }
        function k(v) { return '<span class="wbf-k">"' + v + '"</span>'; }
        function n(v) { return '<span class="wbf-n">' + v + '</span>'; }
        var L = [];
        L.push('{');
        L.push('  ' + k('publisher') + ': ' + s(PAGE.site) + ',');
        L.push('  ' + k('origin') + ': ' + s(PAGE.host) + ',');
        L.push('  ' + k('title') + ': ' + s(clip(PAGE.title, 100)) + ',');
        L.push('  ' + k('kind') + ': ' + s(PAGE.kind) + ',   <span class="wbf-c">// ' + esc(kindWords()) + '</span>');
        L.push('  ' + k('retrieved') + ': ' + s(date2040()) + ',');
        L.push('  ' + k('audience') + ': ' + s('agents') + ',   <span class="wbf-c">// people: on request</span>');
        L.push('  ' + k('weight') + ': { ' + k('words') + ': ' + n(PAGE.words) + ', ' + k('links') + ': ' + n(PAGE.links) + ', ' + k('images') + ': ' + n(PAGE.imgs) + ', ' + k('forms') + ': ' + n(PAGE.forms) + ' },');
        L.push('  ' + k('claims') + ': [');
        PAGE.heads.slice(0, 12).forEach(function (h, i, a) {
          L.push('    { ' + k('id') + ': ' + n(i + 1) + ', ' + k('text') + ': ' + s(clip(h.t, 110)) + (h.h ? ', ' + k('src') + ': <a href="' + esc(h.h) + '">' + s(clip(h.h.replace(/^https?:\/\//, ''), 48)) + '</a>' : '') + ' }' + (i < a.length - 1 ? ',' : ''));
        });
        L.push('  ],');
        L.push('  ' + k('sections') + ': [' + PAGE.nav.slice(0, 10).map(function (x) { return s(x.t); }).join(', ') + '],');
        L.push('  ' + k('actions') + ': [' + PAGE.actions.slice(0, 6).map(function (x) { return s(x.t.toLowerCase()); }).join(', ') + '],');
        L.push('  ' + k('presentation') + ': <span class="wbf-n">null</span>   <span class="wbf-c">// colours, type and layout were not published</span>');
        L.push('}');
        T.top.appendChild(el('pre', 'wbf-json', L.join('\n')));
        T.top.appendChild(el('div', 'wbf-legacy', 'Human view \u00b7 rendered on request'));
        T.foot.innerHTML = 'View-source used to be how you learned how a page was made. Here the source is the page. ' + NOTE40;
      } },

    // The quiet one: almost nothing reaches you at all. One line, if it matters.
    { id: 'quiet', name: 'One-line notice', fits: ['personal', 'general'],
      title: function () { return '\u00b7'; },
      css: function () {
        return legacy40('#eceae4', '#3b3a36', '#a09d92', '#d9d6cc') +
          'html:not([data-wbf-human]) body{padding-top:0}.wbf-still{min-height:calc(100vh - 140px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;max-width:520px;margin:0 auto}html[data-wbf-human] .wbf-still{min-height:0;margin:0 0 20px}' +
          '.wbf-note{background:#fff;border-radius:18px;padding:16px 20px;box-shadow:0 12px 40px rgba(60,55,40,.14);font:15px/1.45 ' + PLAIN + ';color:#1d1c1a;animation:wbfPulse 6s ease-in-out infinite}' +
          '.wbf-note small{display:flex;justify-content:space-between;gap:30px;font:11px ' + MONO + ';color:#a09d92;margin-bottom:6px}.wbf-note a:link,.wbf-note a:visited{color:#1d1c1a;text-decoration:none;font-weight:600}' +
          '.wbf-rest{font:13px/1.6 ' + PLAIN + ';color:#8a877c;margin:18px 4px 0}.wbf-rest button{background:none;border:0;border-bottom:1px solid #a09d92;color:#8a877c;font:13px ' + PLAIN + ';padding:0;cursor:pointer;margin-left:4px}';
      },
      build: function (T) {
        var top = PAGE.heads[0] || { t: PAGE.title, h: '' }, still = el('div', 'wbf-still'), d = new Date();
        var note = el('div', 'wbf-note', '<small><span>' + esc(PAGE.site) + '</span><span>' + two(d.getHours()) + ':' + two(d.getMinutes()) + '</span></small>');
        var a = el(top.h ? 'a' : 'span'); if (top.h) a.href = top.h; a.textContent = clip(top.t, 120); note.appendChild(a);
        still.appendChild(note);
        var rest = el('div', 'wbf-rest', 'Your agent read the other ' + num(Math.max(0, PAGE.heads.length - 1)) + ' item' + (PAGE.heads.length === 2 ? '' : 's') + ' and ' + num(PAGE.words) + ' words here and decided none of it needed you today.');
        rest.appendChild(humanToggle('Look anyway', 'Stop looking'));
        still.appendChild(rest); T.top.appendChild(still);
        T.top.appendChild(el('div', 'wbf-legacy', 'Human view \u00b7 rendered on request'));
        T.foot.innerHTML = 'Which item is \u201cthe one that matters\u201d is simply the first heading on the page. ' + NOTE40;
      } }
  ]
});

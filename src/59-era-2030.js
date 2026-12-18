// ---- 2030: a guess. You no longer read the page; something reads it and tells you. ------------------
// Everything here is built by rule from the page's own headings, links and buttons. No AI is used.
// The four styles are four ways that one idea could go, extrapolated from where pages have been
// heading since 2020.

var SOFT = 'Inter,"SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
function mist() {
  return 'html{background:#f3efff radial-gradient(1200px 700px at 15% -10%,hsl(' + ((PAGE.hue + 20) % 360) + ',95%,89%) 0%,transparent 60%),radial-gradient(1000px 700px at 95% 0%,hsl(' + ((PAGE.hue + 200) % 360) + ',100%,89%) 0%,transparent 55%),radial-gradient(900px 800px at 50% 110%,#e3d4ff 0%,transparent 60%);background-attachment:fixed;background-color:#f3efff}';
}
// How the original page looks when it is shown at all: small, quiet, a footnote.
var LEGACY30 =
  'body{background:transparent;color:#55506a;font-family:' + SOFT + ';font-size:13px;line-height:1.5;max-width:760px;padding:0 20px 120px}' +
  'h1,h2,h3,h4,h5,h6{font-size:14px;color:#3d3852;font-weight:600;margin:14px 0 2px}' +
  'a:link,a:visited,a:link *,a:visited *{color:#5b46d6;text-decoration:none}a:hover,a:hover *{text-decoration:underline}' +
  'img[data-wbf-pic]{max-width:min(100%,200px);border-radius:14px;margin:8px 0;opacity:.85}img:not([data-wbf-pic]),svg,iframe,video{display:none}' +
  'button,input[type=submit],input[type=button]{background:#fff;color:#3d3852;border:1px solid #d9d2f0;border-radius:999px;padding:4px 12px;font:500 12px ' + SOFT + '}' +
  'input,textarea,select{background:rgba(255,255,255,.7);color:#3d3852;border:1px solid #d9d2f0;border-radius:10px;padding:4px 8px;font:13px ' + SOFT + '}' +
  'table{border:0}td,th{border-bottom:1px solid #e4def5}hr{border:0;height:1px;background:#e4def5;margin:14px 0}' +
  '.wbf-legacy{margin:56px 0 10px;padding:10px 0;border-top:1px dashed #c9c0e8;font:600 11px ' + SOFT + ';letter-spacing:2px;text-transform:uppercase;color:#8a84a3}' +
  'html[data-wbf-pageoff]:not([data-wbf-human]) .wbf-legacy{display:none}' +
  '.wbf-foot{margin-top:40px;font-size:12px;color:#8a84a3;text-align:center}' +
  '.wbf-pill{background:rgba(255,255,255,.75);color:#3d3852;border:1px solid #e0d8f7;border-radius:999px;padding:7px 16px;font:500 13px ' + SOFT + ';cursor:pointer}';
function items30() {
  return PAGE.heads.length ? PAGE.heads : [{ t: PAGE.title, h: '', p: 'This page has no headings to work from. The original is still there if you ask for it.' }];
}
var NOTE30 = 'A guess at 2030, built by rule from this page\u2019s own headings. No AI was used.';

era({
  id: 'answer', year: 2030, label: '2030', name: 'The answer page', tune: 'ambient', noembed: true, future: true,
  styles: [
    // The briefing: a question box, and the page turned into cards. The page itself is a footnote.
    { id: 'brief', name: 'Briefing', fits: ['news', 'corporate', 'shop', 'general'],
      title: function () { return 'Ask ' + PAGE.site; },
      css: function () {
        return mist() + LEGACY30 +
          '.wbf-top{padding:64px 0 0;color:#2b2640}' +
          '.wbf-ask{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.78);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.9);border-radius:999px;padding:8px 10px 8px 22px;box-shadow:0 10px 40px rgba(80,60,160,.18)}' +
          '.wbf-ask input{flex:1;border:0;background:transparent;font:400 19px ' + SOFT + ';color:#2b2640;padding:8px 0;outline:0;min-width:0;width:auto;margin:0}' +
          '.wbf-orb{width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#a78bfa 45%,#5b46d6);animation:wbfPulse 2.4s ease-in-out infinite;flex:none}' +
          '.wbf-hello{font:600 34px/1.15 ' + SOFT + ';letter-spacing:-1px;margin:0 0 20px;color:#2b2640}.wbf-meta{font-size:12px;color:#8a84a3;margin:14px 4px 22px}' +
          '.wbf-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}' +
          '.wbf-brief{background:rgba(255,255,255,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);border-radius:20px;padding:16px 18px;box-shadow:0 6px 24px rgba(80,60,160,.10);font-size:14px;color:#55506a}' +
          '.wbf-brief b{display:block;font:600 16px/1.25 ' + SOFT + ';color:#2b2640;margin:0 0 6px}.wbf-brief a:link,.wbf-brief a:visited{display:inline-block;margin-top:8px;font-size:12px;font-weight:600}' +
          '.wbf-none{grid-column:1/-1;color:#8a84a3;font-size:14px;padding:8px 4px}' +
          '.wbf-chips{margin:18px 0 0;line-height:2.4}.wbf-chips a:link,.wbf-chips a:visited{background:rgba(255,255,255,.7);border:1px solid #e0d8f7;border-radius:999px;padding:6px 14px;margin-right:6px;font-size:13px;font-weight:500;white-space:nowrap}';
      },
      build: function (T) {
        T.top.innerHTML = '<div class="wbf-hello">What would you like from ' + esc(PAGE.site) + '?</div>' +
          '<form class="wbf-ask"><input type="text" aria-label="Ask this page" placeholder="Ask, or type to narrow the briefing\u2026" autocomplete="off"><span class="wbf-orb" aria-hidden="true"></span></form>' +
          '<div class="wbf-meta">Briefing composed from ' + num(PAGE.words) + ' words, ' + num(PAGE.links) + ' links and ' + num(PAGE.imgs) + ' images on this page. You were shown none of them.</div><div class="wbf-cards"></div>';
        var cards = T.top.querySelector('.wbf-cards'), input = T.top.querySelector('input'), form = T.top.querySelector('form'), items = items30();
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
        quiet(form);
        var chips = navList('wbf-chips', 8, 'div');
        if (chips) { chips.insertBefore(doc.createTextNode('Go deeper: '), chips.firstChild); T.top.appendChild(chips); }
        T.top.appendChild(el('div', 'wbf-legacy', 'Original page \u00b7 legacy view'));
        T.foot.innerHTML = NOTE30;
      } },

    // The conversation: the page never appears. You talk to it and it answers from its own text.
    { id: 'thread', name: 'Conversation', fits: ['reference', 'code', 'personal', 'app', 'general'], pageoff: true,
      title: function () { return PAGE.site + ' \u00b7 conversation'; },
      css: function () {
        return mist() + LEGACY30 +
          '.wbf-top{padding:40px 0 0;max-width:640px;margin:0 auto}.wbf-chat{display:flex;flex-direction:column;gap:12px}' +
          '.wbf-msg{max-width:86%;padding:12px 16px;border-radius:20px;font:15px/1.5 ' + SOFT + ';color:#2b2640;background:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.95);box-shadow:0 4px 18px rgba(80,60,160,.08);border-bottom-left-radius:6px;align-self:flex-start}' +
          '.wbf-msg.wbf-me{align-self:flex-end;background:#5b46d6;color:#fff;border-color:#5b46d6;border-radius:20px;border-bottom-right-radius:6px}' +
          '.wbf-msg b{display:block;font-weight:600;margin-bottom:2px}.wbf-msg ol{margin:6px 0 0;padding-left:20px}.wbf-msg li{margin:3px 0}.wbf-msg a:link,.wbf-msg a:visited{font-weight:600;font-size:12px}' +
          '.wbf-who{font:600 11px ' + SOFT + ';letter-spacing:1px;text-transform:uppercase;color:#8a84a3;margin:0 0 -6px 6px}' +
          '.wbf-sugg{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0}.wbf-sugg button{text-align:left}' +
          '.wbf-say{display:flex;gap:8px;margin:18px 0 0;background:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.95);border-radius:999px;padding:6px 6px 6px 18px;box-shadow:0 10px 40px rgba(80,60,160,.16)}' +
          '.wbf-say input{flex:1;border:0;background:transparent;font:16px ' + SOFT + ';outline:0;min-width:0;margin:0;padding:6px 0}.wbf-say button{background:#5b46d6;color:#fff;border:0;border-radius:999px;padding:8px 18px;font:600 13px ' + SOFT + '}' +
          '.wbf-tools{margin:22px 0 0;text-align:center}';
      },
      build: function (T) {
        var items = items30(), chat = el('div', 'wbf-chat'), sugg = el('div', 'wbf-sugg');
        function say(html, me) { var m = el('div', 'wbf-msg' + (me ? ' wbf-me' : ''), html); chat.appendChild(m); if (me || chat.childNodes.length > 3) m.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); return m; }
        function answer(it) {
          var m = say('<b></b><span></span>'); m.querySelector('b').textContent = it.t;
          m.querySelector('span').textContent = it.p || 'The page says nothing more than that under this heading.';
          if (it.h) { var a = el('a'); a.href = it.h; a.textContent = 'Open the source \u2197'; m.appendChild(doc.createElement('br')); m.appendChild(a); }
        }
        function reply(q) {
          var words = q.toLowerCase().split(/\W+/).filter(function (x) { return x.length > 2; }), best = null, top = 0;
          items.forEach(function (it) { var hay = (it.t + ' ' + (it.p || '')).toLowerCase(), s = 0; words.forEach(function (x) { if (hay.indexOf(x) >= 0) s++; }); if (s > top) { top = s; best = it; } });
          if (best) answer(best); else say('Nothing on this page matches that. I can only tell you what ' + esc(PAGE.site) + ' wrote here. Try one of the topics above, or ask to see the page itself.');
        }
        T.top.appendChild(el('div', 'wbf-who', esc(PAGE.site)));
        var open = say('<b>Here is what ' + esc(PAGE.site) + ' has for you.</b><ol></ol>'), ol = open.querySelector('ol');
        items.slice(0, 6).forEach(function (it) { var li = el('li'); li.textContent = clip(it.t, 90); ol.appendChild(li); });
        T.top.appendChild(chat);
        items.slice(0, 5).forEach(function (it) {
          var b = el('button', 'wbf-pill'); b.type = 'button'; b.textContent = 'Tell me about \u201c' + clip(it.t, 44) + '\u201d';
          b.addEventListener('click', function () { say(esc(b.textContent), true); answer(it); b.remove(); });
          sugg.appendChild(b);
        });
        T.top.appendChild(sugg);
        var form = quiet(el('form', 'wbf-say', '<input type="text" aria-label="Ask about this page" placeholder="Ask about this page\u2026" autocomplete="off"><button type="submit">Ask</button>'));
        form.addEventListener('submit', function (e) { e.preventDefault(); var i = form.querySelector('input'), q = i.value.trim(); if (!q) return; say(esc(q), true); i.value = ''; reply(q); });
        T.top.appendChild(form);
        var tools = el('div', 'wbf-tools'); tools.appendChild(humanToggle('Show me the page itself', 'Put the page away', 'wbf-pill')); T.top.appendChild(tools);
        T.top.appendChild(el('div', 'wbf-legacy', 'Original page \u00b7 legacy view'));
        T.foot.innerHTML = 'Replies are looked up in the page by matching your words to its headings. ' + NOTE30;
      } },

    // Voice: there is nothing to look at. The page is read to you, one item at a time.
    { id: 'voice', name: 'Voice', fits: ['media', 'social', 'personal'], pageoff: true,
      title: function () { return PAGE.site + ' \u00b7 listening'; },
      css: function () {
        return 'html{background:#0d0b1a radial-gradient(900px 700px at 50% 38%,hsl(' + PAGE.hue + ',60%,22%) 0%,transparent 65%);background-attachment:fixed;background-color:#0d0b1a}' + LEGACY30 +
          'body{color:#b9b3d6}h1,h2,h3,h4,h5,h6{color:#e9e5ff}a:link,a:visited,a:link *,a:visited *{color:#b7a8ff}' +
          '.wbf-top{min-height:calc(100vh - 150px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px 0}' +
          '.wbf-vorb{width:170px;height:170px;border-radius:50%;border:0;cursor:pointer;background:radial-gradient(circle at 32% 30%,#fff,hsl(' + PAGE.hue + ',90%,78%) 30%,hsl(' + ((PAGE.hue + 40) % 360) + ',70%,45%) 70%,#1a1440);box-shadow:0 0 90px hsl(' + PAGE.hue + ',90%,60%),inset 0 0 30px rgba(255,255,255,.4);animation:wbfPulse 3.2s ease-in-out infinite;padding:0}' +
          '.wbf-vorb.wbf-talk{animation-duration:.7s}.wbf-vstate{font:600 11px ' + SOFT + ';letter-spacing:3px;text-transform:uppercase;color:#8f88b8;margin:34px 0 14px}' +
          '.wbf-cap{font:500 min(30px,5.4vw)/1.3 ' + SOFT + ';color:#f4f1ff;max-width:680px;min-height:2.6em;letter-spacing:-.4px;transition:opacity .4s}.wbf-cap2{font:15px/1.5 ' + SOFT + ';color:#a39cc8;max-width:560px;min-height:3em;margin-top:10px}' +
          '.wbf-vrow{display:flex;gap:10px;margin-top:26px;flex-wrap:wrap;justify-content:center}.wbf-pill{background:rgba(255,255,255,.08);color:#e9e5ff;border-color:rgba(255,255,255,.2)}' +
          '.wbf-legacy{color:#8f88b8;border-top-color:#3a3360}.wbf-foot{color:#6f688f}';
      },
      build: function (T) {
        var items = items30(), i = -1, speaking = false, timer = null;
        var orb = el('button', 'wbf-vorb'); orb.type = 'button'; orb.setAttribute('aria-label', 'Read this page aloud');
        var state = el('div', 'wbf-vstate', 'Tap the light to listen'), cap = el('div', 'wbf-cap'), cap2 = el('div', 'wbf-cap2');
        cap.textContent = PAGE.site + ' has ' + items.length + (items.length === 1 ? ' thing' : ' things') + ' to tell you.';
        function show(k) { i = (k + items.length) % items.length; cap.textContent = items[i].t; cap2.textContent = clip(items[i].p || '', 220); state.textContent = (i + 1) + ' of ' + items.length + (speaking ? ' \u00b7 speaking' : ''); }
        function stop() { speaking = false; clearTimeout(timer); orb.classList.remove('wbf-talk'); if (w.speechSynthesis) { try { w.speechSynthesis.cancel(); } catch (e) {} } if (i >= 0) state.textContent = (i + 1) + ' of ' + items.length + ' \u00b7 paused'; }
        function speak(k) {
          speaking = true; orb.classList.add('wbf-talk'); show(k);
          var text = items[i].t + '. ' + clip(items[i].p || '', 220), done = function () { if (speaking) { if (i + 1 < items.length) speak(i + 1); else { stop(); state.textContent = 'That is everything'; } } };
          if (w.speechSynthesis && w.SpeechSynthesisUtterance && O.music !== false) {      // the browser's own voice; nothing leaves the computer
            try { var u = new w.SpeechSynthesisUtterance(text); u.rate = 1.02; u.onend = done; u.onerror = function () { timer = setTimeout(done, 3500); }; w.speechSynthesis.cancel(); w.speechSynthesis.speak(u); return; } catch (e) {}
          }
          timer = setTimeout(done, 1800 + text.length * 45);
        }
        orb.addEventListener('click', function () { if (speaking) stop(); else speak(i < 0 || i + 1 >= items.length ? 0 : i); });
        eraCleanups.push(stop);
        var row = el('div', 'wbf-vrow');
        [['\u2039 Back', function () { var s = speaking; stop(); if (s) speak(i - 1); else show(i - 1); }], ['Next \u203A', function () { var s = speaking; stop(); if (s) speak(i + 1); else show(i + 1); }],
         ['Open this one \u2197', function () { if (i >= 0 && items[i].h) w.location.href = items[i].h; }]].forEach(function (b) { var x = el('button', 'wbf-pill'); x.type = 'button'; x.textContent = b[0]; x.addEventListener('click', b[1]); row.appendChild(x); });
        row.appendChild(humanToggle('Show me the page', 'Put the page away', 'wbf-pill'));
        [orb, state, cap, cap2, row].forEach(function (n) { T.top.appendChild(n); });
        T.top.appendChild(el('div', 'wbf-legacy', 'Original page \u00b7 legacy view'));
        T.foot.innerHTML = 'Spoken by your browser\u2019s built-in voice, if it has one. ' + NOTE30;
      } },

    // Spatial: no page, no scroll. The contents hang in the room as panes of glass.
    { id: 'spatial', name: 'Spatial panes', fits: ['shop', 'app', 'media'], pageoff: true,
      title: function () { return PAGE.site + ' \u00b7 room'; },
      css: function () {
        return 'html{background:#b9c4d4 linear-gradient(#dfe7f1 0%,#c2ccdb 46%,#8e98aa 46.2%,#b4bccb 100%);background-attachment:fixed;background-color:#b9c4d4}' + LEGACY30 +
          'body{max-width:none;padding:0 20px 120px}html[data-wbf-human] body{max-width:760px;background:rgba(255,255,255,.55);border-radius:28px;padding:20px 28px 120px;margin-top:20px}' +
          '.wbf-top{perspective:1400px;padding:34px 0 0}.wbf-room{display:flex;justify-content:center;align-items:center;gap:22px;min-height:66vh;transform-style:preserve-3d;transition:transform .25s ease-out}' +
          '.wbf-pane{flex:0 1 270px;min-width:0;background:rgba(255,255,255,.42);backdrop-filter:blur(26px) saturate(1.4);border:1px solid rgba(255,255,255,.75);border-radius:30px;padding:22px 22px 18px;box-shadow:0 40px 60px -20px rgba(30,40,70,.45),inset 0 1px 0 rgba(255,255,255,.9);font:15px/1.5 ' + SOFT + ';color:#2a3040;transition:transform .35s,opacity .35s;cursor:pointer}' +
          '.wbf-pane b{display:block;font:600 19px/1.22 ' + SOFT + ';letter-spacing:-.3px;margin-bottom:8px;color:#161b28}.wbf-pane small{display:block;font:600 10px ' + SOFT + ';letter-spacing:2px;text-transform:uppercase;color:#5d667a;margin-bottom:10px}' +
          '.wbf-pane a:link,.wbf-pane a:visited{display:inline-block;margin-top:12px;font:600 12px ' + SOFT + ';color:#1d4ed8}' +
          '.wbf-pane.wbf-l{transform:rotateY(32deg) translateZ(-120px);opacity:.86}.wbf-pane.wbf-r{transform:rotateY(-32deg) translateZ(-120px);opacity:.86}.wbf-pane.wbf-c{transform:translateZ(40px);flex-basis:330px}' +
          '.wbf-dock{display:flex;justify-content:center;gap:10px;margin:8px auto 0;background:rgba(255,255,255,.38);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.7);border-radius:999px;padding:8px;width:max-content;max-width:100%;flex-wrap:wrap}' +
          '.wbf-dock .wbf-pill{background:rgba(255,255,255,.6);border-color:rgba(255,255,255,.9);color:#161b28}.wbf-eye{width:9px;height:9px;border-radius:50%;background:#161b28;opacity:.5;margin:18px auto 0}' +
          '.wbf-foot{color:#4d566a}.wbf-legacy{color:#4d566a;border-top-color:#8d97aa}';
      },
      build: function (T) {
        var items = items30(), at = 0, room = el('div', 'wbf-room');
        function pane(it, cls, label) {
          var p = el('div', 'wbf-pane ' + cls), s = el('small'), b = el('b'), t = el('span');
          s.textContent = label; b.textContent = clip(it.t, 80); t.textContent = clip(it.p || '', cls === 'wbf-c' ? 260 : 110);
          p.appendChild(s); p.appendChild(b); p.appendChild(t);
          if (it.h && cls === 'wbf-c') { var a = el('a'); a.href = it.h; a.textContent = 'Step in \u2197'; p.appendChild(doc.createElement('br')); p.appendChild(a); }
          return p;
        }
        function draw() {
          room.textContent = '';
          var n = items.length, L = items[(at - 1 + n) % n], C = items[at], R = items[(at + 1) % n];
          if (n > 2 && !narrow) { var l = pane(L, 'wbf-l', 'To your left'); l.addEventListener('click', function () { at = (at - 1 + n) % n; draw(); }); room.appendChild(l); }
          room.appendChild(pane(C, 'wbf-c', PAGE.site + ' \u00b7 ' + (at + 1) + ' of ' + n));
          if (n > 1 && !narrow) { var r = pane(R, 'wbf-r', 'To your right'); r.addEventListener('click', function () { at = (at + 1) % n; draw(); }); room.appendChild(r); }
        }
        draw();
        function look(e) { if (calm) return; var x = (e.clientX / w.innerWidth - 0.5), y = (e.clientY / w.innerHeight - 0.5); room.style.setProperty('transform', 'rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 5).toFixed(2) + 'deg)', 'important'); }
        doc.addEventListener('mousemove', look); eraCleanups.push(function () { doc.removeEventListener('mousemove', look); });
        T.top.appendChild(room);
        var dock = el('div', 'wbf-dock');
        [['\u2039 Turn left', -1], ['Turn right \u203A', 1]].forEach(function (b) { var x = el('button', 'wbf-pill'); x.type = 'button'; x.textContent = b[0]; x.addEventListener('click', function () { at = (at + b[1] + items.length) % items.length; draw(); }); dock.appendChild(x); });
        dock.appendChild(humanToggle('Flatten into a page', 'Back to the room', 'wbf-pill'));
        T.top.appendChild(dock);
        T.top.appendChild(el('div', 'wbf-eye'));
        T.top.appendChild(el('div', 'wbf-legacy', 'Original page \u00b7 flat view'));
        T.foot.innerHTML = 'Move the pointer to look around. ' + NOTE30;
      } }
  ]
});

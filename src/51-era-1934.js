// ---- 1934 to 1945: the web before computers. ------------------------------------------------------
// Two attempts to link the world's knowledge with paper and film. In 1934 Paul Otlet's Mundaneum in
// Brussels kept a universal card index and answered questions by post. In 1945 Vannevar Bush
// imagined the Memex, a desk of microfilm in which a reader could tie documents together into trails.

// Universal Decimal Classification, the scheme Otlet's index used, roughly by kind of page.
var UDC = { news: '070', reference: '030', code: '004', shop: '658.8', social: '316', media: '791', personal: '929', corporate: '658', app: '004.4', general: '0' };
function udc() { return UDC[PAGE.kind] || '0'; }

era({
  id: 'archive', year: 1934, label: '1934', name: 'Before computers', tune: null, navhide: true, headhide: true, noembed: true,
  styles: [
    // The card index: every paragraph is a card, every heading a divider, the site a drawer.
    { id: 'cards', name: 'Card index (1934)', fits: ['reference', 'news', 'personal', 'general'], dither: 'gray',
      title: function () { return 'R\u00e9pertoire \u2014 ' + PAGE.site + ' \u2014 ' + udc(); },
      css: function () {
        var wood = 'repeating-linear-gradient(90deg,#6b4423 0 3px,#744a26 3px 9px,#6a4322 9px 11px,#7a4f29 11px 22px)';
        return 'html{background:#5a381c ' + wood + '}' +
          'body{background:transparent;color:#2b2620;font-family:"American Typewriter","Courier Prime","Courier New",Courier,monospace;font-size:15px;line-height:24px;max-width:700px;padding:0 20px 90px;counter-reset:wbfcard}' +
          ':is(p,blockquote,figure,table,pre,li:not(li li)):not([data-wbf-strip] *),h1,h2,h3{position:relative;background:#fbf6e4 repeating-linear-gradient(transparent 0 23px,#c7d6e6 23px 24px);background-position:0 6px;border:1px solid #d6caa8;' +
            'box-shadow:0 2px 3px rgba(0,0,0,.35);padding:34px 22px 16px;margin:12px 0;list-style:none;counter-increment:wbfcard}' +
          ':is(p,blockquote,figure,table,pre,li:not(li li)):not([data-wbf-strip] *)::before{content:"' + udc() + ' \\00B7  " counter(wbfcard);position:absolute;left:22px;top:7px;font-size:11px;color:#a23b2a;letter-spacing:1px}' +
          ':is(p,blockquote,figure,table,pre,li:not(li li)):not([data-wbf-strip] *)::after{content:"";position:absolute;left:50%;bottom:6px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#5a381c;box-shadow:inset 0 1px 2px #000}' +
          ':is(p,blockquote,figure,table,pre,li:not(li li)):not([data-wbf-strip] *){border-top:4px solid #fbf6e4;box-shadow:0 2px 3px rgba(0,0,0,.35),inset 0 26px 0 -24px #d66}' +
          'h1,h2,h3{background:#e2cf98;border-color:#bfa86c;font-weight:bold;text-transform:uppercase;letter-spacing:2px;font-size:16px;line-height:24px;padding:16px 22px 12px;margin:30px 0 10px;border-radius:0 12px 0 0}' +
          'h1::before,h2::before,h3::before{content:"DIVIDER " counter(wbfcard);position:absolute;right:16px;top:-14px;background:#e2cf98;border:1px solid #bfa86c;border-bottom:0;border-radius:6px 6px 0 0;padding:0 10px;font-size:10px;letter-spacing:1px;line-height:14px}' +
          'h4,h5,h6{font-size:15px;text-decoration:underline}' +
          'a:link,a:visited,a:link *,a:visited *{color:#1b3a6b;text-decoration:underline;text-decoration-style:dotted}a:hover{background:#f2e49b}' +
          'img[data-wbf-pic]{max-width:min(100%,300px);border:10px solid #f4efe0;box-shadow:0 2px 4px rgba(0,0,0,.4);transform:rotate(-1.2deg);margin:16px auto;background:#f4efe0;filter:url(#wbf-gray) sepia(.55) contrast(1.1)}' +
          'img:not([data-wbf-pic]),svg,iframe,video{display:none}' +
          'button,input[type=submit],input[type=button]{background:#e2cf98;color:#2b2620;border:1px solid #8a7240;font:13px "Courier New",monospace;padding:2px 10px}' +
          'input,textarea,select{background:#fbf6e4;color:#2b2620;border:1px solid #8a7240;font:13px "Courier New",monospace}' +
          'td,th{border-bottom:1px solid #d6caa8}hr{border:0;height:0;margin:20px 0;background:none}' +
          '.wbf-top{padding:30px 0 6px}.wbf-drawer{background:#7a4f29 linear-gradient(#8a5a30,#6b4423);border:2px solid #4a2c14;border-radius:4px;padding:22px;text-align:center;box-shadow:inset 0 2px 0 rgba(255,255,255,.15),0 4px 10px rgba(0,0,0,.5)}' +
          '.wbf-plate{display:inline-block;background:linear-gradient(#e9cf7a,#b8932f);border:2px solid #7d6220;border-radius:3px;padding:6px 18px;box-shadow:inset 0 1px 0 #fff4c4,0 2px 3px rgba(0,0,0,.5);font:bold 13px Georgia,serif;letter-spacing:2px;color:#3a2a08;text-transform:uppercase}' +
          '.wbf-plate i{display:block;font:12px "Courier New",monospace;font-style:normal;letter-spacing:1px;margin-top:2px}' +
          '.wbf-pull{width:70px;height:16px;margin:14px auto 0;border-radius:0 0 30px 30px;background:linear-gradient(#e9cf7a,#8a6c22);box-shadow:0 3px 4px rgba(0,0,0,.5)}' +
          '.wbf-ask{background:#f6efd6;border:1px solid #bfa86c;margin:16px 0 0;padding:14px 18px;font-size:14px;box-shadow:0 2px 3px rgba(0,0,0,.35)}' +
          '.wbf-ask b{display:block;font:bold 12px Georgia,serif;letter-spacing:3px;text-transform:uppercase;margin-bottom:6px}.wbf-ask input[type=text]{width:60%}.wbf-ask p{all:unset;display:block;margin-top:8px;color:#8a3b2a}' +
          '.wbf-foot{color:#e9d9b8;font-size:12px;line-height:18px;margin-top:40px;text-align:center}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-drawer', '<div class="wbf-plate">' + esc(PAGE.site) + '<i>U.D.C. ' + esc(udc()) + ' \u00b7 ' + num(PAGE.words) + ' words on cards</i></div><div class="wbf-pull"></div>'));
        var ask = quiet(el('form', 'wbf-ask', '<b>Enquiries by post or telegram</b>Your question: <input type="text" aria-label="Your question"> <button type="submit">Send by telegram</button><p></p>'));
        ask.addEventListener('submit', function (e) {
          e.preventDefault();
          var q = ask.querySelector('input').value.trim(), out = ask.querySelector('p');
          if (!q) return;
          var hits = 0, low = q.toLowerCase();
          Array.prototype.forEach.call(doc.querySelectorAll('p,li,h1,h2,h3'), function (n) { if (!n.closest('.wbf-keep') && (n.textContent || '').toLowerCase().indexOf(low) >= 0) hits++; });
          out.textContent = 'TELEGRAM RECEIVED STOP ' + hits + ' CARDS FOUND STOP COPIES WILL BE POSTED TO YOU IN SIX TO EIGHT WEEKS STOP';
          if (hits && w.find) w.find(q);
        });
        T.top.appendChild(ask);
        T.foot.innerHTML = 'R\u00e9pertoire Bibliographique Universel \u00b7 Brussels \u00b7 ' + dateIn(1934) + '<br>Paul Otlet and Henri La Fontaine\u2019s card index answered questions by post. This drawer was filed from ' + esc(PAGE.host) + '.';
      } },

    // The Memex: the page on lit microfilm, a trail of what it links to, levers to move through it.
    { id: 'memex', name: 'Memex desk (1945)', fits: ['code', 'media', 'app', 'shop', 'social', 'corporate'], side: 210, sideRight: true, frame: true,
      title: function () { return 'MEMEX \u00b7 ' + PAGE.site; },
      css: function () {
        return 'html{background:#2a1d12 radial-gradient(120% 80% at 50% 0%,#5a4330,#2a1d12 70%);background-attachment:fixed}' +
          'body{background:#e9d39a radial-gradient(ellipse at 50% 40%,#fbedc2 0%,#e7cf93 55%,#bf9d5a 100%);color:#2e2010;font-family:"Times New Roman",Times,serif;font-size:16px;line-height:1.45;max-width:980px;padding:24px 34px 80px;margin:26px auto 90px;' +
            'border:18px solid #3a2a1a;border-radius:10px;box-shadow:inset 0 0 0 2px #8a6a3a,inset 0 0 80px rgba(80,40,0,.45),0 12px 40px rgba(0,0,0,.7);counter-reset:wbfframe}' +
          'body>*:not(.wbf-keep){filter:sepia(.55) contrast(1.08)}' +
          'h1,h2,h3{font-family:"Times New Roman",serif;color:#2e2010;counter-increment:wbfframe;border-top:1px solid rgba(46,32,16,.35);padding-top:8px}' +
          'h1::before,h2::before,h3::before{content:"FRAME " counter(wbfframe) "  \\00B7  ";font:11px "Courier New",monospace;letter-spacing:2px;color:#7a5a2a;vertical-align:middle}' +
          'h1{font-size:28px}h2{font-size:22px}h3{font-size:18px}' +
          'a:link,a:visited,a:link *,a:visited *{color:#5a2a08;text-decoration:underline}a:hover{background:rgba(90,42,8,.15)}' +
          'img[data-wbf-pic]{max-width:min(100%,360px);filter:grayscale(1) sepia(.8) contrast(1.15) brightness(.95);border:1px solid #7a5a2a;margin:12px auto}' +
          'svg,iframe,video{display:none}hr{border:0;border-top:1px dashed #7a5a2a;height:0;margin:16px 0;background:none}' +
          'button,input[type=submit],input[type=button]{background:#3a2a1a;color:#e9d39a;border:2px outset #6a5030;font:12px "Courier New",monospace;padding:3px 10px}' +
          'input,textarea,select{background:#fbedc2;color:#2e2010;border:1px solid #7a5a2a;font:13px "Times New Roman",serif}' +
          '.wbf-top{margin:-24px -34px 18px;padding:12px 34px;background:#3a2a1a;color:#d8b86a;display:flex;justify-content:space-between;align-items:center;font:11px "Courier New",monospace;letter-spacing:2px;text-transform:uppercase}' +
          '.wbf-top b{font:bold 15px Georgia,serif;letter-spacing:6px;color:#f0d48a}' +
          '.wbf-side{position:fixed;top:60px;right:16px;width:210px;max-height:calc(100vh - 140px);overflow:auto;background:#3a2a1a;color:#d8b86a;border:3px solid #5a4330;border-radius:6px;padding:12px;font:11px/1.5 "Courier New",monospace;box-shadow:0 6px 20px rgba(0,0,0,.6)}' +
          '.wbf-side h6{font:bold 12px Georgia,serif;letter-spacing:4px;color:#f0d48a;margin:0 0 8px}.wbf-side ol{margin:0;padding:0;list-style:none}' +
          '.wbf-side li{margin:0 0 7px;padding-left:10px;border-left:2px solid #8a6a3a}.wbf-side li b{color:#f0d48a;font-weight:normal}.wbf-side a:link,.wbf-side a:visited{color:#e9d39a;text-decoration:none}.wbf-side a:hover{text-decoration:underline}' +
          '.wbf-levers{display:flex;gap:8px;margin:10px 0 0}.wbf-levers button{flex:1}' +
          '.wbf-foot{margin:40px -34px -80px;padding:14px 34px;background:#3a2a1a;color:#d8b86a;font:11px/1.6 "Courier New",monospace}' +
          '@media (max-width:640px){body{border-width:8px;padding:16px 14px 70px;margin:8px auto 80px}.wbf-top{margin:-16px -14px 14px;padding:10px 14px;flex-wrap:wrap;gap:4px}.wbf-foot{margin:30px -14px -70px;padding:12px 14px}}';
      },
      build: function (T) {
        T.top.innerHTML = '<span>Projection position 1</span><b>MEMEX</b><span>Reel ' + (hash(host) % 900 + 100) + ' \u00b7 ' + esc(PAGE.host) + '</span>';
        var trail = el('div', '', '<h6>TRAIL</h6>'), ol = el('ol');
        var letters = (PAGE.site.replace(/[^A-Za-z]/g, '').toUpperCase() + 'XXX').slice(0, 3);
        (PAGE.heads.length ? PAGE.heads : PAGE.nav.map(function (n) { return { t: n.t, h: n.h }; })).slice(0, 14).forEach(function (h, i) {
          var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = clip(h.t, 70);
          li.appendChild(el('b', '', letters + '-' + (i + 1) + '  ')); li.appendChild(a); ol.appendChild(li);
        });
        trail.appendChild(ol); T.side.appendChild(trail);
        var lev = el('div', 'wbf-levers');
        [['\u25B2 Lever', -1], ['Lever \u25BC', 1]].forEach(function (b) {
          var x = el('button', '', b[0]); x.type = 'button';
          x.addEventListener('click', function () { w.scrollBy({ top: b[1] * w.innerHeight * 0.85, behavior: calm ? 'auto' : 'smooth' }); });
          lev.appendChild(x);
        });
        T.side.appendChild(lev);
        T.foot.innerHTML = 'After Vannevar Bush, \u201cAs We May Think\u201d (1945): a desk that stores a reader\u2019s books on microfilm, and lets him tie any two items together into a trail. This trail was made from the headings of ' + esc(PAGE.host) + '.';
      } }
  ]
});

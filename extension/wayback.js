/*!
 * Wayback Filter — dress any web page like it's 1998 on GeoCities.
 * No servers, no AI, no dependencies. Runs as a Chrome extension or a bookmarklet.
 * Running it a second time on the same page undoes it.
 *
 * Optional settings, read from window.__waybackOptions:
 *   theme:    one of the theme names below, or 'random' (default)
 *   splash:   show the "CLICK HERE TO ENTER" screen first (default true)
 *   music:    chiptune "MIDI" music (default true)
 *   sparkles: sparkle cursor trail (default true)
 */
(function () {
  var KEY = '__waybackFilter';
  var w = window;

  // ---- Toggle off if already active -------------------------------------
  if (w[KEY]) { w[KEY].off(); w[KEY] = null; return; }

  var O = w.__waybackOptions || {};
  var doc = document;
  if (!doc.body) return;
  var cleanups = [];
  var made = [];
  function add(el, parent) { (parent || doc.body).appendChild(el); made.push(el); return el; }
  function el(tag, css, html) {
    var e = doc.createElement(tag);
    if (css) e.style.cssText = css;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // ---- Tiled backgrounds (generated SVG, so no external assets) ----------
  function svgTile(inner, size) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '">' + inner + '</svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
  }
  var THEMES = [
    { name: 'Deep Space', bg: '#000022', fg: '#ffff00', link: '#00ffff', vlink: '#ff66ff', alink: '#ff0000',
      tile: svgTile('<rect width="64" height="64" fill="#000022"/>' +
        '<circle cx="8" cy="10" r="1.5" fill="#fff"/><circle cx="40" cy="30" r="1" fill="#9cf"/>' +
        '<circle cx="55" cy="6" r="1.2" fill="#fff"/><circle cx="22" cy="50" r="1.4" fill="#ff9"/>' +
        '<circle cx="58" cy="52" r="1" fill="#fff"/>', 64) },
    { name: 'Parchment', bg: '#f4e4b0', fg: '#330000', link: '#0000ee', vlink: '#551a8b', alink: '#ff0000',
      tile: svgTile('<rect width="40" height="40" fill="#f4e4b0"/><rect width="40" height="40" fill="none" stroke="#e6d08a" stroke-width="2"/>' +
        '<circle cx="12" cy="14" r="6" fill="#ecd998" opacity=".5"/><circle cx="30" cy="28" r="8" fill="#e9d38c" opacity=".4"/>', 40) },
    { name: 'Hot Pink Argyle', bg: '#ff00aa', fg: '#ffffff', link: '#ffff00', vlink: '#00ff99', alink: '#00ffff',
      tile: svgTile('<rect width="48" height="48" fill="#ff00aa"/><path d="M24 0 L48 24 L24 48 L0 24Z" fill="#aa0077"/>' +
        '<path d="M24 12 L36 24 L24 36 L12 24Z" fill="#ff66cc"/>', 48) },
    { name: 'Matrix Green', bg: '#001a00', fg: '#33ff33', link: '#ffffff', vlink: '#99ff99', alink: '#ffff00',
      tile: svgTile('<rect width="32" height="32" fill="#001a00"/><path d="M0 0H32M0 0V32" stroke="#003300" stroke-width="1"/>' +
        '<rect x="14" y="14" width="3" height="3" fill="#00aa00"/>', 32) },
    { name: 'Sky and Clouds', bg: '#66ccff', fg: '#000066', link: '#cc0000', vlink: '#660066', alink: '#ff6600',
      tile: svgTile('<rect width="96" height="96" fill="#66ccff"/>' +
        '<ellipse cx="30" cy="30" rx="22" ry="9" fill="#fff" opacity=".9"/><ellipse cx="44" cy="25" rx="14" ry="8" fill="#fff" opacity=".9"/>' +
        '<ellipse cx="72" cy="74" rx="18" ry="7" fill="#fff" opacity=".8"/>', 96) },
    { name: 'Disco Checker', bg: '#220044', fg: '#ffffff', link: '#ffcc00', vlink: '#ff66ff', alink: '#33ff33',
      tile: svgTile('<rect width="40" height="40" fill="#220044"/><rect width="20" height="20" fill="#5500aa"/><rect x="20" y="20" width="20" height="20" fill="#5500aa"/>', 40) }
  ];
  var T = null;
  THEMES.forEach(function (t) { if (t.name === O.theme) T = t; });
  if (!T) T = pick(THEMES);

  // ---- Read the page before touching it -----------------------------------
  // Modern pages keep a lot in the DOM that you never see: closed menus, dialogs, screen-reader text,
  // off-canvas drawers. Flattening the layout would dig all of it up, so first note what is hidden
  // right now (data-wbf-hide), what is laid out with flex/grid (data-wbf-flat), and which images are
  // real pictures (data-wbf-pic). `first` is true only for the pass that runs before our stylesheet,
  // while position and size still mean what the page intended.
  var seen = 0;
  function mark(n, attr) {
    n.setAttribute(attr, '1');
    cleanups.push(function () { n.removeAttribute(attr); });
  }
  function frame(im) {
    if (im.hasAttribute('data-wbf-pic') || im.closest('.wbf-keep')) return;
    if (/\.gif(\?|$)/i.test(im.currentSrc || im.src || '')) return;              // animated GIFs stay un-mangled
    if (Math.max(im.naturalWidth || 0, im.width || 0) >= 120) mark(im, 'data-wbf-pic');
  }
  function hiddenNow(n, cs, first) {
    if (cs.visibility === 'hidden' || cs.visibility === 'collapse' || parseFloat(cs.opacity) === 0) return true;
    if (!first) return false;
    var r = n.getBoundingClientRect();
    var clips = cs.overflowX !== 'visible' || cs.overflowY !== 'visible';
    if (clips && (r.width < 1 || r.height < 1)) return true;                      // collapsed panels
    if (cs.position === 'absolute' || cs.position === 'fixed') {
      if (clips && (r.width < 3 || r.height < 3)) return true;                    // screen-reader-only text
      if (cs.clipPath && cs.clipPath !== 'none' && /inset\(\s*(50%|100%)/.test(cs.clipPath)) return true;
      var x = r.left + w.scrollX, y = r.top + w.scrollY;
      if (x + r.width <= 0 || y + r.height <= 0 || x >= doc.documentElement.scrollWidth) return true;   // parked off-screen
    }
    return false;
  }
  function scan(root, first) {
    var kids = root.children || [];
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (seen > 20000) return;
      if (n.hasAttribute('data-wbf-hide') || (n.classList && n.classList.contains('wbf-keep'))) continue;
      var tag = n.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE' || tag === 'svg') continue;
      seen++;
      var cs = w.getComputedStyle(n);
      if (cs.display === 'none') continue;
      if (hiddenNow(n, cs, first)) { mark(n, 'data-wbf-hide'); continue; }
      var d = cs.display;
      if (!n.hasAttribute('data-wbf-flat') && (d === 'flex' || d === 'grid' || d === 'inline-flex' || d === 'inline-grid')) mark(n, 'data-wbf-flat');
      if (tag === 'IMG') frame(n);
      scan(n, first);
    }
  }
  scan(doc.body, true);

  // ---- Stylesheet override ------------------------------------------------
  var rainbow = 'linear-gradient(90deg,#f00,#fa0,#ff0,#0c0,#09f,#60f,#f0f)';
  var OURS = ':not([class*="wbf-"]):not(.wbf-keep *)';
  var css = [
    'html,body{background:' + T.bg + ' ' + T.tile + ' repeat !important;color:' + T.fg + ' !important;' +
      'font-family:"Comic Sans MS","Comic Sans","Chalkboard SE",cursive !important;font-size:16px !important;line-height:1.35 !important}',
    // Strip modern styling from the page's own elements (never from our injected ones, marked wbf-*)
    'body *:not(svg):not(svg *)' + OURS + '{background-image:none !important;box-shadow:none !important;text-shadow:none !important;' +
      'border-radius:0 !important;font-family:inherit !important;letter-spacing:0 !important;transition:none !important;animation:none !important;' +
      'backdrop-filter:none !important;filter:none !important}',
    'body :is(div,section,article,main,aside,nav,header,footer,ul,ol,li,p,span,form,figure,table,td,th,tr)' + OURS + '{' +
      'background-color:transparent !important;color:inherit !important;position:static !important;float:none !important;' +
      'max-width:100% !important;transform:none !important}',
    'body :is(div,section,article,main,aside,nav,header,footer,form,figure)' + OURS + '{margin:0 !important;padding:6px !important;min-height:0 !important}',
    '[data-wbf-flat]{display:block !important}',
    '[data-wbf-hide]{display:none !important}',
    '.wbf-blink,.wbf-rainbowtext,.wbf-wrap{font-family:inherit !important}',
    'a{background-color:transparent !important}',
    'blockquote{background-color:rgba(0,0,0,.3) !important;color:inherit !important}',
    'body{margin:0 auto !important;padding:12px 8px 24px !important;max-width:760px !important}',
    'body .wbf-wrap{border:6px ridge ' + T.link + ';padding:12px;background:rgba(0,0,0,.28) !important;margin:12px 0}',
    'a:link,a:link *{color:' + T.link + ' !important;text-decoration:underline !important}',
    'a:visited,a:visited *{color:' + T.vlink + ' !important}',
    'a:hover,a:hover *,a:active,a:active *{color:' + T.alink + ' !important}',
    'h1,h2,h3,h4{text-align:center !important;margin:.8em 0 .4em !important;font-weight:bold !important;color:inherit !important;' +
      'text-shadow:2px 2px 0 #000 !important}',
    'h1{font-size:34px !important}',
    'h2{font-size:26px !important;text-decoration:underline !important}',
    'h3{font-size:20px !important;font-style:italic !important}',
    'p,li{text-align:left !important}',
    'img{max-width:100% !important;height:auto !important}',
    // Only real pictures get the 90s photo-frame treatment; small icons and avatars stay inline
    'img[data-wbf-pic]{max-width:min(100%,340px) !important;display:block !important;margin:8px auto !important;' +
      'border:4px outset ' + T.link + ' !important;image-rendering:pixelated !important;' +
      'filter:contrast(1.25) saturate(1.7) !important;padding:2px !important;background:#fff !important}',
    'hr{height:10px !important;border:0 !important;background:' + rainbow + ' !important;margin:16px 0 !important}',
    'button,input[type=submit],input[type=button]{background:#c0c0c0 !important;color:#000 !important;border:3px outset #fff !important;padding:3px 10px !important;' +
      'font-family:Arial,sans-serif !important;font-size:13px !important}',
    'input,textarea,select{background:#fff !important;color:#000 !important;border:2px inset #888 !important;font-family:"Courier New",monospace !important}',
    'table{border:3px ridge ' + T.link + ' !important;border-collapse:separate !important;border-spacing:2px !important;width:auto !important}',
    'table{max-width:100% !important}',
    'td,th{border:1px solid ' + T.link + ' !important;padding:4px !important;white-space:normal !important;overflow-wrap:anywhere !important}',
    'pre,code{font-family:"Courier New",monospace !important;background:#000 !important;color:#33ff33 !important;padding:2px 4px !important}',
    'pre{border:2px inset #888 !important;padding:8px !important;overflow:auto !important}',
    'blockquote{border-left:8px double ' + T.link + ' !important;margin:12px 16px !important;padding-left:10px !important;font-style:italic !important}',
    'video,iframe,canvas{max-width:100% !important}',
    '@keyframes wbfBlink{50%{opacity:0}}',
    '.wbf-blink{animation:wbfBlink 1s steps(1) infinite !important}',
    '@keyframes wbfRainbow{to{background-position:200% 0}}',
    '.wbf-rainbowtext{background:' + rainbow + ' 0 0/200% 100% !important;-webkit-background-clip:text !important;background-clip:text !important;' +
      '-webkit-text-fill-color:transparent !important;animation:wbfRainbow 2s linear infinite !important;font-weight:bold !important}',
    '.wbf-marquee{overflow:hidden !important;white-space:nowrap !important;border:3px ridge ' + T.link + ' !important;background:#000 !important;' +
      'padding:4px 0 !important;margin:8px 0 !important}',
    '.wbf-marquee span{display:inline-block !important;padding-left:100% !important;animation:wbfScroll 14s linear infinite !important;color:#ff0 !important;font-weight:bold !important}',
    '@keyframes wbfScroll{to{transform:translateX(-100%)}}',
    '.wbf-btn88{display:inline-block !important;width:88px !important;height:31px !important;line-height:31px !important;text-align:center !important;' +
      'font:bold 11px Arial,sans-serif !important;border:2px outset #ddd !important;margin:3px !important;color:#fff !important;text-decoration:none !important;vertical-align:middle !important}'
  ].join('\n');
  var style = add(el('style'), doc.head || doc.documentElement);
  style.setAttribute('data-wbf', '1');
  style.textContent = css;

  // ---- Page-level touches -------------------------------------------------
  var oldTitle = doc.title;
  doc.title = '~*~ ' + oldTitle.replace(/^~\*~\s*/, '') + ' ~*~ (Under Construction)';
  cleanups.push(function () { doc.title = oldTitle; });

  // Flatten modern flex/grid layouts into plain stacked blocks, and frame the real pictures.
  // The first pass already ran above, before the stylesheet; this keeps up as the page adds content.
  if (w.MutationObserver) {
    var pending = null;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) {
          if (!pending) pending = setTimeout(function () { pending = null; scan(doc.body, false); }, 600);
          return;
        }
      }
    });
    mo.observe(doc.body, { childList: true, subtree: true });
    cleanups.push(function () { mo.disconnect(); if (pending) clearTimeout(pending); });
  }
  // Late-loading images only know their size once they arrive
  function onLoad(e) { if (e.target && e.target.tagName === 'IMG') frame(e.target); }
  doc.addEventListener('load', onLoad, true);
  cleanups.push(function () { doc.removeEventListener('load', onLoad, true); });

  // Wrap the main-ish content in a ridged "table"
  var main = doc.querySelector('main, article, [role=main]');
  if (main) { main.classList.add('wbf-wrap'); cleanups.push(function () { main.classList.remove('wbf-wrap'); }); }

  // Rainbow-animate the first h1
  var h1 = doc.querySelector('h1');
  if (h1) { h1.classList.add('wbf-rainbowtext'); cleanups.push(function () { h1.classList.remove('wbf-rainbowtext'); }); }

  // Blink "new"/"free"/"sale" style words in headings
  Array.prototype.forEach.call(doc.querySelectorAll('h2,h3,strong,b'), function (n, i) {
    if (i < 6 && /\b(new|free|sale|now|today|hot|best)\b/i.test(n.textContent)) {
      n.classList.add('wbf-blink'); cleanups.push(function () { n.classList.remove('wbf-blink'); });
    }
  });

  // ---- Injected GeoCities furniture ---------------------------------------
  var top = el('div', 'text-align:center');
  top.className = 'wbf-keep';
  top.innerHTML =
    '<div class="wbf-marquee"><span>~*~ Welcome to my homepage!!! ~*~ Thanks for visiting ~*~ Please sign my guestbook ~*~ ' +
    'This page is ' + (Math.random() < .5 ? 'under construction' : 'best viewed in Netscape Navigator 4.0 at 800x600') + ' ~*~</span></div>' +
    '<div style="margin:6px 0"><span class="wbf-blink" style="font-weight:bold;color:#f00">&#9888; UNDER CONSTRUCTION &#9888;</span></div>';
  doc.body.insertBefore(top, doc.body.firstChild); made.push(top);

  var visits = 1000 + Math.floor(Math.random() * 98000);
  var digits = String(visits).padStart(6, '0').split('').map(function (d) {
    return '<span style="display:inline-block;background:#000;color:#0f0;font:bold 18px \'Courier New\',monospace;padding:2px 5px;border:1px inset #888;margin:1px">' + d + '</span>';
  }).join('');

  function badge(label, bg) { return '<span class="wbf-btn88" style="background:' + bg + ' !important">' + label + '</span>'; }
  var foot = el('div', 'text-align:center;margin-top:28px');
  foot.className = 'wbf-keep';
  foot.innerHTML =
    '<hr>' +
    '<p style="text-align:center !important">You are visitor number</p><div>' + digits + '</div>' +
    '<p style="text-align:center !important;margin:12px 0 4px">' +
      badge('Netscape Now!', '#003399') + badge('IE 4.0', '#1166cc') + badge('Made on a Mac', '#666') +
      badge('Valid HTML 3.2', '#009933') + badge('Webring', '#990066') + badge('Guestbook', '#cc6600') + '</p>' +
    '<p style="text-align:center !important;font-size:13px !important">' +
      '<span class="wbf-rainbowtext">[ &lt;&lt; Prev ]  [ Random ]  [ Next &gt;&gt; ]</span><br>' +
      'This site is a proud member of the <b>Cool Pages Webring</b></p>' +
    '<p style="text-align:center !important;font-size:12px !important">&copy; 1998 &mdash; Last updated ' +
      new Date(1998, Math.floor(Math.random() * 12), 1 + Math.floor(Math.random() * 27)).toDateString() +
      ' &mdash; <a href="mailto:webmaster@geocities.com">Email me!</a></p>';
  add(foot);

  // ---- Sparkle cursor trail ----------------------------------------------
  if (O.sparkles !== false) {
    var sparkles = ['\u2726', '\u2727', '\u2605', '\u2736', '\u272A'];
    var colors = ['#ff0', '#0ff', '#f0f', '#fff', '#f90', '#6f6'];
    var last = 0;
    var onMove = function (e) {
      var now = Date.now();
      if (now - last < 35) return;
      last = now;
      var s = el('span', 'position:fixed;pointer-events:none;z-index:2147483647;font-size:' + (10 + Math.random() * 12) +
        'px;color:' + pick(colors) + ';left:' + (e.clientX + (Math.random() * 10 - 5)) + 'px;top:' + (e.clientY + (Math.random() * 10 - 5)) + 'px;' +
        'transition:transform .8s ease-in,opacity .8s ease-in;opacity:1;transform:translateY(0) scale(1)', pick(sparkles));
      s.className = 'wbf-keep';
      doc.body.appendChild(s);
      requestAnimationFrame(function () {
        s.style.transform = 'translateY(24px) scale(.2)'; s.style.opacity = '0';
      });
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 900);
    };
    doc.addEventListener('mousemove', onMove, true);
    cleanups.push(function () { doc.removeEventListener('mousemove', onMove, true); });
  }

  // ---- Chiptune MIDI-ish music (WebAudio, starts on a click) --------------
  var audio = null, timer = null, playing = false;
  function startMusic() {
    var AC = w.AudioContext || w.webkitAudioContext;
    if (!AC || playing) return;
    audio = new AC(); playing = true;
    var notes = [60, 64, 67, 72, 71, 67, 64, 67, 65, 69, 72, 77, 76, 72, 69, 72];
    var i = 0;
    timer = setInterval(function () {
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = 'square';
      o.frequency.value = 440 * Math.pow(2, (notes[i % notes.length] - 69) / 12);
      g.gain.setValueAtTime(0.04, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0005, audio.currentTime + 0.22);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.24);
      i++;
    }, 240);
  }
  function stopMusic() { playing = false; if (timer) clearInterval(timer); if (audio) { try { audio.close(); } catch (e) {} } audio = null; }
  cleanups.push(stopMusic);

  // ---- Splash "Enter" screen ---------------------------------------------
  if (O.splash !== false) {
    var splash = el('div',
      'position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;flex-direction:column;' +
      'background:' + T.bg + ' ' + T.tile + ';color:' + T.fg + ';font-family:"Comic Sans MS",cursive;text-align:center;padding:20px');
    splash.className = 'wbf-keep';
    splash.innerHTML =
      '<div style="font-size:15px;margin-bottom:6px">~*~ theme: ' + T.name + ' ~*~</div>' +
      '<div style="font-size:42px;font-weight:bold;margin:8px" class="wbf-rainbowtext">WELCOME!!!</div>' +
      '<div style="margin:10px 0" class="wbf-blink">&#9888; This page is best viewed at 800x600 &#9888;</div>' +
      '<a href="#" class="wbf-enter" style="font-size:26px;color:' + T.link + ';text-decoration:underline">[ CLICK HERE TO ENTER ]</a>' +
      '<div style="margin-top:18px;font-size:13px"><label><input type="checkbox" class="wbf-music"' + (O.music !== false ? ' checked' : '') + '> turn on the MIDI music</label></div>' +
      '<div style="margin-top:10px;font-size:12px">(run Wayback Filter again to go back to the future)</div>';
    add(splash);
    splash.querySelector('.wbf-enter').addEventListener('click', function (e) {
      e.preventDefault();
      if (splash.querySelector('.wbf-music').checked) startMusic();
      splash.style.display = 'none';
    });
  } else if (O.music !== false) {
    // No splash: browsers only allow sound after a click, so start on the first one
    var firstClick = function () { doc.removeEventListener('pointerdown', firstClick, true); startMusic(); };
    doc.addEventListener('pointerdown', firstClick, true);
    cleanups.push(function () { doc.removeEventListener('pointerdown', firstClick, true); });
  }

  // ---- Public handle (undo) ----------------------------------------------
  w[KEY] = {
    theme: T.name,
    off: function () {
      cleanups.forEach(function (f) { try { f(); } catch (e) {} });
      made.forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
      // any sparkles still mid-fade
      Array.prototype.forEach.call(doc.querySelectorAll('.wbf-keep'), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    }
  };
})();

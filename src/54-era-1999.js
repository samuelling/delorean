// ---- 1999: everyone gets a home page, a visitor counter and a MIDI file. ----------------------------
// Six neighbourhoods of the same city. The furniture is shared; the wallpaper is not.

var GEO = [
  { id: 'space', name: 'Deep Space', fits: ['media', 'reference', 'general'], bg: '#000022', fg: '#ffff00', link: '#00ffff', vlink: '#ff66ff', alink: '#ff0000',
    tile: tiled('<rect width="64" height="64" fill="#000022"/><circle cx="8" cy="10" r="1.5" fill="#fff"/><circle cx="40" cy="30" r="1" fill="#9cf"/><circle cx="55" cy="6" r="1.2" fill="#fff"/><circle cx="22" cy="50" r="1.4" fill="#ff9"/><circle cx="58" cy="52" r="1" fill="#fff"/>', 64) },
  { id: 'parchment', name: 'Parchment', fits: ['news', 'reference', 'general'], bg: '#f4e4b0', fg: '#330000', link: '#0000ee', vlink: '#551a8b', alink: '#ff0000',
    tile: tiled('<rect width="40" height="40" fill="#f4e4b0"/><rect width="40" height="40" fill="none" stroke="#e6d08a" stroke-width="2"/><circle cx="12" cy="14" r="6" fill="#ecd998" opacity=".5"/><circle cx="30" cy="28" r="8" fill="#e9d38c" opacity=".4"/>', 40) },
  { id: 'argyle', name: 'Hot Pink Argyle', fits: ['social', 'shop', 'general'], bg: '#ff00aa', fg: '#ffffff', link: '#ffff00', vlink: '#00ff99', alink: '#00ffff',
    tile: tiled('<rect width="48" height="48" fill="#ff00aa"/><path d="M24 0 L48 24 L24 48 L0 24Z" fill="#aa0077"/><path d="M24 12 L36 24 L24 36 L12 24Z" fill="#ff66cc"/>', 48) },
  { id: 'matrix', name: 'Matrix Green', fits: ['code', 'app'], bg: '#001a00', fg: '#33ff33', link: '#ffffff', vlink: '#99ff99', alink: '#ffff00',
    tile: tiled('<rect width="32" height="32" fill="#001a00"/><path d="M0 0H32M0 0V32" stroke="#003300" stroke-width="1"/><rect x="14" y="14" width="3" height="3" fill="#00aa00"/>', 32) },
  { id: 'sky', name: 'Sky and Clouds', fits: ['personal', 'corporate', 'general'], bg: '#66ccff', fg: '#000066', link: '#cc0000', vlink: '#660066', alink: '#ff6600',
    tile: tiled('<rect width="96" height="96" fill="#66ccff"/><ellipse cx="30" cy="30" rx="22" ry="9" fill="#fff" opacity=".9"/><ellipse cx="44" cy="25" rx="14" ry="8" fill="#fff" opacity=".9"/><ellipse cx="72" cy="74" rx="18" ry="7" fill="#fff" opacity=".8"/>', 96) },
  { id: 'disco', name: 'Disco Checker', fits: ['media', 'social', 'general'], bg: '#220044', fg: '#ffffff', link: '#ffcc00', vlink: '#ff66ff', alink: '#33ff33',
    tile: tiled('<rect width="40" height="40" fill="#220044"/><rect width="20" height="20" fill="#5500aa"/><rect x="20" y="20" width="20" height="20" fill="#5500aa"/>', 40) }
];
function geoCss() {
  var T = this;
  return 'html,body{background:' + T.bg + ' ' + T.tile + ' repeat;color:' + T.fg + '}' +
    'body{font-family:"Comic Sans MS","Comic Sans","Chalkboard SE",cursive;font-size:16px;line-height:1.35;max-width:780px;padding:12px 10px 60px}' +
    'a:link,a:link *{color:' + T.link + ';text-decoration:underline}a:visited,a:visited *{color:' + T.vlink + '}a:hover,a:hover *,a:active,a:active *{color:' + T.alink + '}' +
    'h1,h2,h3,h4{text-align:center;text-shadow:2px 2px 0 #000}h1{font-size:34px}h2{font-size:26px;text-decoration:underline}h3{font-size:20px;font-style:italic}h4,h5,h6{font-size:16px}' +
    'h1{background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:none;animation:wbfRainbow 2s linear infinite}' +
    'img[data-wbf-pic]{border:4px outset ' + T.link + ';padding:2px;background:#fff}' +
    'hr{height:10px;border:0;background:' + RAINBOW + ';margin:16px 0}' +
    'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:3px outset #fff;padding:3px 10px;font-family:Arial,sans-serif}' +
    'input,textarea,select{background:#fff;color:#000;border:2px inset #888;font-family:"Courier New",monospace}' +
    'table{border:3px ridge ' + T.link + ';border-spacing:2px}td,th{border:1px solid ' + T.link + '}' +
    'pre,code{font-family:"Courier New",monospace;background:#000;color:#33ff33;padding:2px 4px}pre{border:2px inset #888;padding:8px;overflow:auto}' +
    'blockquote{border-left:8px double ' + T.link + ';margin:12px 16px;padding-left:10px;font-style:italic;background:rgba(0,0,0,.25)}' +
    'iframe{display:none}svg{max-width:28px;max-height:28px}' +
    ':is(main,article,[role=main]){border:6px ridge ' + T.link + ';padding:10px;background:rgba(0,0,0,.26);margin:12px 0}' +
    '.wbf-top,.wbf-foot{text-align:center}' +
    '.wbf-marquee{border:3px ridge ' + T.link + ';background:#000;padding:4px 0;margin:0 0 8px}.wbf-marquee span{color:#ff0;font-weight:bold}' +
    '.wbf-uc{font-weight:bold;color:#f00;text-shadow:1px 1px 0 #000;margin:6px 0}' +
    '.wbf-side{border:4px ridge ' + T.link + ';background:rgba(0,0,0,.35);padding:6px;text-align:center;font-size:14px}' +
    '.wbf-side ul{list-style:none;padding:0;margin:6px 0;text-align:left}.wbf-side li{margin:4px 0}.wbf-side li::before{content:"\\2605 ";color:#ff0}' +
    '.wbf-side h6{font-size:14px;margin:2px 0;text-decoration:underline}' +
    '.wbf-btn88{display:inline-block;width:88px;height:31px;text-align:center;font:bold 10px/27px Arial,sans-serif;border:2px outset #ddd;margin:3px;color:#fff;vertical-align:middle}' +
    '.wbf-ring{background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:wbfRainbow 2s linear infinite;font-weight:bold}' +
    '.wbf-gb{border:4px ridge ' + T.link + ';background:rgba(0,0,0,.35);padding:8px;margin:16px auto;max-width:520px;text-align:left;font-size:14px}' +
    '.wbf-gb-title{text-align:center;font-weight:bold;font-size:18px;text-decoration:underline}.wbf-gb-row{margin:4px 0;border-bottom:1px dashed ' + T.link + '}' +
    '.wbf-gb-note{font-size:11px;opacity:.8;text-align:center}.wbf-gb-form{margin:8px 0 4px;text-align:center}';
}
function geoBuild(T) {
  T.top.innerHTML = '<div class="wbf-marquee"><span>~*~ Welcome to my homepage!!! ~*~ Thanks for visiting ~*~ Please sign my guestbook ~*~ This page is best viewed in Netscape Navigator 4.0 at 800x600 ~*~</span></div>';
  var uc = el('div', 'wbf-uc');
  uc.appendChild(sprite(64, 26, 2, ART.barrier, 'Under construction'));
  uc.appendChild(el('span', 'wbf-blink', ' UNDER CONSTRUCTION '));
  uc.appendChild(sprite(64, 26, 2, ART.barrier, 'Under construction'));
  T.top.appendChild(uc);
  T.top.appendChild(sprite(260, 18, 3, ART.fire, 'Flames'));
  var nav = navList('', 12);
  if (nav) {
    T.side.appendChild(sprite(30, 30, 2, ART.globe, 'Spinning globe'));
    T.side.appendChild(el('h6', '', 'My Links'));
    T.side.appendChild(nav);
    T.side.appendChild(sprite(34, 34, 2, ART.burst, 'New!'));
    var mail = el('div', '');
    mail.appendChild(sprite(20, 20, 2, ART.at, 'E-mail'));
    mail.appendChild(el('div', '', '<a href="mailto:webmaster@geocities.com">E-mail me!</a>'));
    T.side.appendChild(mail);
  }
  var f = T.foot;
  f.appendChild(sprite(260, 18, 3, ART.fire, 'Flames'));
  f.appendChild(el('p', '', 'You are visitor number'));
  f.appendChild(counter('display:inline-block;background:#000;color:#0f0;font:bold 18px \'Courier New\',monospace;padding:2px 5px;border:1px inset #888;margin:1px'));
  f.appendChild(guestbook({ title: 'Sign my Guestbook!', seeds: [{ n: 'xX_sk8r_Xx', m: 'kewl page!! check out mine 2' }, { n: 'Webmistress Luna', m: 'Love the background. Added you to my links ~*~' }] }));
  function badge(label, bg) { return '<span class="wbf-btn88" style="background:' + bg + '">' + label + '</span>'; }
  f.appendChild(el('p', '', badge('Netscape Now!', '#003399') + badge('IE 4.0', '#1166cc') + badge('Made on a Mac', '#666') + badge('Valid HTML 3.2', '#009933') + badge('Webring', '#990066') + badge('Y2K Ready', '#cc6600')));
  f.appendChild(el('p', '', '<span class="wbf-ring">[ &lt;&lt; Prev ]  [ Random ]  [ Next &gt;&gt; ]</span><br><small>This site is a proud member of the <b>Cool Pages Webring</b></small>'));
  f.appendChild(el('p', '', '<small>&copy; 1999 &mdash; Last updated ' + dateIn(1999) + '</small>'));
}
function geoSplash() {
  var T = this;
  var s = splashScreen('background:' + T.bg + ' ' + T.tile + ';color:' + T.fg + ';font-family:"Comic Sans MS","Chalkboard SE",cursive',
    '<div style="font-size:15px;margin-bottom:6px">~*~ ' + esc(T.name) + ' ~*~</div>' +
    '<div style="font-size:42px;font-weight:bold;margin:8px;background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:wbfRainbow 2s linear infinite">WELCOME!!!</div>' +
    '<div style="margin:10px 0" class="wbf-blink">&#9888; This page is best viewed at 800x600 &#9888;</div>' +
    '<a href="#" class="wbf-enter" style="font-size:26px;color:' + T.link + ';text-decoration:underline">[ CLICK HERE TO ENTER ]</a>' +
    '<div style="margin-top:18px;font-size:13px"><label><input type="checkbox" class="wbf-music"' + (O.music !== false ? ' checked' : '') + '> turn on the MIDI music</label></div>');
  s.querySelector('.wbf-enter').addEventListener('click', function (e) {
    e.preventDefault();
    if (s.querySelector('.wbf-music').checked) { playMusic('homepage'); if (bar) bar.update(); }
    s.remove();
  });
}
era({
  id: 'geocities', year: 1999, label: '1999', name: 'Personal home pages', tune: 'homepage', navhide: true, noembed: true, side: 150, dither: 'websafe', dialup: true, sparkles: true,
  title: function (t) { return '~*~ ' + t + ' ~*~ (Under Construction)'; },
  css: geoCss, build: geoBuild, splash: geoSplash,
  styles: GEO
});

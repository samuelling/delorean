// ---- Eras, part 1: before the browser wars ended ---------------------------------------------------
var NOWD = new Date();
var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dateIn(year) { return DAYS[NOWD.getDay()] + ', ' + MONTHS[NOWD.getMonth()] + ' ' + NOWD.getDate() + ', ' + year; }
function splashScreen(cssText, html) {
  var s = el('div', 'wbf-keep wbf-splash', html);
  s.style.cssText = cssText;
  doc.body.appendChild(s);
  return s;
}

// 1985: you are not on the web. You dialed a phone number and a stranger's computer answered.
era({
  id: 'bbs', noembed: true, headhide: true, year: 1985, label: '1985', name: 'Dial-up BBS', tune: null, navhide: true, dither: 'ansi',
  title: function (t) { return PAGE.site + ' BBS \u00b7 Node 1'; },
  css: function () {
    return 'html,body{background:#000;color:#aaa}' +
      'body{font-family:"Perfect DOS VGA 437","IBM Plex Mono","Cascadia Mono",Menlo,Consolas,"Courier New",monospace;font-size:min(16px,1.95vw);line-height:1.25;max-width:82ch;padding:1ch 1ch 9ch;margin:0 auto}' +
      'h1,h2,h3,h4,h5,h6{font-size:inherit;color:#ff5;text-transform:uppercase;margin:1.25em 0 0;font-weight:normal}' +
      'h1::before,h2::before{content:"\\2550\\2550\\2561 ";color:#55f}h1::after,h2::after{content:" \\255E\\2550\\2550";color:#55f}' +
      'h3::before,h4::before{content:"\\2500\\2500 ";color:#55f}' +
      'p,blockquote,figure{margin:1.25em 0}' +
      'a:link,a:visited,a:link *,a:visited *{color:#5ff;text-decoration:none}a:hover,a:hover *,a:focus{background:#5ff;color:#000}' +
      'b,strong,th{color:#fff;font-weight:normal}i,em{font-style:normal;color:#5f5}' +
      'img:not([data-wbf-pic]),svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
      'img[data-wbf-pic]{max-width:min(100%,40ch);border:1px solid #555;margin:1.25em 0;padding:0}' +
      'hr{border:0;border-top:1px dashed #555;height:0;margin:1.25em 0;background:none}' +
      'ul,ol{list-style:none;padding-left:2ch}li::before{content:"\\25BA ";color:#5f5}' +
      'button,input,select,textarea{background:#000;color:#5f5;border:1px solid #5f5;font-family:inherit;font-size:inherit;padding:0 1ch}' +
      'table{border:1px solid #555}td,th{border:1px dotted #333}' +
      'pre,code,kbd{color:#5f5;background:#000;font-family:inherit}blockquote{border-left:2px solid #555;padding-left:2ch;margin-left:0}' +
      '.wbf-ansi{white-space:pre;line-height:1.15;overflow:hidden;color:#55f;margin:0}.wbf-ansi b{color:#fff}.wbf-ansi i{color:#ff5}.wbf-ansi u{color:#5f5;text-decoration:none}' +
      '.wbf-menu{columns:2;column-gap:4ch;margin:1.25em 0;padding:0;list-style:none}.wbf-menu li{margin:0;break-inside:avoid}.wbf-menu li::before{content:none}' +
      '.wbf-menu kbd{color:#ff5}' +
      '.wbf-cursor{background:#aaa;color:#000;animation:wbfCursor 1s steps(1) infinite}' +
      '.wbf-foot{margin-top:2.5em;color:#aaa}.wbf-dim{color:#555}';
  },
  build: function (T) {
    var W = 76, name = PAGE.site.toUpperCase().slice(0, 40);
    function row(a, b) { var gap = W - a.length - b.length; return '\u2551 ' + a + new Array(Math.max(1, gap + 1)).join(' ') + b + ' \u2551'; }
    var line = new Array(W + 3).join('\u2550');
    var title = '  ' + name + ' BBS', when = dateIn(1985) + '  ';
    var head = el('pre', 'wbf-ansi');
    head.innerHTML = '\u2554' + line + '\u2557\n' + row('', '') + '\n' +
      esc(row(title, 'Node 1 of 1  ')).replace(esc(title), '<b>' + esc(title) + '</b>') + '\n' +
      esc(row('  2400 baud \u00b7 8-N-1 \u00b7 ANSI \u00b7 SysOp: webmaster', when)).replace(esc(when), '<i>' + esc(when) + '</i>') + '\n' +
      row('', '') + '\n\u255A' + line + '\u255D';
    T.top.appendChild(head);
    var info = el('div', '');
    withVisits(function (v) { info.innerHTML = 'You are caller <b style="color:#fff">#' + v + '</b>. Time left today: <b style="color:#fff">42 min</b>. <span class="wbf-dim">' + PAGE.words + ' words waiting.</span>'; });
    T.top.appendChild(info);
    if (PAGE.nav.length) {
      var menu = el('ul', 'wbf-menu');
      PAGE.nav.slice(0, 16).forEach(function (n, i) {
        var li = el('li'), a = el('a');
        a.href = n.h; a.textContent = n.t;
        li.innerHTML = '<kbd>[' + String.fromCharCode(65 + i) + ']</kbd> ';
        li.appendChild(a); menu.appendChild(li);
      });
      var t = el('div', '', '\u2500\u2500\u2500 <span style="color:#ff5">MAIN MENU</span> \u2500\u2500\u2500');
      T.top.appendChild(t); T.top.appendChild(menu);
    }
    T.top.appendChild(el('div', '', 'Command (?=help): <span class="wbf-cursor">&nbsp;</span>'));
    T.top.appendChild(el('div', 'wbf-dim', new Array(W + 5).join('\u2500')));
    T.foot.appendChild(el('div', 'wbf-dim', new Array(W + 5).join('\u2500')));
    T.foot.appendChild(el('div', '', '<span style="color:#ff5">[N]</span>ext message  <span style="color:#ff5">[R]</span>eply  <span style="color:#ff5">[P]</span>age SysOp  <span style="color:#ff5">[G]</span>oodbye'));
    var lights = el('div', '');
    lights.appendChild(sprite(46, 7, 3, ART.modem, 'Modem lights'));
    lights.appendChild(doc.createTextNode('  HS AA CD OH RD SD'));
    T.foot.appendChild(lights);
    T.foot.appendChild(el('div', 'wbf-dim', 'Thank you for calling. Please hang up so others can connect.'));
  },
  splash: function () {
    var s = splashScreen('background:#000;color:#aaa;font:16px/1.4 Menlo,Consolas,"Courier New",monospace;align-items:flex-start;justify-content:flex-start;text-align:left;cursor:pointer',
      '<pre style="margin:0;font:inherit;color:#aaa;white-space:pre-wrap" class="wbf-log">ATZ\nOK\n</pre><div><span style="color:#ff5">[ CLICK TO DIAL ' + esc(PAGE.site.toUpperCase()) + ' BBS ]</span> <span class="wbf-cursor">&nbsp;</span></div>' +
      '<label style="margin-top:14px;font-size:13px;color:#777"><input type="checkbox" class="wbf-snd"' + (O.music !== false ? ' checked' : '') + '> modem speaker on</label>');
    var log = s.querySelector('.wbf-log'), dialed = false;
    s.querySelector('label').addEventListener('click', function (e) { e.stopPropagation(); });
    s.addEventListener('click', function () {
      if (dialed) { s.remove(); return; }
      dialed = true;
      s.lastChild.previousSibling.style.display = 'none';
      var sound = s.querySelector('.wbf-snd').checked ? playModem() : 0;
      var steps = [[0, 'ATDT 555-0199\n'], [900, 'RINGING\n'], [sound ? 2600 : 1500, 'CARRIER 2400\n'], [sound ? 4600 : 2100, 'CONNECT 2400/ARQ\n\n'], [sound ? 5200 : 2600, 'Welcome to ' + PAGE.site + ' BBS\n']];
      steps.forEach(function (st) { setTimeout(function () { log.textContent += st[1]; }, st[0]); });
      setTimeout(function () { if (s.parentNode) s.remove(); }, (sound ? 5200 : 2600) + 900);
    });
  }
});

// 1993: the web is a few thousand pages of grey with blue links, written by physicists.
era({
  id: 'mosaic', noembed: true, headhide: true, year: 1993, label: '1993', name: 'The first web pages', tune: null, navhide: true, dither: 'websafe', dialup: true,
  title: function (t) { return PAGE.site + ' Home Page'; },
  css: function () {
    return 'html,body{background:#c0c0c0;color:#000}' +
      'body{font-family:"Times New Roman",Times,serif;font-size:16px;line-height:1.2;max-width:none;padding:8px;margin:0}' +
      'h1{font-size:32px}h2{font-size:24px}h3{font-size:19px}h4,h5,h6{font-size:16px}' +
      'a:link,a:link *{color:#0000ee;text-decoration:underline}a:visited,a:visited *{color:#551a8b;text-decoration:underline}a:active,a:active *{color:#ff0000}' +
      'a img,a img[data-wbf-pic]{border:2px solid #0000ee}' +
      'img[data-wbf-pic]{display:inline;margin:4px 8px 4px 0;max-width:min(100%,320px)}' +
      'table,thead,tbody,tr,td,th{display:block;border:0;padding:0}' +                     // tables arrive in 1995
      'hr{border:0;height:2px;border-top:1px solid #808080;border-bottom:1px solid #fff;margin:10px 0;background:none}' +
      'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:2px outset #fff;padding:1px 8px;font-family:inherit}' +
      'input,textarea,select{background:#fff;color:#000;border:2px inset #808080;font-family:"Courier New",monospace}' +
      'pre,code,tt{font-family:"Courier New",Courier,monospace;font-size:13px}' +
      'blockquote{margin:16px 40px}iframe,video{display:none}svg{max-width:32px;max-height:32px}' +
      'address{font-style:italic}';
  },
  build: function (T) {
    T.top.innerHTML = '<h1>' + esc(PAGE.site) + '</h1><p>Welcome to the <b>' + esc(PAGE.host) + '</b> World-Wide Web server. ' +
      'This is an experimental service. Comments are welcome.</p>';
    var nav = navList('', 14);
    if (nav) { T.top.appendChild(el('h2', '', 'Available information')); T.top.appendChild(nav); }
    T.top.appendChild(el('hr'));
    T.foot.innerHTML = '<hr><address>webmaster@' + esc(PAGE.host) + '<br>Last modified: ' + dateIn(1993) + '</address>' +
      '<p><i>This document is best viewed with NCSA Mosaic. Inline images may take several minutes over a modem link.</i></p>';
  }
});

// 1996: companies arrive. Pages are narrow, built from tables, and half of each one is a picture.
era({
  id: 'netscape', noembed: true, headhide: true, year: 1996, label: '1996', name: 'Early commercial web', tune: 'midnight', navhide: true, side: 124, dither: 'websafe', dialup: true,
  title: function (t) { return PAGE.site + ' on the Web'; },
  css: function () {
    return 'html{background:#fff}body{background:#fff;color:#000;font-family:"Times New Roman",Times,serif;font-size:15px;line-height:1.25;max-width:612px;padding:8px 6px 40px;margin:0}' +
      'h1{font-size:26px}h2{font-size:20px}h3{font-size:16px}h4,h5,h6{font-size:15px}' +
      'h1,h2,h3{font-family:"Times New Roman",Times,serif}' +
      'a:link,a:link *{color:#000066;text-decoration:underline}a:visited,a:visited *{color:#663366;text-decoration:underline}a:active,a:active *{color:#cc0000}' +
      'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,260px);margin:6px auto}' +
      'table{border:2px outset #999}td,th{border:1px inset #999}' +
      'hr{border:0;height:2px;border-top:1px solid #666;border-bottom:1px solid #ddd;margin:10px 0;background:none}' +
      'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:2px outset #eee;padding:1px 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px}' +
      'input,textarea,select{background:#fff;color:#000;border:2px inset #999;font-family:"Courier New",monospace;font-size:12px}' +
      'pre,code,tt{font-family:"Courier New",Courier,monospace;font-size:12px}iframe,video{display:none}svg{max-width:24px;max-height:24px}' +
      '.wbf-mast{border-bottom:3px double #000;padding:4px 0 6px;margin:0 0 4px}' +
      '.wbf-mast b{font:bold 30px/1.1 "Times New Roman",Times,serif}.wbf-mast em{font:italic 13px "Times New Roman",serif;letter-spacing:3px;display:block}' +
      '.wbf-date{font:11px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:1px}' +
      '.wbf-welcome{font-size:13px;margin:6px 0}' +
      '.wbf-ruler{font:9px Arial,Helvetica,sans-serif;letter-spacing:7.6px;white-space:nowrap;overflow:hidden;border-bottom:1px solid #000;margin:8px 0;color:#333}' +
      '.wbf-side h6{font:bold 10px Arial,Helvetica,sans-serif;color:#cc0000;letter-spacing:1px;margin:8px 0 2px;text-transform:uppercase}' +
      '.wbf-side ul{list-style:none;margin:0;padding:0}.wbf-side li{margin:0 0 1px}' +
      '.wbf-side li a:link,.wbf-side li a:visited{display:block;background:#000066;color:#fff;font:bold 10px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:.5px;padding:3px 4px;text-decoration:none}' +
      '.wbf-side li:nth-child(n+7) a:link,.wbf-side li:nth-child(n+7) a:visited{background:#ffcc33;color:#000}' +
      '.wbf-side li a:hover{background:#cc0000;color:#fff}' +
      '.wbf-foot{font:11px Arial,Helvetica,sans-serif;margin-top:24px;border-top:1px solid #000;padding-top:8px;text-align:center}' +
      '.wbf-nn{display:inline-block;border:2px outset #ccc;background:#003366;color:#fff;font:bold 10px Arial,sans-serif;padding:4px 8px;margin:6px}';
  },
  build: function (T) {
    T.top.innerHTML = '<div class="wbf-welcome">Welcome! <b>First-time</b> visitors can <u>take a quick tour</u> of the site. A <u>text-only version</u> is available for slower connections.</div>' +
      '<div class="wbf-mast"><b>' + esc(PAGE.site) + '</b><em>ON THE WEB</em></div><div class="wbf-date">' + dateIn(1996) + '</div>' +
      '<div class="wbf-ruler">PLEASE WIDEN YOUR WINDOW TO THE WIDTH OF THIS LINE</div>';
    var nav = navList('', 14);
    if (nav) { T.side.appendChild(el('h6', '', 'Sections')); T.side.appendChild(nav); }
    var f = T.foot;
    f.appendChild(sprite(22, 16, 2, ART.mail, 'Mail'));
    f.appendChild(el('span', '', ' <a href="mailto:webmaster@' + esc(PAGE.host) + '">E-mail the Webmaster</a><br>'));
    f.appendChild(el('span', '', 'You are visitor '));
    f.appendChild(counter('display:inline-block;background:#000;color:#fff;font:bold 13px \'Courier New\',monospace;padding:1px 3px;border-right:1px solid #666'));
    f.appendChild(el('div', '', '<span class="wbf-nn">Netscape Now! 3.0</span><br>Best viewed at 640\u00d7480 in 256 colors. Copyright 1996 ' + esc(PAGE.site) + '.'));
  }
});

// 1999: everyone gets a home page, a visitor counter and a MIDI file.
var GEO = [
  { name: 'Deep Space', bg: '#000022', fg: '#ffff00', link: '#00ffff', vlink: '#ff66ff', alink: '#ff0000',
    tile: tiled('<rect width="64" height="64" fill="#000022"/><circle cx="8" cy="10" r="1.5" fill="#fff"/><circle cx="40" cy="30" r="1" fill="#9cf"/><circle cx="55" cy="6" r="1.2" fill="#fff"/><circle cx="22" cy="50" r="1.4" fill="#ff9"/><circle cx="58" cy="52" r="1" fill="#fff"/>', 64) },
  { name: 'Parchment', bg: '#f4e4b0', fg: '#330000', link: '#0000ee', vlink: '#551a8b', alink: '#ff0000',
    tile: tiled('<rect width="40" height="40" fill="#f4e4b0"/><rect width="40" height="40" fill="none" stroke="#e6d08a" stroke-width="2"/><circle cx="12" cy="14" r="6" fill="#ecd998" opacity=".5"/><circle cx="30" cy="28" r="8" fill="#e9d38c" opacity=".4"/>', 40) },
  { name: 'Hot Pink Argyle', bg: '#ff00aa', fg: '#ffffff', link: '#ffff00', vlink: '#00ff99', alink: '#00ffff',
    tile: tiled('<rect width="48" height="48" fill="#ff00aa"/><path d="M24 0 L48 24 L24 48 L0 24Z" fill="#aa0077"/><path d="M24 12 L36 24 L24 36 L12 24Z" fill="#ff66cc"/>', 48) },
  { name: 'Matrix Green', bg: '#001a00', fg: '#33ff33', link: '#ffffff', vlink: '#99ff99', alink: '#ffff00',
    tile: tiled('<rect width="32" height="32" fill="#001a00"/><path d="M0 0H32M0 0V32" stroke="#003300" stroke-width="1"/><rect x="14" y="14" width="3" height="3" fill="#00aa00"/>', 32) },
  { name: 'Sky and Clouds', bg: '#66ccff', fg: '#000066', link: '#cc0000', vlink: '#660066', alink: '#ff6600',
    tile: tiled('<rect width="96" height="96" fill="#66ccff"/><ellipse cx="30" cy="30" rx="22" ry="9" fill="#fff" opacity=".9"/><ellipse cx="44" cy="25" rx="14" ry="8" fill="#fff" opacity=".9"/><ellipse cx="72" cy="74" rx="18" ry="7" fill="#fff" opacity=".8"/>', 96) },
  { name: 'Disco Checker', bg: '#220044', fg: '#ffffff', link: '#ffcc00', vlink: '#ff66ff', alink: '#33ff33',
    tile: tiled('<rect width="40" height="40" fill="#220044"/><rect width="20" height="20" fill="#5500aa"/><rect x="20" y="20" width="20" height="20" fill="#5500aa"/>', 40) }
];
var geoTheme = null;
era({
  id: 'geocities', noembed: true, year: 1999, label: '1999', name: 'GeoCities home page', tune: 'homepage', navhide: true, side: 150, dither: 'websafe', dialup: true, sparkles: true,
  title: function (t) { return '~*~ ' + t + ' ~*~ (Under Construction)'; },
  theme: function () {
    if (!geoTheme) { GEO.forEach(function (g) { if (g.name === O.theme) geoTheme = g; }); if (!geoTheme) geoTheme = pick(GEO); }
    return geoTheme;
  },
  css: function (T) {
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
      '.wbf-btn88{display:inline-block;width:88px;height:31px;line-height:27px;text-align:center;font:bold 10px/27px Arial,sans-serif;border:2px outset #ddd;margin:3px;color:#fff;vertical-align:middle}' +
      '.wbf-ring{background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:wbfRainbow 2s linear infinite;font-weight:bold}' +
      '.wbf-gb{border:4px ridge ' + T.link + ';background:rgba(0,0,0,.35);padding:8px;margin:16px auto;max-width:520px;text-align:left;font-size:14px}' +
      '.wbf-gb-title{text-align:center;font-weight:bold;font-size:18px;text-decoration:underline}.wbf-gb-row{margin:4px 0;border-bottom:1px dashed ' + T.link + '}' +
      '.wbf-gb-note{font-size:11px;opacity:.8;text-align:center}.wbf-gb-form{margin:8px 0 4px;text-align:center}';
  },
  build: function (T) {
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
  },
  splash: function (T) {
    var s = splashScreen('background:' + T.bg + ' ' + T.tile + ';color:' + T.fg + ';font-family:"Comic Sans MS","Chalkboard SE",cursive',
      '<div style="font-size:15px;margin-bottom:6px">~*~ theme: ' + esc(T.name) + ' ~*~</div>' +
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
});

// 2002: the portal. Three columns, eleven-pixel type, and a banner ad that wants a word with you.
era({
  id: 'portal', noembed: true, headhide: true, year: 2002, label: '2002', name: 'Dot-com portal', tune: 'midnight', navhide: true, side: 150, dialup: true,
  title: function (t) { return PAGE.site + ' - Home'; },
  css: function () {
    return 'html{background:#fff}body{background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;max-width:770px;padding:6px 6px 40px}' +
      'h1,h2,h3{font-family:"Times New Roman",Times,serif;color:#000066}h1{font-size:22px}h2{font-size:17px}h3{font-size:15px}h4,h5,h6{font-size:12px;color:#cc0000;text-transform:uppercase}' +
      'h1 a:link,h2 a:link,h3 a:link{text-decoration:underline}' +
      'p{font-family:"Times New Roman",Times,serif;font-size:14px}' +
      'a:link,a:link *{color:#000066;text-decoration:underline}a:visited,a:visited *{color:#666699}a:hover,a:hover *{color:#cc0000}' +
      'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,220px);float:right;margin:2px 0 6px 10px}' +
      'ul{padding-left:1.3em}li{font-size:11px}' +
      'table{border:1px solid #999;border-spacing:0}td,th{border:1px solid #ccc;font-size:11px}th{background:#ccc}' +
      'hr{border:0;border-top:1px solid #999;height:0;margin:8px 0;background:none;clear:both}' +
      'button,input[type=submit],input[type=button]{background:#ddd;color:#000;border:2px outset #eee;padding:0 6px;font:11px Arial,sans-serif}' +
      'input,textarea,select{background:#fff;color:#000;border:1px solid #666;font:11px Arial,sans-serif;padding:1px}' +
      'iframe{display:none}svg{max-width:20px;max-height:20px}:is(article,section){clear:both}' +
      '.wbf-ad{text-align:center;margin:0 0 6px}.wbf-ad small{display:block;font-size:9px;color:#666}' +
      '.wbf-brand{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid #000;padding:2px 0 4px}' +
      '.wbf-brand b{font:bold 28px "Times New Roman",Times,serif}.wbf-brand span{font-size:10px}' +
      '.wbf-tabs{background:#000066;padding:3px 4px 0;margin:0;font-size:11px;line-height:1.9;display:block}' +
      '.wbf-tabs a:link,.wbf-tabs a:visited{background:#99aacc;color:#000;font-weight:bold;text-decoration:none;padding:3px 7px;margin-right:2px;white-space:nowrap}' +
      '.wbf-tabs a:first-child{background:#fff}' +
      '.wbf-sub{background:#ccd6e6;font-size:10px;padding:3px 6px;margin:0 0 8px;display:flex;justify-content:space-between}' +
      '.wbf-mod{border:1px solid #666;margin:0 0 8px;background:#fff}.wbf-mod h6{background:#666;color:#fff;font:bold 10px Arial,sans-serif;letter-spacing:1px;padding:2px 4px;margin:0;text-transform:uppercase}' +
      '.wbf-mod ul{list-style:none;margin:0;padding:3px 4px}.wbf-mod li{margin:1px 0;font-size:11px}.wbf-mod div{padding:4px;font-size:11px}' +
      '.wbf-pollbar{display:block;height:8px;background:#000066;margin:1px 0 4px}' +
      '.wbf-foot{clear:both;border-top:1px solid #000;margin-top:20px;padding-top:6px;font-size:10px;text-align:center;color:#333}';
  },
  build: function (T) {
    var ad = el('div', 'wbf-ad');
    ad.appendChild(sprite(234, 30, 2, ART.banner, 'Banner advertisement'));
    ad.appendChild(el('small', '', 'ADVERTISEMENT'));
    T.top.appendChild(ad);
    T.top.appendChild(el('div', 'wbf-brand', '<b>' + esc(PAGE.site) + '</b><span>UPDATED ' + dateIn(2002).toUpperCase() + ' &nbsp;|&nbsp; <u>Personalize Your Weather</u></span>'));
    var tabs = navList('wbf-tabs', 7, 'div');
    if (tabs) { var home = el('a'); home.href = w.location.origin + '/'; home.textContent = 'Home'; tabs.insertBefore(doc.createTextNode(' '), tabs.firstChild); tabs.insertBefore(home, tabs.firstChild); T.top.appendChild(tabs); }
    T.top.appendChild(el('div', 'wbf-sub', '<span><u>Make this your home page</u> | <u>Free E-mail</u> | <u>Site Map</u> | <u>Help</u></span><span>Welcome, Guest [<u>Sign In</u>]</span>'));

    var nav = navList('', 14);
    if (nav) { var m = el('div', 'wbf-mod', '<h6>Sections</h6>'); m.appendChild(nav); T.side.appendChild(m); }
    var s = el('div', 'wbf-mod', '<h6>Search</h6><div><form class="wbf-find"><input type="text" size="12" aria-label="Find on this page"> <input type="submit" value="Go"></form></div>');
    s.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var q = s.querySelector('input').value; if (q && w.find) w.find(q); });
    ['keydown', 'keyup', 'keypress'].forEach(function (t) { s.addEventListener(t, function (e) { e.stopPropagation(); }); });
    T.side.appendChild(s);
    var poll = el('div', 'wbf-mod', '<h6>Today\u2019s Poll</h6><div>Is the Internet a fad?<br><label><input type="radio" name="wbfpoll"> Yes</label><br><label><input type="radio" name="wbfpoll"> No</label><br><button type="button">Vote</button></div>');
    poll.querySelector('button').addEventListener('click', function () {
      poll.lastChild.innerHTML = 'Is the Internet a fad?<br>Yes 38%<span class="wbf-pollbar" style="width:38%"></span>No 62%<span class="wbf-pollbar" style="width:62%"></span><small>Not a scientific poll.</small>';
    });
    T.side.appendChild(poll);
    var v = el('div', 'wbf-mod', '<h6>Visitors</h6>'), vd = el('div', '');
    vd.appendChild(counter('font:bold 12px \'Courier New\',monospace', 7)); v.appendChild(vd); T.side.appendChild(v);

    T.foot.innerHTML = '<u>About Us</u> | <u>Advertise</u> | <u>Privacy Policy</u> | <u>Terms of Service</u> | <u>Jobs</u><br>' +
      'Copyright &copy; 2002 ' + esc(PAGE.site) + '. All rights reserved. Optimized for Internet Explorer 6 at 800&times;600.';
  }
});

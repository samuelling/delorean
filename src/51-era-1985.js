// ---- 1985: you are not on the web. You dialed a phone number and somebody's computer answered. -----
// Four things a screen full of text could be that year.

function termCss(c) {
  return 'html,body{background:' + c.bg + ';color:' + c.fg + '}' +
    'body{font-family:"Perfect DOS VGA 437","IBM Plex Mono","Cascadia Mono",Menlo,Consolas,"Courier New",monospace;font-size:min(16px,1.95vw);line-height:1.25;max-width:82ch;padding:1ch 1ch 9ch;margin:0 auto}' +
    'h1,h2,h3,h4,h5,h6{font-size:inherit;color:' + c.head + ';text-transform:uppercase;margin:1.25em 0 0;font-weight:normal}' +
    'p,blockquote,figure{margin:1.25em 0}' +
    'a:link,a:visited,a:link *,a:visited *{color:' + c.link + ';text-decoration:none}a:hover,a:hover *,a:focus{background:' + c.link + ';color:' + c.bg + '}' +
    'b,strong,th{color:' + c.bold + ';font-weight:normal}i,em{font-style:normal;color:' + c.em + '}' +
    'img:not([data-wbf-pic]),svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
    'img[data-wbf-pic]{max-width:min(100%,40ch);border:1px solid ' + c.dim + ';margin:1.25em 0;padding:0}' +
    'hr{border:0;border-top:1px dashed ' + c.dim + ';height:0;margin:1.25em 0;background:none}' +
    'ul,ol{list-style:none;padding-left:2ch}li::before{content:"\\25BA ";color:' + c.em + '}' +
    'button,input,select,textarea{background:' + c.bg + ';color:' + c.em + ';border:1px solid ' + c.em + ';font-family:inherit;font-size:inherit;padding:0 1ch}' +
    'table{border:1px solid ' + c.dim + '}td,th{border:1px dotted ' + c.dim + '}' +
    'pre,code,kbd{color:' + c.em + ';background:' + c.bg + ';font-family:inherit}blockquote{border-left:2px solid ' + c.dim + ';padding-left:2ch;margin-left:0}' +
    '.wbf-ansi{white-space:pre;line-height:1.15;overflow:hidden;color:' + c.box + ';margin:0}.wbf-ansi b{color:' + c.bold + '}.wbf-ansi i{color:' + c.head + '}' +
    '.wbf-menu{columns:2;column-gap:4ch;margin:1.25em 0;padding:0;list-style:none}.wbf-menu li{margin:0;break-inside:avoid}.wbf-menu li::before{content:none}.wbf-menu kbd{color:' + c.head + '}' +
    '.wbf-cursor{background:' + c.fg + ';color:' + c.bg + ';animation:wbfCursor 1s steps(1) infinite}' +
    '.wbf-foot{margin-top:2.5em;color:' + c.fg + '}.wbf-dim{color:' + c.dim + '}.wbf-hi{color:' + c.head + '}.wbf-b{color:' + c.bold + '}';
}
function termMenu(box, labelOf) {
  if (!PAGE.nav.length) return;
  var menu = el('ul', 'wbf-menu');
  PAGE.nav.slice(0, 16).forEach(function (n, i) {
    var li = el('li'), a = el('a');
    a.href = n.h; a.textContent = n.t;
    li.innerHTML = '<kbd>' + labelOf(i) + '</kbd> ';
    li.appendChild(a); menu.appendChild(li);
  });
  box.appendChild(menu);
}
function modemSplash(dialLabel, connectLine) {
  var s = splashScreen('background:#000;color:#aaa;font:16px/1.4 Menlo,Consolas,"Courier New",monospace;align-items:flex-start;justify-content:flex-start;text-align:left;cursor:pointer',
    '<pre style="margin:0;font:inherit;color:#aaa;white-space:pre-wrap" class="wbf-log">ATZ\nOK\n</pre><div class="wbf-go"><span style="color:#ff5">[ CLICK TO DIAL ' + esc(dialLabel) + ' ]</span> <span class="wbf-cursor" style="background:#aaa">&nbsp;</span></div>' +
    '<label style="margin-top:14px;font-size:13px;color:#777"><input type="checkbox" class="wbf-snd"' + (O.music !== false ? ' checked' : '') + '> modem speaker on</label>');
  var log = s.querySelector('.wbf-log'), dialed = false;
  s.querySelector('label').addEventListener('click', function (e) { e.stopPropagation(); });
  s.addEventListener('click', function () {
    if (dialed) { s.remove(); return; }
    dialed = true;
    s.querySelector('.wbf-go').style.display = 'none';
    var sound = s.querySelector('.wbf-snd').checked ? playModem() : 0;
    [[0, 'ATDT 555-0199\n'], [900, 'RINGING\n'], [sound ? 2600 : 1500, 'CARRIER 2400\n'], [sound ? 4600 : 2100, 'CONNECT 2400/ARQ\n\n'], [sound ? 5200 : 2600, connectLine + '\n']]
      .forEach(function (st) { setTimeout(function () { log.textContent += st[1]; }, st[0]); });
    setTimeout(function () { if (s.parentNode) s.remove(); }, (sound ? 5200 : 2600) + 900);
  });
}
function modemLights(box) {
  var lights = el('div', '');
  lights.appendChild(sprite(46, 7, 3, ART.modem, 'Modem lights'));
  lights.appendChild(doc.createTextNode('  HS AA CD OH RD SD'));
  box.appendChild(lights);
}

era({
  id: 'bbs', year: 1985, label: '1985', name: 'Before the web', tune: null, navhide: true, headhide: true, noembed: true,
  styles: [
    // A hobbyist's bulletin board: sixteen colours and a lot of box-drawing characters.
    { id: 'ansi', name: 'ANSI bulletin board', fits: ['social', 'personal', 'media', 'general'], dither: 'ansi',
      title: function () { return PAGE.site + ' BBS \u00b7 Node 1'; },
      css: function () {
        return termCss({ bg: '#000', fg: '#aaa', head: '#ff5', link: '#5ff', bold: '#fff', em: '#5f5', dim: '#555', box: '#55f' }) +
          'h1::before,h2::before{content:"\\2550\\2550\\2561 ";color:#55f}h1::after,h2::after{content:" \\255E\\2550\\2550";color:#55f}h3::before,h4::before{content:"\\2500\\2500 ";color:#55f}';
      },
      build: function (T) {
        var W = 76, name = PAGE.site.toUpperCase().slice(0, 40);
        function row(a, b) { var gap = W - a.length - b.length; return '\u2551 ' + a + rule(Math.max(0, gap), ' ') + b + ' \u2551'; }
        var line = rule(W + 2, '\u2550');
        var title = '  ' + name + ' BBS', when = dateIn(1985) + '  ';
        var head = el('pre', 'wbf-ansi');
        head.innerHTML = '\u2554' + line + '\u2557\n' + row('', '') + '\n' +
          esc(row(title, 'Node 1 of 1  ')).replace(esc(title), '<b>' + esc(title) + '</b>') + '\n' +
          esc(row('  2400 baud \u00b7 8-N-1 \u00b7 ANSI \u00b7 SysOp: webmaster', when)).replace(esc(when), '<i>' + esc(when) + '</i>') + '\n' +
          row('', '') + '\n\u255A' + line + '\u255D';
        T.top.appendChild(head);
        var info = el('div', '');
        withVisits(function (v) { info.innerHTML = 'You are caller <span class="wbf-b">#' + v + '</span>. Time left today: <span class="wbf-b">42 min</span>. <span class="wbf-dim">' + PAGE.words + ' words waiting.</span>'; });
        T.top.appendChild(info);
        if (PAGE.nav.length) T.top.appendChild(el('div', '', '\u2500\u2500\u2500 <span class="wbf-hi">MAIN MENU</span> \u2500\u2500\u2500'));
        termMenu(T.top, function (i) { return '[' + String.fromCharCode(65 + i) + ']'; });
        T.top.appendChild(el('div', '', 'Command (?=help): <span class="wbf-cursor">&nbsp;</span>'));
        T.top.appendChild(el('div', 'wbf-dim', rule(W + 4, '\u2500')));
        T.foot.appendChild(el('div', 'wbf-dim', rule(W + 4, '\u2500')));
        T.foot.appendChild(el('div', '', '<span class="wbf-hi">[N]</span>ext message  <span class="wbf-hi">[R]</span>eply  <span class="wbf-hi">[P]</span>age SysOp  <span class="wbf-hi">[G]</span>oodbye'));
        modemLights(T.foot);
        T.foot.appendChild(el('div', 'wbf-dim', 'Thank you for calling. Please hang up so others can connect.'));
      },
      splash: function () { modemSplash(PAGE.site.toUpperCase() + ' BBS', 'Welcome to ' + PAGE.site + ' BBS'); } },

    // A university or office terminal: one colour of phosphor, everything in capitals.
    { id: 'phosphor', name: 'Phosphor terminal', fits: ['code', 'reference', 'app'],
      title: function () { return PAGE.host.toUpperCase() + ' - TTY01'; },
      css: function () {
        var amber = hash(host) % 2 === 1, on = amber ? '#ffb000' : '#33ff66', dim = amber ? '#7a5400' : '#0f7a2c', bg = amber ? '#140c00' : '#001505';
        return termCss({ bg: bg, fg: on, head: on, link: on, bold: on, em: on, dim: dim, box: on }) +
          'body,body *{text-transform:uppercase;text-shadow:0 0 5px ' + on + '}' +
          'body::after{content:"";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(transparent 0 2px,rgba(0,0,0,.28) 2px 3px);z-index:2147483000}' +
          'a:link,a:visited{text-decoration:underline}h1,h2,h3{text-decoration:none}h1::before,h2::before,h3::before{content:"*** "}h1::after,h2::after,h3::after{content:" ***"}' +
          'img[data-wbf-pic]{display:none}b,strong{text-decoration:underline}';
      },
      build: function (T) {
        T.top.innerHTML = '<pre class="wbf-ansi">' + esc(PAGE.host.toUpperCase()) + ' TIMESHARING SYSTEM  VERSION 4.2\nLOGIN: GUEST\nPASSWORD:\nLAST LOGIN ' + esc(dateIn(1985).toUpperCase()) + ' ON TTY01\n\nYOU HAVE NEW MAIL.\n</pre>';
        if (PAGE.nav.length) T.top.appendChild(el('div', '', 'AVAILABLE PROGRAMS:'));
        termMenu(T.top, function (i) { return two(i + 1) + '.'; });
        T.top.appendChild(el('div', '', 'READY.<br>] RUN ' + esc(PAGE.site.toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 14) || 'PAGE') + ' <span class="wbf-cursor">&nbsp;</span>'));
        T.top.appendChild(el('div', 'wbf-dim', rule(60, '-')));
        T.foot.innerHTML = rule(60, '-') + '<br>' + num(PAGE.words) + ' WORDS, ' + num(PAGE.links) + ' REFERENCES.<br>END OF FILE.<br>] <span class="wbf-cursor">&nbsp;</span>';
      },
      splash: function () { modemSplash(PAGE.host.toUpperCase(), PAGE.host.toUpperCase() + ' TIMESHARING SYSTEM'); } },

    // News on the television: forty columns, eight colours, page numbers on the remote.
    { id: 'teletext', name: 'Teletext', fits: ['news', 'reference', 'shop'], dither: 'ansi',
      title: function () { return PAGE.site + ' P100'; },
      css: function () {
        return 'html,body{background:#000;color:#fff}' +
          'body{font-family:"Bedstead","Mode Seven","IBM Plex Mono",Menlo,Consolas,"Courier New",monospace;font-size:min(22px,2.5vw);line-height:1.2;max-width:42ch;padding:.5ch 1ch 8ch;margin:0 auto;font-weight:bold}' +
          'h1,h2,h3,h4,h5,h6{font-size:inherit;margin:1.2em 0 0;color:#ff0}' +
          'h1,h2{background:#00f;color:#ff0;padding:0 1ch;transform:scaleY(1.9);transform-origin:top;margin:1.2em 0 1.5em;display:block}' +
          'h3{color:#0ff}p{margin:1.2em 0;color:#fff}p:nth-of-type(even){color:#0ff}li{color:#0f0}' +
          'a:link,a:visited,a:link *,a:visited *{color:#ff0;text-decoration:none}a:hover,a:hover *{background:#ff0;color:#000}' +
          'h1 a:link,h2 a:link,h1 a:visited,h2 a:visited{color:#ff0}' +
          'b,strong{color:#0f0}i,em{font-style:normal;color:#f0f}' +
          'img:not([data-wbf-pic]),svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
          'img[data-wbf-pic]{max-width:100%;margin:1.2em 0;padding:0;image-rendering:pixelated}' +
          'ul,ol{list-style:none;padding:0}hr{border:0;height:.6em;background:repeating-linear-gradient(90deg,#00f 0 1ch,#000 1ch 2ch);margin:1.2em 0}' +
          'button,input,select,textarea{background:#000;color:#0f0;border:2px solid #0f0;font-family:inherit;font-size:inherit;font-weight:bold}' +
          'table{border:0}td,th{border:0;padding:0 1ch 0 0}th{color:#0ff}pre,code{font-family:inherit;color:#0f0;background:#000}' +
          '.wbf-tthead{display:flex;justify-content:space-between;color:#fff;white-space:nowrap}.wbf-tthead b{color:#ff0}.wbf-tthead i{color:#0f0;font-style:normal}' +
          '.wbf-ttlogo{display:block;margin:.4em 0}' +
          '.wbf-ttidx{list-style:none;margin:1.2em 0;padding:0}.wbf-ttidx li{display:flex;color:#0ff;margin:0}.wbf-ttidx li span{flex:1;overflow:hidden;white-space:nowrap;color:#00f}.wbf-ttidx li b{color:#fff}' +
          '.wbf-fast{display:flex;gap:1ch;margin-top:2.4em;white-space:nowrap;overflow:hidden}.wbf-fast a:link,.wbf-fast a:visited{flex:1;overflow:hidden;text-overflow:clip}' +
          '.wbf-fast a:nth-child(1){color:#f00}.wbf-fast a:nth-child(2){color:#0f0}.wbf-fast a:nth-child(3){color:#ff0}.wbf-fast a:nth-child(4){color:#0ff}';
      },
      build: function (T) {
        var head = el('div', 'wbf-tthead');
        function tick() { var d = new Date(); head.innerHTML = '<span>P100</span><b>' + esc(PAGE.site.toUpperCase().slice(0, 14)) + '</b><span>100</span><i>' + DAYS[d.getDay()].slice(0, 3) + ' ' + two(d.getDate()) + ' ' + MONTHS[d.getMonth()].slice(0, 3) + '</i><span>' + two(d.getHours()) + ':' + two(d.getMinutes()) + '/' + two(d.getSeconds()) + '</span>'; }
        tick(); every(1000, tick);
        T.top.appendChild(head);
        // the masthead, in block graphics: the site's name set in chunky cells
        var word = PAGE.site.toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 9) || 'INDEX';
        var logo = sprite(Math.min(132, word.length * 18 + 10), 20, 3, function (g, f, W, H) {
          g.fillStyle = '#00f'; g.fillRect(0, 0, W, H);
          g.font = 'bold 20px "Arial Black",Arial,sans-serif'; g.textBaseline = 'middle'; g.fillStyle = '#ff0';
          g.fillText(word, 4, H / 2 + 1, W - 8);
          var im = g.getImageData(0, 0, W, H), d = im.data;                // snap to 2x3 cells, like mosaic characters
          for (var y = 0; y < H; y += 3) for (var x = 0; x < W; x += 2) {
            var i = (y * W + x) * 4, on = d[i] > 120;
            for (var yy = 0; yy < 3 && y + yy < H; yy++) for (var xx = 0; xx < 2 && x + xx < W; xx++) { var k = ((y + yy) * W + x + xx) * 4; d[k] = on ? 255 : 0; d[k + 1] = on ? 255 : 0; d[k + 2] = on ? 0 : 255; }
          }
          g.putImageData(im, 0, 0);
        }, PAGE.site);
        logo.className += ' wbf-ttlogo';
        T.top.appendChild(logo);
        if (PAGE.nav.length) {
          var idx = el('ul', 'wbf-ttidx');
          PAGE.nav.slice(0, 12).forEach(function (n, i) {
            var li = el('li'), a = el('a'); a.href = n.h; a.textContent = n.t.toUpperCase();
            li.appendChild(a); li.appendChild(el('span', '', ' ' + rule(40, '.'))); li.appendChild(el('b', '', String(101 + i * (i < 4 ? 1 : 10))));
            idx.appendChild(li);
          });
          T.top.appendChild(idx);
        }
        var fast = el('div', 'wbf-fast');
        PAGE.nav.slice(0, 4).forEach(function (n) { var a = el('a'); a.href = n.h; a.textContent = n.t; fast.appendChild(a); });
        T.foot.appendChild(fast);
      } },

    // A commercial online service, billed by the minute.
    { id: 'service', name: 'Online service', fits: ['shop', 'corporate', 'app', 'general'], dither: 'ansi',
      title: function () { return PAGE.site + ' Information Service'; },
      css: function () {
        return termCss({ bg: '#0000a8', fg: '#fff', head: '#ffff55', link: '#55ffff', bold: '#fff', em: '#ffff55', dim: '#8080ff', box: '#fff' }) +
          'body{max-width:80ch}h1,h2,h3{text-decoration:underline}' +
          '.wbf-svc{border:3px double #fff;padding:1ch 2ch;margin:1.25em 0}.wbf-svc .wbf-menu{columns:1}' +
          '.wbf-bill{display:flex;justify-content:space-between;background:#aaa;color:#0000a8;padding:0 1ch}';
      },
      build: function (T) {
        var bill = el('div', 'wbf-bill'), t0 = Date.now();
        function tick() { var s = Math.floor((Date.now() - t0) / 1000); bill.textContent = PAGE.site + ' Information Service     Connect time ' + Math.floor(s / 60) + ':' + two(s % 60) + '     $' + (s * 6 / 3600 + 0.1).toFixed(2) + ' so far at $6.00/hour'; }
        tick(); every(1000, tick);
        T.top.appendChild(bill);
        var box = el('div', 'wbf-svc', '<div class="wbf-hi">' + esc(PAGE.site.toUpperCase()) + '   TOP MENU' + rule(12, ' ') + 'Page ' + esc(PAGE.site.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3) || 'TOP') + '-1</div>');
        termMenu(box, function (i) { return (i + 1 < 10 ? ' ' : '') + (i + 1); });
        box.appendChild(el('div', '', 'Enter choice number, or H for help ! <span class="wbf-cursor">&nbsp;</span>'));
        T.top.appendChild(box);
        T.foot.innerHTML = '<span class="wbf-dim">' + rule(78, '\u2500') + '</span><br>Last page. Enter <span class="wbf-hi">T</span> for top menu, <span class="wbf-hi">M</span> for previous menu, <span class="wbf-hi">OFF</span> to disconnect.';
        modemLights(T.foot);
      },
      splash: function () { modemSplash(PAGE.site.toUpperCase(), 'Welcome to ' + PAGE.site + ' Information Service\nUser ID: 70000,0001'); } }
  ]
});

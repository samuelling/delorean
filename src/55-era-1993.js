// ---- 1993: the web is a few thousand pages, and most people reaching them are not using a mouse. ---

era({
  id: 'mosaic', year: 1993, label: '1993', name: 'The first web', tune: null, navhide: true, headhide: true, noembed: true,
  styles: [
    // The graphical browser everyone remembers: grey, Times, blue links.
    { id: 'grey', name: 'Grey browser page', fits: ['personal', 'corporate', 'news', 'shop', 'media', 'social', 'general'], dither: 'websafe', dialup: true,
      title: function () { return PAGE.site + ' Home Page'; },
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
          'blockquote{margin:16px 40px}iframe,video{display:none}svg{max-width:32px;max-height:32px}address{font-style:italic}';
      },
      build: function (T) {
        T.top.innerHTML = '<h1>' + esc(PAGE.site) + '</h1><p>Welcome to the <b>' + esc(PAGE.host) + '</b> World-Wide Web server. This is an experimental service. Comments are welcome.</p>';
        var nav = navList('', 14);
        if (nav) { T.top.appendChild(el('h2', '', 'Available information')); T.top.appendChild(nav); }
        T.top.appendChild(el('hr'));
        T.foot.innerHTML = '<hr><address>webmaster@' + esc(PAGE.host) + '<br>Last modified: ' + dateIn(1993) + '</address>' +
          '<p><i>This document is best viewed with a graphical browser. Inline images may take several minutes over a modem link.</i></p>';
      } },

    // Before the web won: the same information as numbered menus of files and folders.
    { id: 'gopher', name: 'Gopher menu', fits: ['reference', 'news', 'app', 'general'],
      title: function () { return 'Gopher: ' + PAGE.host; },
      css: function () {
        return 'html,body{background:#fff;color:#000}' +
          'body{font-family:"Courier New",Courier,monospace;font-size:14px;line-height:1.35;max-width:84ch;padding:12px;margin:0}' +
          'h1,h2,h3,h4,h5,h6{font-size:14px;font-weight:bold;margin:14px 0 0}h1::before,h2::before,h3::before{content:"[TXT] ";font-weight:normal;color:#666}' +
          'a:link,a:visited,a:link *,a:visited *{color:#000;text-decoration:underline}a:hover{background:#000;color:#fff}' +
          'p{margin:0 0 0 6ch}ul,ol{list-style:none;padding-left:6ch;margin:0}li::before{content:"[TXT] ";color:#666}' +
          'img,svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
          'table,thead,tbody,tr,td,th{display:block;border:0;padding:0}hr{border:0;border-top:1px dashed #000;height:0;margin:10px 0;background:none}' +
          'button,input,select,textarea{font-family:inherit;font-size:14px;background:#fff;color:#000;border:1px solid #000}pre,code{font-family:inherit}' +
          '.wbf-gtitle{text-align:center;font-weight:bold;margin:0 0 14px}.wbf-gmenu{list-style:none;padding:0;margin:0 0 14px}.wbf-gmenu li{margin:0}.wbf-gmenu li::before{content:none}' +
          '.wbf-gmenu b{font-weight:normal;color:#666}.wbf-gfoot{border-top:1px solid #000;margin-top:20px;padding-top:6px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-gtitle', 'Internet Gopher Information Client v1.12<br><br>' + esc(PAGE.site) + ' (' + esc(PAGE.host) + ')'));
        if (PAGE.nav.length) {
          var m = el('ul', 'wbf-gmenu');
          PAGE.nav.slice(0, 14).forEach(function (n, i) {
            var li = el('li'), a = el('a'); a.href = n.h; a.textContent = n.t + '/';
            li.innerHTML = (i === 0 ? ' --&gt; ' : '     ') + '<b>' + (i + 1 < 10 ? ' ' : '') + (i + 1) + '. [DIR]</b> ';
            li.appendChild(a); m.appendChild(li);
          });
          T.top.appendChild(m);
        }
        T.top.appendChild(el('div', '', rule(80, '-')));
        T.foot.innerHTML = '<div class="wbf-gfoot">Press <b>?</b> for Help, <b>q</b> to Quit, <b>u</b> to go up a menu' + rule(18, '&nbsp;') + 'Page: 1/1</div>';
      } },

    // The web without pictures, in a terminal window: every link gets a number.
    { id: 'textmode', name: 'Text-mode browser', fits: ['code', 'reference'],
      title: function (t) { return t; },
      css: function () {
        return 'html,body{background:#000;color:#c0c0c0}' +
          'body{font-family:Menlo,Consolas,"Courier New",monospace;font-size:14px;line-height:1.3;max-width:82ch;padding:0 1ch 60px;margin:0 auto;counter-reset:wbfl}' +
          'h1,h2,h3,h4,h5,h6{font-size:14px;margin:1.3em 0 0;color:#fff}h1,h2{text-align:center;text-transform:uppercase}' +
          'p{margin:1.3em 0 0 3ch}ul,ol{padding-left:5ch}li{list-style:none}li::before{content:"* "}' +
          'a:link,a:visited{color:#5c5cff;text-decoration:none;font-weight:bold;counter-increment:wbfl}a:link *,a:visited *{color:#5c5cff}' +
          'a:link::after,a:visited::after{content:"[" counter(wbfl) "]";color:#808080;font-weight:normal}' +
          'a:hover,a:focus{background:#c0c0c0;color:#000}' +
          'img,svg,iframe,video,canvas:not(.wbf-sprite){display:none}table,thead,tbody,tr,td,th{display:block;border:0;padding:0}' +
          'hr{border:0;border-top:1px solid #808080;height:0;margin:1.3em 0;background:none}b,strong{color:#fff}i,em{font-style:normal;text-decoration:underline}' +
          'button,input,select,textarea{font-family:inherit;font-size:14px;background:#000;color:#c0c0c0;border:0;border-bottom:1px solid #c0c0c0}pre,code{font-family:inherit;color:#0c0}' +
          '.wbf-tbar{display:flex;justify-content:space-between;background:#c0c0c0;color:#000;padding:0 1ch;margin:0 -1ch 1.3em}' +
          '.wbf-keys{position:fixed;left:0;right:0;bottom:0;background:#000;border-top:1px solid #808080;color:#c0c0c0;padding:2px 1ch;font-size:12px;z-index:5}.wbf-keys b{background:#c0c0c0;color:#000;padding:0 2px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-tbar', '<span>' + esc(clip(PAGE.title, 52)) + '</span><span>(p1 of ' + Math.max(1, Math.round(PAGE.words / 400)) + ')</span>'));
        T.foot.appendChild(el('div', 'wbf-keys', 'Arrow keys: Up and Down to move. Right to follow a link; Left to go back.<br><b>H</b>elp <b>O</b>ptions <b>P</b>rint <b>G</b>o <b>M</b>ain screen <b>Q</b>uit <b>/</b>=search'));
      } },
    // A dial-up service with pictures: chunky colour graphics, a command bar, and an ad across the bottom.
    { id: 'service', name: 'Dial-up service with pictures', fits: ['shop', 'media', 'social'], dither: 'websafe', dialup: true,
      title: function () { return 'HIGHLIGHTS: ' + PAGE.site; },
      css: function () {
        return 'html{background:#000}' +
          'body{background:#1d3f93;color:#fff;font-family:"Arial Rounded MT Bold","Arial Black",Verdana,Arial,sans-serif;font-size:15px;line-height:1.4;max-width:680px;padding:0 0 calc(20vh + 60px);margin:0 auto;min-height:100vh}' +
          'body>*:not(.wbf-keep){margin-left:18px;margin-right:18px}' +
          'h1,h2,h3{font-family:inherit;color:#1d3f93;background:#ffe14a;padding:4px 12px;margin:18px 0 8px;border-left:10px solid #e8352b}h1{font-size:22px}h2{font-size:18px}h3{font-size:16px}h4,h5,h6{color:#ffe14a;font-size:15px}' +
          'h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:#1d3f93}' +
          'a:link,a:visited,a:link *,a:visited *{color:#ffe14a;text-decoration:none;border-bottom:2px solid #ffe14a}a:hover{background:#ffe14a;color:#1d3f93}' +
          'p,li{color:#fff}b,strong{color:#9fe0ff}' +
          'img[data-wbf-pic]{max-width:min(100%,280px);border:4px solid #fff;margin:10px auto;image-rendering:pixelated}' +
          'ul{list-style:none;padding-left:1.2em}li::before{content:"\\25A0  ";color:#e8352b}' +
          'table{border:3px solid #ffe14a}td,th{border:1px solid #4c6cc0}hr{border:0;height:6px;background:repeating-linear-gradient(90deg,#e8352b 0 30px,#ffe14a 30px 60px,#2bb24c 60px 90px);margin:16px 0}' +
          'button,input[type=submit],input[type=button]{background:#e8352b;color:#fff;border:2px solid #fff;font:bold 13px Arial,sans-serif;padding:3px 10px}' +
          'input,textarea,select{background:#fff;color:#000;border:2px solid #ffe14a;font:bold 14px Arial,sans-serif}iframe,video{display:none}svg{max-width:20px;max-height:20px}' +
          '.wbf-top{margin:0 0 14px}' +
          '.wbf-pt{display:flex;align-items:stretch;height:74px;background:#fff}' +
          '.wbf-pt i{flex:1;background:#e8352b}.wbf-pt i:nth-child(2){background:#ffe14a}.wbf-pt i:nth-child(3){background:#2bb24c}.wbf-pt i:nth-child(4){background:#1d3f93}' +
          '.wbf-pt b{flex:6;display:flex;align-items:center;justify-content:center;font:900 30px "Arial Black",Arial,sans-serif;color:#1d3f93;letter-spacing:1px;text-transform:uppercase;background:#fff;padding:0 10px;text-align:center}' +
          '.wbf-pbar{display:flex;justify-content:space-between;background:#0b1f52;color:#9fe0ff;font:bold 12px Arial,sans-serif;padding:4px 12px}' +
          '.wbf-jump{display:flex;gap:6px;align-items:center;padding:8px 18px;background:#14307a;font:bold 13px Arial,sans-serif}.wbf-jump input{width:180px}' +
          '.wbf-cmd{position:fixed;left:50%;transform:translateX(-50%);bottom:20vh;width:min(680px,100vw);display:flex;background:#0b1f52;border-top:2px solid #ffe14a;z-index:4}' +
          '.wbf-cmd button{flex:1;background:#0b1f52;color:#ffe14a;border:0;border-right:1px solid #2a4aa0;font:bold 11px Arial,sans-serif;letter-spacing:1px;padding:6px 0;cursor:pointer}.wbf-cmd button:hover{background:#ffe14a;color:#0b1f52}' +
          '.wbf-ad{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:min(680px,100vw);height:20vh;background:#fff;color:#1d3f93;display:flex;align-items:center;gap:14px;padding:0 20px;z-index:4;border-top:4px solid #e8352b}' +
          '.wbf-ad b{font:900 clamp(16px,2.6vw,24px)/1.1 "Arial Black",Arial,sans-serif;color:#e8352b;flex:1}.wbf-ad span{font:bold 12px Arial,sans-serif;color:#1d3f93;border:2px solid #1d3f93;padding:4px 8px;white-space:nowrap}' +
          '.wbf-ad i{width:16vh;height:14vh;flex:none;background:conic-gradient(#e8352b 0 25%,#ffe14a 0 50%,#2bb24c 0 75%,#1d3f93 0)}' +
          '.wbf-foot{display:none}';
      },
      build: function (T) {
        var d = new Date();
        T.top.appendChild(el('div', 'wbf-pt', '<i></i><i></i><b>' + esc(PAGE.site) + '</b><i></i><i></i>'));
        T.top.appendChild(el('div', 'wbf-pbar', '<span>HIGHLIGHTS</span><span>' + DAYS[d.getDay()].toUpperCase().slice(0, 3) + ' ' + MONTHS[d.getMonth()].toUpperCase().slice(0, 3) + ' ' + d.getDate() + ' \u00b7 ' + (d.getHours() % 12 || 12) + ':' + two(d.getMinutes()) + (d.getHours() < 12 ? ' AM' : ' PM') + '</span>'));
        var j = quiet(el('form', 'wbf-jump', 'JUMP word: <input type="text" aria-label="Jump word"> <button type="submit">GO</button>'));
        j.addEventListener('submit', function (e) { e.preventDefault(); var q = j.querySelector('input').value.trim(); if (q && w.find) w.find(q); });
        T.top.appendChild(j);
        var cmd = el('div', 'wbf-cmd');
        [['NEXT', 1], ['BACK', -1], ['MENU', 0], ['PATH', 2], ['JUMP', 3], ['HELP', 4], ['EXIT', 5]].forEach(function (k) {
          var b = el('button', '', k[0]); b.type = 'button';
          b.addEventListener('click', function () {
            if (k[1] === 1 || k[1] === -1) w.scrollBy({ top: k[1] * w.innerHeight * 0.6, behavior: calm ? 'auto' : 'smooth' });
            else if (k[1] === 0 || k[1] === 2) w.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
            else if (k[1] === 3) j.querySelector('input').focus();
            else if (k[1] === 5 && w[KEY]) { w[KEY].off(); w[KEY] = null; tell({ type: 'wbf-off' }); }
          });
          cmd.appendChild(b);
        });
        T.foot.appendChild(cmd);
        var ads = [['Order flowers by modem. Delivered tomorrow.', 'JUMP: FLOWERS'], ['Stock quotes, updated every 15 minutes!', 'JUMP: QUOTES'], ['Book your flight without leaving your chair.', 'JUMP: TRAVEL'], ['Send a letter to anyone else on the service. Free!', 'JUMP: MAIL']];
        var ad = el('div', 'wbf-ad'), at = hash(host) % ads.length;
        function showAd() { ad.innerHTML = '<i></i><b>' + esc(ads[at][0]) + '</b><span>' + esc(ads[at][1]) + '</span>'; at = (at + 1) % ads.length; }
        showAd(); every(9000, showAd);
        T.foot.appendChild(ad);
      } }
  ]
});

// ---- 1996: companies arrive, and so does everybody else. --------------------------------------------

var OLD_FORMS = 'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:2px outset #eee;padding:1px 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px}' +
  'input,textarea,select{background:#fff;color:#000;border:2px inset #999;font-family:"Courier New",monospace;font-size:12px}' +
  'pre,code,tt{font-family:"Courier New",Courier,monospace;font-size:12px}iframe,video{display:none}svg{max-width:24px;max-height:24px}';

era({
  id: 'netscape', year: 1996, label: '1996', name: 'The web goes public', tune: 'midnight', navhide: true, headhide: true, noembed: true, dither: 'websafe', dialup: true,
  styles: [
    // A company's first site: narrow, built from tables, with the sections as buttons down the side.
    { id: 'brochure', name: 'Company brochure', fits: ['news', 'corporate', 'shop', 'general'], side: 124,
      title: function () { return PAGE.site + ' on the Web'; },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:#000;font-family:"Times New Roman",Times,serif;font-size:15px;line-height:1.25;max-width:612px;padding:8px 6px 40px;margin:0}' +
          'h1{font-size:26px}h2{font-size:20px}h3{font-size:16px}h4,h5,h6{font-size:15px}' +
          'a:link,a:link *{color:#000066;text-decoration:underline}a:visited,a:visited *{color:#663366;text-decoration:underline}a:active,a:active *{color:#cc0000}' +
          'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,260px);margin:6px auto}' +
          'table{border:2px outset #999}td,th{border:1px inset #999}' +
          'hr{border:0;height:2px;border-top:1px solid #666;border-bottom:1px solid #ddd;margin:10px 0;background:none}' + OLD_FORMS +
          '.wbf-mast{border-bottom:3px double #000;padding:4px 0 6px;margin:0 0 4px}' +
          '.wbf-mast b{font:bold 30px/1.1 "Times New Roman",Times,serif}.wbf-mast em{font:italic 13px "Times New Roman",serif;letter-spacing:3px;display:block}' +
          '.wbf-date{font:11px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:1px}.wbf-welcome{font-size:13px;margin:6px 0}' +
          '.wbf-ruler{font:9px Arial,Helvetica,sans-serif;letter-spacing:7.6px;white-space:nowrap;overflow:hidden;border-bottom:1px solid #000;margin:8px 0;color:#333}' +
          '.wbf-side h6{font:bold 10px Arial,Helvetica,sans-serif;color:#cc0000;letter-spacing:1px;margin:8px 0 2px;text-transform:uppercase}' +
          '.wbf-side ul{list-style:none;margin:0;padding:0}.wbf-side li{margin:0 0 1px}' +
          '.wbf-side li a:link,.wbf-side li a:visited{display:block;background:#000066;color:#fff;font:bold 10px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:.5px;padding:3px 4px;text-decoration:none}' +
          '.wbf-side li:nth-child(n+7) a:link,.wbf-side li:nth-child(n+7) a:visited{background:#ffcc33;color:#000}.wbf-side li a:hover{background:#cc0000;color:#fff}' +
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
        f.appendChild(el('span', '', ' <a href="mailto:webmaster@' + esc(PAGE.host) + '">E-mail the Webmaster</a><br>You are visitor '));
        f.appendChild(counter('display:inline-block;background:#000;color:#fff;font:bold 13px \'Courier New\',monospace;padding:1px 3px;border-right:1px solid #666'));
        f.appendChild(el('div', '', '<span class="wbf-nn">Netscape Now! 3.0</span><br>Best viewed at 640\u00d7480 in 256 colors. Copyright 1996 ' + esc(PAGE.site) + '.'));
      } },

    // Somebody's own home page: a textured background, everything centred, bevelled bars for rules.
    { id: 'textured', name: 'Textured home page', fits: ['personal', 'social', 'media', 'general'],
      title: function () { return 'Welcome to ' + PAGE.site + '!'; },
      css: function () {
        var linen = tiled('<rect width="24" height="24" fill="#efe6d0"/><path d="M0 6h24M0 18h24" stroke="#e2d6b8"/><path d="M6 0v24M18 0v24" stroke="#f7f0df"/><rect x="11" y="11" width="2" height="2" fill="#d9cba6"/>', 24);
        return 'html,body{background:#efe6d0 ' + linen + ' repeat;color:#000}' +
          'body{font-family:"Times New Roman",Times,serif;font-size:16px;line-height:1.3;max-width:640px;padding:10px 12px 50px}' +
          'h1,h2,h3{text-align:center;color:#800000}h1{font-size:30px}h2{font-size:23px}h3{font-size:18px}h4,h5,h6{font-size:16px}' +
          'a:link,a:link *{color:#0000ee;text-decoration:underline}a:visited,a:visited *{color:#551a8b}a:active,a:active *{color:#ff0000}' +
          'img[data-wbf-pic]{border:5px ridge #996;max-width:min(100%,300px)}' +
          'table{border:5px ridge #cc9;border-spacing:3px;background:#f7f0df}td,th{border:2px inset #cc9}' +
          'hr{border:0;height:8px;background:linear-gradient(#fff,#36c 30%,#024 70%,#000);margin:16px auto;width:80%}' +
          'ul{list-style:none;padding-left:1.6em}ul li::before{content:"\\25CF ";color:#c00;margin-left:-1.1em}ul li:nth-child(even)::before{color:#03c}' + OLD_FORMS +
          '.wbf-top,.wbf-foot{text-align:center}' +
          '.wbf-big{font:bold 34px "Times New Roman",Times,serif;color:#800000;text-shadow:2px 2px 0 #cc9;margin:6px 0}' +
          '.wbf-pipes{font-size:14px;margin:8px 0}.wbf-pipes a{white-space:nowrap}.wbf-new{color:#c00;font:bold 11px Arial,sans-serif;vertical-align:super}';
      },
      build: function (T) {
        T.top.innerHTML = '<div class="wbf-big">Welcome to ' + esc(PAGE.site) + '!</div><div><i>my home on the World Wide Web</i> <span class="wbf-new wbf-blink">NEW!</span></div>';
        if (PAGE.nav.length) {
          var p = el('div', 'wbf-pipes'); p.appendChild(doc.createTextNode('[ '));
          PAGE.nav.slice(0, 9).forEach(function (n, i) { var a = el('a'); a.href = n.h; a.textContent = n.t; if (i) p.appendChild(doc.createTextNode(' | ')); p.appendChild(a); });
          p.appendChild(doc.createTextNode(' ]')); T.top.appendChild(p);
        }
        T.top.appendChild(el('hr'));
        var f = T.foot;
        f.appendChild(el('hr'));
        f.appendChild(el('span', '', 'This page has been visited '));
        f.appendChild(counter('display:inline-block;background:#000;color:#0f0;font:bold 14px \'Courier New\',monospace;padding:1px 3px;border:1px inset #888'));
        f.appendChild(el('span', '', ' times since ' + MONTHS[NOWD.getMonth()] + ' 1996.<br>'));
        f.appendChild(sprite(22, 16, 2, ART.mail, 'Mail'));
        f.appendChild(el('span', '', ' <a href="mailto:webmaster@' + esc(PAGE.host) + '">Send me mail!</a><br><small>Made with a text editor. Best viewed with any browser. &copy; 1996</small>'));
      } },

    // Frames: the menu stays put in its own pane while the page scrolls in another.
    { id: 'frames', name: 'Frames site', fits: ['reference', 'code', 'app'], side: 150, frame: true,
      title: function () { return PAGE.site + ' [frames]'; },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.35;max-width:none;padding:0 14px 40px;margin:0}' +
          'h1,h2,h3{font-family:Arial,Helvetica,sans-serif;color:#003366}h1{font-size:22px}h2{font-size:17px}h3{font-size:14px}h4,h5,h6{font-size:13px}' +
          'a:link,a:link *{color:#0033cc;text-decoration:underline}a:visited,a:visited *{color:#660099}' +
          'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,280px)}' +
          'table{border:1px solid #666;border-spacing:0}td,th{border:1px solid #999}th{background:#ccc}' +
          'hr{border:0;height:2px;border-top:1px solid #666;border-bottom:1px solid #ddd;margin:10px 0;background:none}' + OLD_FORMS +
          '.wbf-side{position:fixed;top:0;bottom:0;left:0;overflow:auto;background:#003366;color:#fff;border-right:6px ridge #c0c0c0;padding:10px 8px;width:calc(var(--wbf-side) + 16px)}' +
          '.wbf-side b{display:block;font:bold 16px "Times New Roman",serif;color:#ffcc00;margin:0 0 10px}' +
          '.wbf-side ul{list-style:none;margin:0;padding:0}.wbf-side li{margin:0 0 6px}.wbf-side li::before{content:"\\25B8 ";color:#ffcc00}' +
          '.wbf-side a:link,.wbf-side a:visited{color:#fff;font-size:12px}.wbf-side a:hover{color:#ffcc00}.wbf-side small{display:block;margin-top:14px;color:#9ab;font-size:10px}' +
          '.wbf-top{border-bottom:6px ridge #c0c0c0;background:#ccc;padding:6px 14px;margin-right:-14px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:baseline}' +
          '.wbf-top b{font:bold 20px Arial,sans-serif;color:#003366}.wbf-top span{font-size:10px}.wbf-foot{font-size:10px;color:#666;margin-top:24px}';
      },
      build: function (T) {
        T.top.innerHTML = '<b>' + esc(PAGE.site) + '</b><span>This site uses frames. <u>No-frames version</u> | <u>Site map</u></span>';
        var nav = navList('', 16);
        if (nav) { T.side.appendChild(el('b', '', 'Contents')); T.side.appendChild(nav); T.side.appendChild(el('small', '', 'Last updated<br>' + dateIn(1996))); }
        T.foot.innerHTML = 'Best viewed with a frames-capable browser at 800\u00d7600. Maintained by webmaster@' + esc(PAGE.host);
      } },

    // The webzine: loud colours, type that shouts, and an issue number.
    { id: 'webzine', name: 'Webzine', fits: ['media', 'news', 'social'],
      title: function () { return PAGE.site.toUpperCase() + ' // issue 1.03'; },
      css: function () {
        return 'html{background:#ff0066}body{background:#ffff33;color:#0000cc;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.35;max-width:600px;padding:0 16px 50px;border-left:14px solid #000;border-right:14px solid #000}' +
          'h1,h2,h3{font-family:Impact,"Arial Black",Arial,sans-serif;text-transform:uppercase;color:#000;letter-spacing:-.5px;line-height:.95;text-shadow:3px 3px 0 #ff0066}' +
          'h1{font-size:48px}h2{font-size:36px}h3{font-size:24px}h4,h5,h6{font-size:15px;color:#ff0066;text-transform:uppercase}' +
          'a:link,a:link *{color:#ff0000;text-decoration:underline}a:visited,a:visited *{color:#990099}a:hover,a:hover *{background:#000;color:#ffff33}' +
          'p:nth-of-type(3n){color:#006600}img[data-wbf-pic]{border:8px solid #000;max-width:min(100%,320px);transform:rotate(-2deg)}' +
          'table{border:4px solid #000;background:#fff}td,th{border:2px solid #000}hr{border:0;height:12px;background:repeating-linear-gradient(90deg,#000 0 12px,#ff0066 12px 24px);margin:18px 0}' + OLD_FORMS +
          '.wbf-top{margin:0 -16px 16px;background:#000;color:#ffff33;padding:10px 16px}' +
          '.wbf-zine{font:normal 54px/0.9 Impact,"Arial Black",sans-serif;text-transform:uppercase;color:#ffff33;text-shadow:4px 4px 0 #ff0066}' +
          '.wbf-issue{font:bold 11px Arial,sans-serif;letter-spacing:2px;color:#00ffff;margin-top:6px}' +
          '.wbf-blocks{margin:10px 0 0;line-height:2.1}.wbf-blocks a:link,.wbf-blocks a:visited{font:bold 12px Arial,sans-serif;text-transform:uppercase;text-decoration:none;padding:3px 7px;color:#000;white-space:nowrap}' +
          '.wbf-blocks a:nth-child(4n+1){background:#00ffff}.wbf-blocks a:nth-child(4n+2){background:#ff0066;color:#fff}.wbf-blocks a:nth-child(4n+3){background:#00ff00}.wbf-blocks a:nth-child(4n){background:#ffff33}' +
          '.wbf-foot{margin:30px -16px 0;background:#000;color:#00ffff;font:bold 11px Arial,sans-serif;letter-spacing:1px;padding:10px 16px;text-transform:uppercase}';
      },
      build: function (T) {
        T.top.innerHTML = '<div class="wbf-zine">' + esc(PAGE.site) + '</div><div class="wbf-issue">ISSUE 1.03 \u00b7 ' + esc(dateIn(1996).toUpperCase()) + ' \u00b7 THE WEB IS THE FUTURE</div>';
        var b = navList('wbf-blocks', 10, 'div');
        if (b) T.top.appendChild(b);
        T.foot.innerHTML = 'Talk back: webmaster@' + esc(PAGE.host) + ' \u00b7 Turn images on \u00b7 &copy; 1996 \u00b7 ';
        T.foot.appendChild(counter('color:#ffff33'));
        T.foot.appendChild(doc.createTextNode(' readers'));
      } }
  ]
});

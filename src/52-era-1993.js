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
      } }
  ]
});

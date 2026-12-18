// ---- 2009: "Web 2.0". Gloss, rounded corners, and the audience writes the content. -------------------

era({
  id: 'web2', year: 2009, label: '2009', name: 'Web 2.0', tune: 'ambient', navhide: true, headhide: true,
  styles: [
    // The start-up: a glossy header, a BETA badge, a tag cloud.
    { id: 'glossy', name: 'Glossy start-up', fits: ['corporate', 'app', 'shop', 'personal', 'general'],
      title: function () { return PAGE.site.toLowerCase() + ' (beta)'; },
      css: function () {
        return 'html{background:#bfe3ff linear-gradient(#8fd0ff,#e9f6ff 420px,#e9f6ff) no-repeat;background-color:#e9f6ff}' +
          'body{background:#fff;color:#333;font-family:"Lucida Grande","Lucida Sans Unicode","Helvetica Neue",Arial,sans-serif;font-size:14px;line-height:1.55;max-width:900px;margin:18px auto 80px;padding:0 26px 26px;border:1px solid #9cc7e6;border-radius:12px;box-shadow:0 4px 18px rgba(0,60,120,.25)}' +
          'h1,h2,h3{font-family:"Trebuchet MS","Lucida Grande",Arial,sans-serif;letter-spacing:-.5px}h1{font-size:30px;color:#ff7a00}h2{font-size:23px;color:#3a9c00}h3{font-size:18px;color:#0a7bc4}h4,h5,h6{font-size:14px;color:#666}' +
          'a:link,a:link *{color:#0a7bc4;text-decoration:none}a:visited,a:visited *{color:#6a5acd}a:hover,a:hover *{text-decoration:underline;color:#ff7a00}' +
          'img[data-wbf-pic]{max-width:min(100%,380px);padding:6px 6px 22px;background:#fff;border:1px solid #ccc;box-shadow:2px 3px 8px rgba(0,0,0,.3);transform:rotate(-1.5deg);margin:14px auto}' +
          'table{border:1px solid #cde;border-radius:6px;border-spacing:0}td,th{border-bottom:1px solid #e3eef7;padding:6px 10px}th{background:linear-gradient(#f6fbff,#dcecf9)}' +
          'hr{border:0;height:1px;background:#d6e6f2;margin:18px 0}' +
          'button,input[type=submit],input[type=button]{background:#6cc417 linear-gradient(#a6e34b,#5bb30e);color:#fff;border:1px solid #4a9a08;border-radius:16px;padding:6px 16px;font:bold 13px "Lucida Grande",Arial,sans-serif;text-shadow:0 -1px 0 rgba(0,0,0,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.2)}' +
          'input,textarea,select{background:#fff;color:#333;border:1px solid #b9d3e6;border-radius:6px;padding:5px 8px;font:13px "Lucida Grande",Arial,sans-serif;box-shadow:inset 0 1px 3px rgba(0,0,0,.12)}' +
          'blockquote{background:#fffbd6;border:1px solid #f0e39a;border-radius:8px;padding:10px 14px;margin:12px 0}' +
          'pre,code{background:#f4f8fb;border:1px solid #dbe7f0;border-radius:4px;font-family:Monaco,Consolas,monospace;font-size:12px;padding:1px 4px}svg{max-width:22px;max-height:22px}' +
          '.wbf-top{margin:0 -26px 18px}' +
          '.wbf-gloss{position:relative;background:#1f8fe0 linear-gradient(#5cb8ff 0%,#2a93e6 50%,#1479c9 51%,#2d9cf0 100%);border-radius:11px 11px 0 0;padding:22px 26px 18px;color:#fff;text-shadow:0 -1px 0 rgba(0,0,0,.35)}' +
          '.wbf-logo{font:bold 34px "Trebuchet MS",Arial,sans-serif;letter-spacing:-1.5px;text-transform:lowercase}.wbf-logo sup{font-size:11px;letter-spacing:0;background:#ff7a00;border-radius:4px;padding:1px 5px;margin-left:6px;text-shadow:none}' +
          '.wbf-tag{font-size:13px;opacity:.92}.wbf-beta{position:absolute;right:26px;top:10px;animation:wbfPulse 2s ease-in-out infinite}' +
          '.wbf-pills{background:#e9f4fc linear-gradient(#f7fbff,#dbeaf6);border-bottom:1px solid #b9d3e6;padding:8px 22px;font-size:13px;line-height:2.2;display:block}' +
          '.wbf-pills a:link,.wbf-pills a:visited{background:#fff linear-gradient(#fff,#e6f0f8);border:1px solid #b9d3e6;border-radius:14px;padding:4px 12px;margin-right:4px;color:#0a7bc4;white-space:nowrap}' +
          '.wbf-pills a:hover{background:#ff7a00;color:#fff;border-color:#d66500;text-decoration:none}' +
          '.wbf-cloud{background:#f6fbff;border:1px solid #cfe3f2;border-radius:10px;padding:12px 16px;margin:26px 0 10px;line-height:2;text-align:center}.wbf-cloud b{display:block;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:1px}' +
          '.wbf-foot{text-align:center;color:#789;font-size:12px;margin-top:24px}.wbf-share span{display:inline-block;background:#f1f7fb;border:1px solid #cfe3f2;border-radius:6px;padding:3px 9px;margin:3px;color:#0a7bc4}';
      },
      build: function (T) {
        var g = el('div', 'wbf-gloss', '<div class="wbf-logo">' + esc(PAGE.site.replace(/\s+/g, '')) + '<sup>BETA</sup></div><div class="wbf-tag">' + esc(clip(PAGE.title, 80)) + '</div>');
        var beta = el('div', 'wbf-beta'); beta.appendChild(sprite(34, 34, 2, ART.burst, 'New!')); g.appendChild(beta);
        T.top.appendChild(g);
        var pills = navList('wbf-pills', 9, 'div');
        if (pills) T.top.appendChild(pills);
        if (PAGE.nav.length) {
          var cloud = el('div', 'wbf-cloud', '<b>Popular tags</b>');
          PAGE.nav.slice(0, 16).forEach(function (n) {
            var a = el('a'); a.href = n.h; a.textContent = n.t.toLowerCase();
            a.style.fontSize = (11 + (hash(n.t) % 14)) + 'px';
            cloud.appendChild(a); cloud.appendChild(doc.createTextNode('  '));
          });
          T.foot.appendChild(cloud);
        }
        T.foot.appendChild(el('div', 'wbf-share', '<span>\u2605 favorite</span><span>\u2709 e-mail this</span><span>\u21BB share</span><span>\u25C9 subscribe to feed</span><span>+ add a tag</span>'));
        T.foot.appendChild(el('p', '', '&copy; 2009 ' + esc(PAGE.site) + ' \u00b7 About \u00b7 Blog \u00b7 API \u00b7 Jobs \u00b7 Made with \u2665 and AJAX'));
      } },

    // Social news: the front page is whatever the crowd voted up.
    { id: 'votes', name: 'Social news', fits: ['news', 'social'],
      title: function () { return PAGE.site + ' / All News, Videos, & Images'; },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:#333;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.45;max-width:780px;padding:0 14px 70px}' +
          'h1,h2,h3{font-family:Arial,Helvetica,sans-serif;font-size:17px;color:#105cb6;position:relative;padding-left:68px;min-height:54px;margin:18px 0 2px}h4,h5,h6{font-size:12px;color:#93883f}' +
          'h1 a:link,h2 a:link,h3 a:link{color:#105cb6;font-weight:bold}h1 a:visited,h2 a:visited,h3 a:visited{color:#7d98c4}' +
          'h1::before,h2::before,h3::before{content:attr(data-wbf-n) "\\A votes";white-space:pre;position:absolute;left:0;top:0;width:54px;height:46px;background:#fff39e linear-gradient(#fffbd6,#ffe76b);border:1px solid #e3c94a;border-radius:6px;text-align:center;font:bold 17px/1.05 Arial,sans-serif;color:#93883f;padding-top:6px;box-sizing:border-box;letter-spacing:-.5px}' +
          'h1::after,h2::after,h3::after{content:"\\25B2 vote up    " attr(data-wbf-n) " Comments    Share    Bury";display:block;font:normal 11px Arial,sans-serif;color:#7d98c4;margin:3px 0 0;white-space:pre}' +
          'p{padding-left:68px;color:#555}a:link,a:link *{color:#105cb6;text-decoration:none}a:visited,a:visited *{color:#7d98c4}a:hover,a:hover *{text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:min(100%,110px);float:right;border:1px solid #ccc;padding:2px;margin:0 0 6px 10px}:is(article,section,li){clear:right}' +
          'hr{border:0;border-top:1px solid #e0e6ef;height:0;margin:10px 0;background:none;clear:both}ul,ol{list-style:none;padding:0}' +
          'button,input[type=submit],input[type=button]{background:#4a82c4 linear-gradient(#6fa0d9,#3a6fb0);color:#fff;border:1px solid #2c5c98;border-radius:4px;font:bold 12px Arial,sans-serif;padding:3px 10px}' +
          'input,textarea,select{background:#fff;color:#333;border:1px solid #aabbd0;border-radius:3px;font:12px Arial,sans-serif;padding:3px}svg{max-width:16px;max-height:16px}' +
          '.wbf-top{margin:0 -14px 12px}.wbf-vhead{background:#1b5790 linear-gradient(#2a6fb0,#144878);color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center}' +
          '.wbf-vhead b{font:bold 28px Arial,sans-serif;letter-spacing:-1.5px;text-transform:lowercase}.wbf-vhead span{font-size:11px}' +
          '.wbf-vtabs{background:#dbe8f6;border-bottom:1px solid #b2c6dd;padding:6px 14px;font-size:12px;line-height:2;display:block}.wbf-vtabs a:link,.wbf-vtabs a:visited{margin-right:12px;font-weight:bold;white-space:nowrap}' +
          '.wbf-vsort{padding:6px 14px;font-size:11px;color:#666;border-bottom:1px solid #e0e6ef}.wbf-vsort b{background:#105cb6;color:#fff;border-radius:3px;padding:1px 6px}' +
          '.wbf-foot{clear:both;text-align:center;font-size:11px;color:#888;margin-top:30px;border-top:1px solid #e0e6ef;padding-top:8px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-vhead', '<b>' + esc(PAGE.site.replace(/\s+/g, '')) + '</b><span>Join ' + esc(PAGE.site) + ' \u00b7 About \u00b7 Login</span>'));
        var tabs = navList('wbf-vtabs', 9, 'div'); if (tabs) T.top.appendChild(tabs);
        T.top.appendChild(el('div', 'wbf-vsort', '<b>Popular</b> &nbsp; Upcoming &nbsp;\u00b7&nbsp; Most Recent &nbsp;\u00b7&nbsp; Top in 24 Hr &nbsp;\u00b7&nbsp; 7 Days &nbsp;\u00b7&nbsp; 30 Days &nbsp;\u00b7&nbsp; 365 Days'));
        T.foot.innerHTML = '&copy; ' + esc(PAGE.site) + ' 2009 \u2014 Content posted by users is dedicated to the public domain \u00b7 Tools \u00b7 API \u00b7 Blog';
      } },

    // Microblogging: everything is a short update, and a counter watches you type.
    { id: 'micro', name: 'Microblog', fits: ['social', 'personal', 'media'], side: 190, sideRight: true,
      title: function () { return PAGE.site + ' (' + PAGE.site.replace(/\W+/g, '').toLowerCase() + ') on the timeline'; },
      css: function () {
        var clouds = tiled('<rect width="200" height="120" fill="#c0deed"/><ellipse cx="50" cy="40" rx="40" ry="14" fill="#e3f2f9"/><ellipse cx="78" cy="32" rx="26" ry="13" fill="#e3f2f9"/><ellipse cx="150" cy="90" rx="34" ry="11" fill="#d5ebf5"/>', 200);
        return 'html{background:#c0deed ' + clouds + ' repeat-x;background-color:#c0deed}' +
          'body{background:#fff;color:#333;font-family:"Lucida Grande","Helvetica Neue",Arial,sans-serif;font-size:14px;line-height:1.45;max-width:560px;margin:14px auto 80px;padding:0 14px 20px;border-radius:8px}' +
          'h1,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:normal;font-size:20px;color:#333;border-top:1px dashed #d2dada;padding-top:10px;margin:10px 0 2px}h4,h5,h6{font-size:12px;color:#999}' +
          'p{margin:2px 0 10px}p::after{content:"about 2 hours ago from web";display:block;font-size:11px;color:#999;font-style:italic;font-family:Georgia,serif}' +
          'a:link,a:link *{color:#0084b4;text-decoration:none}a:visited,a:visited *{color:#0084b4}a:hover,a:hover *{text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:min(100%,300px);border:1px solid #ccc;padding:3px;margin:6px 0}hr{border:0;border-top:1px dashed #d2dada;height:0;margin:10px 0;background:none}ul,ol{list-style:none;padding:0}' +
          'button,input[type=submit],input[type=button]{background:#ddd linear-gradient(#fff,#ddd);color:#333;border:1px solid #bbb;border-radius:4px;font:13px "Lucida Grande",Arial,sans-serif;padding:3px 10px}' +
          'input,textarea,select{background:#fff;color:#333;border:1px solid #aaa;font:13px "Lucida Grande",Arial,sans-serif;padding:3px}svg{max-width:16px;max-height:16px}' +
          '.wbf-top{margin:0 -14px 6px;padding:12px 14px 0}.wbf-mlogo{font:bold 30px "Trebuchet MS",Arial,sans-serif;color:#33ccff;letter-spacing:-1px;text-transform:lowercase;text-shadow:1px 1px 0 #fff;position:absolute;top:-52px;left:0}' +
          'body{margin-top:66px}.wbf-what{font:normal 20px "Helvetica Neue",Arial,sans-serif;color:#333;display:flex;justify-content:space-between;align-items:baseline}.wbf-what b{font:normal 24px Georgia,serif;color:#ccc}.wbf-what b.wbf-over{color:#d40d12}' +
          '.wbf-box textarea{display:block;width:100%;height:56px;border:1px solid #aaa;font:15px "Lucida Grande",Arial,sans-serif;margin:4px 0;box-sizing:border-box}.wbf-box{text-align:right}.wbf-latest{text-align:left;font-size:11px;color:#666;background:#f9f9f9;padding:4px 6px;margin-top:4px}' +
          '.wbf-side{background:#ddffcc;border-left:1px solid #bddcad;font-size:12px;padding:10px;border-radius:0 8px 8px 0}.wbf-stats{display:flex;gap:10px;margin:0 0 10px}.wbf-stats span{font-size:10px;color:#666}.wbf-stats b{display:block;font:normal 16px Georgia,serif;color:#0084b4}' +
          '.wbf-side h6{font-size:12px;margin:10px 0 4px;color:#333}.wbf-side ul{list-style:none;margin:0;padding:0}.wbf-side li{margin:2px 0}.wbf-side li a::before{content:"#"}' +
          '.wbf-foot{text-align:center;font-size:11px;color:#999;margin-top:20px;border-top:1px dashed #d2dada;padding-top:8px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-mlogo', esc(PAGE.site.replace(/\W+/g, '').slice(0, 16))));
        var box = quiet(el('div', 'wbf-box', '<div class="wbf-what"><span>What are you doing?</span><b>140</b></div><textarea aria-label="What are you doing?"></textarea><button type="button">update</button><div class="wbf-latest"><b>Latest:</b> reading ' + esc(clip(PAGE.title, 70)) + ' <i>less than a minute ago</i></div>'));
        var ta = box.querySelector('textarea'), cnt = box.querySelector('.wbf-what b'), latest = box.querySelector('.wbf-latest');
        ta.addEventListener('input', function () { var left = 140 - ta.value.length; cnt.textContent = left; cnt.className = left < 0 ? 'wbf-over' : ''; });
        box.querySelector('button').addEventListener('click', function () { var v = ta.value.trim(); if (!v || v.length > 140) return; latest.textContent = 'Latest: ' + v + ' \u2014 less than 5 seconds ago'; ta.value = ''; cnt.textContent = '140'; });
        T.top.appendChild(box);
        var stats = el('div', 'wbf-stats');
        withVisits(function (v) { stats.innerHTML = '<span><b>' + num(PAGE.links) + '</b>following</span><span><b>' + num(v) + '</b>followers</span><span><b>' + num(PAGE.words) + '</b>updates</span>'; });
        T.side.appendChild(stats);
        var nav = navList('', 10);
        if (nav) { T.side.appendChild(el('h6', '', 'Trending Topics')); T.side.appendChild(nav); }
        T.foot.innerHTML = '&copy; 2009 ' + esc(PAGE.site) + ' \u00b7 About Us \u00b7 Contact \u00b7 Blog \u00b7 Status \u00b7 API \u00b7 Help';
      } },

    // The wiki: anyone can edit, every claim wants a citation.
    { id: 'wiki', name: 'Wiki article', fits: ['reference', 'code'], side: 150, frame: true,
      title: function (t) { return clip(t, 60) + ' - ' + PAGE.site + ', the free reference'; },
      css: function () {
        return 'html{background:#f6f6f6}body{background:#fff;color:#000;font-family:sans-serif;font-size:13px;line-height:1.5;max-width:none;padding:0 18px 40px;margin:38px 0 60px 0;border:1px solid #aaa;border-right:0}' +
          'h1,h2{font-family:sans-serif;font-weight:normal;color:#000;border-bottom:1px solid #aaa;margin:16px 0 8px;padding-bottom:2px}h1{font-size:24px}h2{font-size:19px}h3{font-size:15px;font-weight:bold}h4,h5,h6{font-size:13px}' +
          'h2::after{content:"  [edit]";font-size:11px;color:#002bb8}' +
          'a:link,a:link *{color:#002bb8;text-decoration:none}a:visited,a:visited *{color:#5a3696}a:hover,a:hover *{text-decoration:underline}' +
          'img[data-wbf-pic]{float:right;clear:right;border:1px solid #ccc;background:#f9f9f9;padding:3px;max-width:min(100%,220px);margin:4px 0 10px 14px}' +
          'table{border:1px solid #aaa;border-collapse:collapse;background:#f9f9f9}td,th{border:1px solid #aaa}th{background:#f2f2f2}' +
          'pre,code{background:#f9f9f9;border:1px dashed #2f6fab;font-family:monospace;padding:1px 4px}blockquote{margin:8px 30px}hr{border:0;border-top:1px solid #aaa;height:0;margin:12px 0;background:none}' +
          'button,input[type=submit],input[type=button]{background:#f0f0f0;color:#000;border:1px solid #aaa;font:12px sans-serif;padding:1px 8px}input,textarea,select{background:#fff;color:#000;border:1px solid #aaa;font:12px sans-serif}svg{max-width:16px;max-height:16px}' +
          '.wbf-wtabs{position:absolute;top:-25px;left:10px;display:flex;gap:4px;font-size:12px}.wbf-wtabs span{background:#fff;border:1px solid #aaa;border-bottom:0;padding:3px 10px;color:#002bb8;height:24px;box-sizing:border-box}.wbf-wtabs span:first-child{font-weight:bold;color:#000}.wbf-wtabs span:nth-child(2){color:#ba0000}' +
          '.wbf-top{position:relative}.wbf-wtitle{font:normal 26px sans-serif;border-bottom:1px solid #aaa;padding:10px 0 2px;margin:0 0 2px}.wbf-wsub{font-size:11px;margin:0 0 10px}' +
          '.wbf-wbox{border:1px solid #aaa;background:#fbfbfb;padding:6px 10px;margin:10px 10% 14px;font-size:12px;border-left:10px solid #f28500}' +
          '.wbf-toc{display:inline-block;border:1px solid #aaa;background:#f9f9f9;padding:7px 12px;font-size:12px;margin:0 0 10px}.wbf-toc b{display:block;text-align:center}.wbf-toc ol{margin:4px 0 0;padding-left:1.8em}' +
          '.wbf-side{font-size:11px;top:38px}.wbf-wlogo{width:110px;height:110px;border-radius:50%;border:1px solid #aaa;background:#fff radial-gradient(circle at 35% 30%,#fff,#ddd);margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font:normal 54px "Times New Roman",serif;color:#555}' +
          '.wbf-side h6{font:normal 11px sans-serif;color:#000;margin:8px 0 0;text-transform:lowercase}.wbf-side ul{list-style:square;margin:0 0 6px;padding:5px 5px 5px 20px;border:1px solid #aaa;background:#fff}.wbf-side li{margin:1px 0;color:#002bb8}' +
          '.wbf-foot{clear:both;font-size:11px;color:#333;margin-top:30px;border-top:1px solid #aaa;padding-top:8px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-wtabs', '<span>article</span><span>discussion</span><span>edit this page</span><span>history</span>'));
        var title = el('div', 'wbf-wtitle'); title.textContent = clip(PAGE.title, 80); T.top.appendChild(title);
        T.top.appendChild(el('div', 'wbf-wsub', 'From ' + esc(PAGE.site) + ', the free reference that anyone can edit'));
        T.top.appendChild(el('div', 'wbf-wbox', '<b>This article needs additional citations for verification.</b> Please help improve it by adding reliable references. Unsourced material may be challenged and removed. <i>(' + MONTHS[NOWD.getMonth()] + ' 2009)</i>'));
        if (PAGE.heads.length > 2) {
          var toc = el('div', 'wbf-toc', '<b>Contents</b>'), ol = el('ol');
          PAGE.heads.slice(0, 12).forEach(function (h) { var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = clip(h.t, 70); li.appendChild(a); ol.appendChild(li); });
          toc.appendChild(ol); T.top.appendChild(toc);
        }
        T.side.appendChild(el('div', 'wbf-wlogo', esc(PAGE.site.charAt(0).toUpperCase())));
        var nav = navList('', 12);
        if (nav) { T.side.appendChild(el('h6', '', 'navigation')); T.side.appendChild(nav); }
        T.side.appendChild(el('div', '', '<h6>toolbox</h6><ul><li>What links here</li><li>Related changes</li><li>Printable version</li><li>Permanent link</li><li>Cite this page</li></ul>'));
        withVisits(function (v) { T.foot.innerHTML = 'This page was last modified on ' + NOWD.getDate() + ' ' + MONTHS[NOWD.getMonth()] + ' 2009. This page has been accessed ' + num(v) + ' times.<br>Text is available under a free documentation license. Privacy policy \u00b7 About ' + esc(PAGE.site) + ' \u00b7 Disclaimers'; });
      } },

    // The other 2009: black gloss, reflections, a carousel of covers.
    { id: 'showroom', name: 'Dark showroom', fits: ['media', 'shop', 'app', 'general'],
      title: function () { return PAGE.site; },
      css: function () {
        return 'html{background:#000 linear-gradient(#3a3a3a,#000 360px,#000);background-color:#000}' +
          'body{background:transparent;color:#c8c8c8;font-family:"Lucida Grande","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:13px;line-height:1.6;max-width:820px;padding:0 20px 90px}' +
          'h1,h2,h3{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-weight:bold;letter-spacing:-.5px;text-align:center;background:linear-gradient(#fff 30%,#8a8a8a);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#fff}' +
          'h1{font-size:38px}h2{font-size:28px}h3{font-size:20px}h4,h5,h6{font-size:12px;color:#888;text-transform:uppercase;letter-spacing:1px;text-align:center}' +
          'h1 *,h2 *,h3 *{-webkit-text-fill-color:transparent}p{text-align:center}' +
          'a:link,a:visited,a:link *,a:visited *{color:#4ea5ff;text-decoration:none}a:hover,a:hover *{color:#fff;text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:min(100%,420px);margin:24px auto 90px;border:1px solid #333;-webkit-box-reflect:below 2px linear-gradient(transparent 62%,rgba(255,255,255,.28));box-shadow:0 0 40px rgba(120,170,255,.15)}' +
          'hr{border:0;height:1px;background:linear-gradient(90deg,transparent,#555,transparent);margin:28px 0}ul,ol{list-style:none;padding:0;text-align:center}' +
          'table{border:1px solid #333;border-spacing:0;margin:0 auto;background:#111}td,th{border-bottom:1px solid #2a2a2a;padding:6px 12px}th{color:#fff}' +
          'button,input[type=submit],input[type=button]{background:#1a6fd6 linear-gradient(#5aa7ff 0%,#2a7fe6 50%,#0f62c9 51%,#2a86f0 100%);color:#fff;border:1px solid #0a4aa0;border-radius:14px;padding:5px 18px;font:bold 12px "Lucida Grande",Arial,sans-serif;text-shadow:0 -1px 0 rgba(0,0,0,.5)}' +
          'input,textarea,select{background:#1a1a1a;color:#fff;border:1px solid #555;border-radius:12px;padding:4px 10px;font:12px "Lucida Grande",Arial,sans-serif}svg{max-width:22px;max-height:22px}' +
          'pre,code{background:#161616;border:1px solid #333;color:#9fd0ff;font-family:Monaco,Consolas,monospace;font-size:12px}' +
          '.wbf-top{margin:0 -20px 30px}.wbf-chrome{background:#666 linear-gradient(#8e8e8e 0%,#5c5c5c 50%,#444 51%,#5a5a5a 100%);border-radius:0 0 8px 8px;display:flex;justify-content:center;font-size:12px;box-shadow:0 2px 6px #000;margin:0 20px}' +
          '.wbf-chrome a:link,.wbf-chrome a:visited{color:#fff;text-shadow:0 -1px 0 #222;padding:9px 16px;border-right:1px solid #3a3a3a;border-left:1px solid #7a7a7a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px}.wbf-chrome a:hover{background:rgba(0,0,0,.25);text-decoration:none}' +
          '.wbf-stage{text-align:center;padding:50px 20px 10px}.wbf-stage b{display:block;font:bold 56px "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:-2px;background:linear-gradient(#fff 35%,#777);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;-webkit-box-reflect:below -14px linear-gradient(transparent 55%,rgba(255,255,255,.22))}' +
          '.wbf-stage span{display:block;margin-top:34px;font-size:16px;color:#999}' +
          '.wbf-foot{text-align:center;font-size:11px;color:#666;margin-top:40px;border-top:1px solid #333;padding-top:12px}';
      },
      build: function (T) {
        var nav = navList('wbf-chrome', 6, 'div'); if (nav) T.top.appendChild(nav);
        var stage = el('div', 'wbf-stage'), b = el('b'), s = el('span');
        b.textContent = PAGE.site; s.textContent = clip(PAGE.title, 90) + '. Now available.';
        stage.appendChild(b); stage.appendChild(s); T.top.appendChild(stage);
        T.foot.innerHTML = 'Copyright &copy; 2009 ' + esc(PAGE.site) + '. All rights reserved. \u00b7 Terms of Use \u00b7 Privacy Policy \u00b7 Requires a broadband connection';
      } }
  ]
});

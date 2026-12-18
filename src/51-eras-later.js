// ---- Eras, part 2: social profiles, Web 2.0, flat design, and today -------------------------------

// 2006: your page is a profile, and you decorated it yourself with somebody else's CSS.
era({
  id: 'profile', headhide: true, year: 2006, label: '2006', name: 'Social profile page', tune: 'profile', navhide: true, side: 210, sparkles: true,
  title: function (t) { return PAGE.site + '\u2019s Profile'; },
  css: function () {
    var stars = tiled('<rect width="60" height="60" fill="#000"/><path d="M12 8l2 5 5 0-4 3 2 5-5-3-5 3 2-5-4-3 5 0z" fill="#ff3399"/><circle cx="44" cy="40" r="2" fill="#66ffff"/><circle cx="30" cy="52" r="1" fill="#fff"/><circle cx="52" cy="12" r="1" fill="#fff"/>', 60);
    return 'html,body{background:#000 ' + stars + ' repeat fixed;color:#ffb3dd}' +
      'body{font-family:Verdana,Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;max-width:820px;padding:8px 8px 70px}' +
      'h1,h2,h3{font-family:Verdana,Arial,sans-serif;background:#ff3399;color:#000;padding:3px 6px;font-size:13px;margin:14px 0 6px}h1{font-size:15px}' +
      'h4,h5,h6{font-size:12px;color:#66ffff}' +
      'a:link,a:link *{color:#66ffff;text-decoration:none;font-weight:bold}a:visited,a:visited *{color:#cc99ff}a:hover,a:hover *{color:#fff;text-decoration:underline}' +
      'h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:#000}' +
      'img[data-wbf-pic]{border:3px solid #ff3399;max-width:min(100%,300px);background:#111;padding:2px}' +
      'table{border:2px solid #ff3399;background:rgba(0,0,0,.6)}td,th{border:1px solid #661444}' +
      'hr{border:0;height:2px;background:#ff3399;margin:10px 0}' +
      'button,input[type=submit],input[type=button]{background:#ff3399;color:#000;border:1px solid #fff;font:bold 11px Verdana,sans-serif;padding:2px 8px}' +
      'input,textarea,select{background:#111;color:#fff;border:1px solid #ff3399;font:11px Verdana,sans-serif}' +
      'blockquote{border:1px dashed #66ffff;padding:6px;margin:8px 0}svg{max-width:18px;max-height:18px}' +
      ':is(main,article,[role=main]){background:rgba(0,0,0,.72);border:1px solid #ff3399;padding:8px;margin:8px 0}' +
      '.wbf-net{border:2px solid #ff3399;background:rgba(0,0,0,.75);padding:8px;margin:0 0 8px;font-size:13px;font-weight:bold;color:#fff}' +
      '.wbf-side{font-size:11px}' +
      '.wbf-card{border:2px solid #ff3399;background:rgba(0,0,0,.78);margin:0 0 8px}.wbf-card h6{background:#ff3399;color:#000;margin:0;padding:3px 6px;font-size:11px}.wbf-card>div{padding:6px}' +
      '.wbf-name{font-size:17px;font-weight:bold;color:#fff;margin:0 0 4px}' +
      '.wbf-photo{width:150px;height:150px;border:3px solid #ff3399;background:#222 center/cover no-repeat;display:flex;align-items:center;justify-content:center;font:bold 64px Verdana,sans-serif;color:#ff3399;margin:0 0 6px}' +
      '.wbf-on{color:#66ff66;font-weight:bold}' +
      '.wbf-contact{display:grid;grid-template-columns:1fr 1fr;gap:3px}.wbf-contact span{border:1px solid #66ffff;padding:2px 3px;color:#66ffff;white-space:nowrap;overflow:hidden}' +
      '.wbf-top8{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center}' +
      '.wbf-top8 a:link,.wbf-top8 a:visited{display:block;font-weight:normal;font-size:10px;overflow:hidden;color:#66ffff}' +
      '.wbf-top8 i{display:block;aspect-ratio:1;font:bold 20px/2.1 Verdana,sans-serif;color:#000;font-style:normal;margin:0 0 2px}' +
      '.wbf-song button{margin:4px 0 0}' +
      '.wbf-gb{border:2px solid #ff3399;background:rgba(0,0,0,.78);margin:16px 0;padding:0 0 6px}.wbf-gb-title{background:#ff3399;color:#000;font-weight:bold;padding:3px 6px}' +
      '.wbf-gb-row{border-bottom:1px solid #661444;padding:6px}.wbf-gb-form{padding:6px}.wbf-gb-note{font-size:10px;color:#cc99ff;padding:0 6px}' +
      '.wbf-foot{text-align:center;font-size:10px;margin-top:20px}';
  },
  build: function (T) {
    T.top.appendChild(sprite(270, 8, 3, ART.glitter, 'Glitter'));
    T.top.appendChild(el('div', 'wbf-net', esc(PAGE.site) + ' is in your extended network'));
    var first = doc.querySelector('img[data-wbf-pic]');
    var c = el('div', 'wbf-card', '<h6>' + esc(PAGE.site) + '</h6>');
    var body = el('div', '');
    var photo = el('div', 'wbf-photo', first ? '' : esc(PAGE.site.charAt(0).toUpperCase()));
    if (first && (first.currentSrc || first.src)) photo.style.setProperty('background-image', 'url("' + (first.currentSrc || first.src).replace(/"/g, '%22') + '")', 'important');
    body.appendChild(photo);
    body.appendChild(el('div', 'wbf-name', esc(PAGE.site)));
    body.appendChild(el('div', '', '\u201c' + esc(clip(PAGE.title, 60)) + '\u201d<br><span class="wbf-on wbf-blink">\u25CF Online Now!</span><br>Mood: nostalgic<br>Last Login: ' + (NOWD.getMonth() + 1) + '/' + NOWD.getDate() + '/2006'));
    c.appendChild(body); T.side.appendChild(c);
    T.side.appendChild(el('div', 'wbf-card', '<h6>Contacting ' + esc(PAGE.site) + '</h6><div class="wbf-contact"><span>\u2709 Send Message</span><span>\u2795 Add to Friends</span><span>\u260E Instant Message</span><span>\u2605 Add to Favorites</span><span>\u21AA Forward</span><span>\u2716 Block User</span></div>'));
    var song = el('div', 'wbf-card wbf-song', '<h6>Profile Song</h6><div>\u266B Untitled Demo (2006)<br><button type="button">\u25B6 Play</button></div>');
    var sb = song.querySelector('button');
    function label() { sb.textContent = snd.on ? '\u25A0 Stop' : '\u25B6 Play'; }
    sb.addEventListener('click', function () { if (snd.on) stopMusic(); else playMusic('profile'); label(); if (bar) bar.update(); });
    label(); T.side.appendChild(song);
    if (PAGE.nav.length) {
      var top8 = el('div', 'wbf-card', '<h6>' + esc(PAGE.site) + '\u2019s Top 8</h6>'), grid = el('div', 'wbf-top8');
      var cols = ['#ff3399', '#66ffff', '#ffff66', '#99ff66', '#cc99ff', '#ff9933', '#ff6666', '#66ccff'];
      PAGE.nav.slice(0, 8).forEach(function (n, i) {
        var a = el('a'); a.href = n.h;
        var av = el('i'); av.textContent = n.t.charAt(0).toUpperCase(); av.style.background = cols[i % 8];
        a.appendChild(av); a.appendChild(doc.createTextNode(clip(n.t, 12)));
        grid.appendChild(a);
      });
      top8.appendChild(grid); T.side.appendChild(top8);
    }
    T.foot.appendChild(guestbook({ title: esc(PAGE.site) + '\u2019s Friends Comments', button: 'Post a Comment', msg: 'Leave a comment', sep: ' says: ',
      seeds: [{ n: 'your first friend', m: 'Thanks for the add!' }, { n: 'xo_jess_xo', m: 'omg love ur layout!! where did u get the glitter' }] }));
    T.foot.appendChild(sprite(270, 8, 3, ART.glitter, 'Glitter'));
    T.foot.appendChild(el('div', '', '&copy; 2006 \u00b7 About \u00b7 FAQ \u00b7 Terms \u00b7 Privacy \u00b7 Safety Tips \u00b7 Layout by a friend of a friend'));
  }
});

// 2009: Web 2.0. Glossy buttons, rounded corners, a BETA badge, and everything is a tag.
era({
  id: 'web2', headhide: true, year: 2009, label: '2009', name: 'Web 2.0', tune: 'ambient', navhide: true,
  title: function (t) { return PAGE.site.toLowerCase() + ' (beta)'; },
  css: function () {
    return 'html{background:#bfe3ff linear-gradient(#8fd0ff,#e9f6ff 420px,#e9f6ff) no-repeat;background-color:#e9f6ff}' +
      'body{background:#fff;color:#333;font-family:"Lucida Grande","Lucida Sans Unicode","Helvetica Neue",Arial,sans-serif;font-size:14px;line-height:1.55;max-width:900px;margin:18px auto 80px;padding:0 26px 26px;border:1px solid #9cc7e6;border-radius:12px;box-shadow:0 4px 18px rgba(0,60,120,.25)}' +
      'h1,h2,h3{font-family:"Trebuchet MS","Lucida Grande",Arial,sans-serif;letter-spacing:-.5px}h1{font-size:30px;color:#ff7a00}h2{font-size:23px;color:#3a9c00}h3{font-size:18px;color:#0a7bc4}h4,h5,h6{font-size:14px;color:#666}' +
      'a:link,a:link *{color:#0a7bc4;text-decoration:none}a:visited,a:visited *{color:#6a5acd}a:hover,a:hover *{text-decoration:underline;color:#ff7a00}' +
      'img[data-wbf-pic]{max-width:min(100%,380px);padding:6px 6px 22px;background:#fff;border:1px solid #ccc;box-shadow:2px 3px 8px rgba(0,0,0,.3);transform:rotate(-1.5deg);margin:14px auto}' +
      'img[data-wbf-pic]:nth-of-type(even){transform:rotate(1.5deg)}' +
      'table{border:1px solid #cde;border-radius:6px;border-spacing:0}td,th{border-bottom:1px solid #e3eef7;padding:6px 10px}th{background:linear-gradient(#f6fbff,#dcecf9)}' +
      'hr{border:0;height:1px;background:#d6e6f2;margin:18px 0}' +
      'button,input[type=submit],input[type=button]{background:#6cc417 linear-gradient(#a6e34b,#5bb30e);color:#fff;border:1px solid #4a9a08;border-radius:16px;padding:6px 16px;font:bold 13px "Lucida Grande",Arial,sans-serif;text-shadow:0 -1px 0 rgba(0,0,0,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.2)}' +
      'input,textarea,select{background:#fff;color:#333;border:1px solid #b9d3e6;border-radius:6px;padding:5px 8px;font:13px "Lucida Grande",Arial,sans-serif;box-shadow:inset 0 1px 3px rgba(0,0,0,.12)}' +
      'blockquote{background:#fffbd6;border:1px solid #f0e39a;border-radius:8px;padding:10px 14px;margin:12px 0}' +
      'pre,code{background:#f4f8fb;border:1px solid #dbe7f0;border-radius:4px;font-family:Monaco,Consolas,monospace;font-size:12px;padding:1px 4px}svg{max-width:22px;max-height:22px}' +
      '.wbf-top{margin:0 -26px 18px}' +
      '.wbf-gloss{position:relative;background:#1f8fe0 linear-gradient(#5cb8ff 0%,#2a93e6 50%,#1479c9 51%,#2d9cf0 100%);border-radius:11px 11px 0 0;padding:22px 26px 18px;color:#fff;text-shadow:0 -1px 0 rgba(0,0,0,.35)}' +
      '.wbf-logo{font:bold 34px "Trebuchet MS",Arial,sans-serif;letter-spacing:-1.5px;text-transform:lowercase}.wbf-logo sup{font-size:11px;letter-spacing:0;background:#ff7a00;border-radius:4px;padding:1px 5px;margin-left:6px;text-shadow:none}' +
      '.wbf-tag{font-size:13px;opacity:.92}' +
      '.wbf-beta{position:absolute;right:26px;top:10px;animation:wbfPulse 2s ease-in-out infinite}' +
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
      PAGE.nav.slice(0, 16).forEach(function (n, i) {
        var a = el('a'); a.href = n.h; a.textContent = n.t.toLowerCase();
        a.style.fontSize = (11 + (hash(n.t) % 14)) + 'px';
        cloud.appendChild(a); cloud.appendChild(doc.createTextNode('  '));
      });
      T.foot.appendChild(cloud);
    }
    T.foot.appendChild(el('div', 'wbf-share', '<span>\u2605 favorite</span><span>\u2709 e-mail this</span><span>\u21BB share</span><span>\u25C9 subscribe to feed</span><span>+ add a tag</span>'));
    T.foot.appendChild(el('p', '', '&copy; 2009 ' + esc(PAGE.site) + ' \u00b7 About \u00b7 Blog \u00b7 API \u00b7 Jobs \u00b7 Made with \u2665 and AJAX'));
  }
});

// 2014: flat design. One colour, thin type, a hamburger, and a great deal of scrolling.
era({
  id: 'flat', headhide: true, year: 2014, label: '2014', name: 'Flat design', tune: 'ambient', navhide: true,
  title: function (t) { return PAGE.site + ' \u2014 Simple. Beautiful.'; },
  css: function () {
    return 'html{background:#fff}body{background:#fff;color:#5b6770;font-family:"Helvetica Neue","Open Sans","Segoe UI",Helvetica,Arial,sans-serif;font-weight:300;font-size:18px;line-height:1.75;max-width:720px;padding:0 24px 0}' +
      'h1,h2,h3{font-weight:200;color:#2c3e50;letter-spacing:-.5px;text-align:center}h1{font-size:44px}h2{font-size:34px}h3{font-size:25px}h4,h5,h6{font-size:13px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#1abc9c;text-align:center}' +
      'b,strong{font-weight:500;color:#2c3e50}' +
      'a:link,a:visited,a:link *,a:visited *{color:#1abc9c;text-decoration:none}a:hover,a:hover *{color:#16a085}' +
      'img[data-wbf-pic]{max-width:100%;margin:36px auto}' +
      'table{border:0;border-spacing:0;margin:24px auto}td,th{border-bottom:1px solid #ecf0f1;padding:12px 18px}th{font-weight:500;color:#2c3e50;text-transform:uppercase;font-size:12px;letter-spacing:2px}' +
      'hr{border:0;height:1px;background:#ecf0f1;margin:56px auto;width:80px}' +
      'button,input[type=submit],input[type=button]{background:#1abc9c;color:#fff;border:0;border-radius:3px;padding:12px 28px;font:600 12px "Helvetica Neue",Arial,sans-serif;letter-spacing:2px;text-transform:uppercase}' +
      'input,textarea,select{background:#fff;color:#2c3e50;border:2px solid #dfe6e9;border-radius:3px;padding:10px 12px;font:300 15px "Helvetica Neue",Arial,sans-serif}' +
      'blockquote{border-left:4px solid #1abc9c;padding-left:22px;font-size:22px;font-weight:200;color:#2c3e50;margin:32px 0}' +
      'pre,code{background:#ecf0f1;border-radius:3px;font-family:Menlo,Consolas,monospace;font-size:14px;padding:2px 6px}svg{max-width:28px;max-height:28px}' +
      ':is(section,article){margin:48px 0}' +
      '.wbf-top{margin:0 calc(50% - 50vw) 64px}' +
      '.wbf-hero{background:#1abc9c;color:#fff;text-align:center;padding:26px 24px 84px;min-height:78vh;display:flex;flex-direction:column}' +
      '.wbf-hbar{display:flex;justify-content:space-between;align-items:center;font-size:13px;letter-spacing:3px;text-transform:uppercase;font-weight:500}' +
      '.wbf-burger{background:none;border:0;color:#fff;font-size:26px;line-height:1;padding:4px 8px;cursor:pointer;letter-spacing:0}' +
      '.wbf-hmid{margin:auto 0}.wbf-hmid b{display:block;font-weight:100;font-size:min(72px,11vw);line-height:1.05;color:#fff;letter-spacing:-2px}' +
      '.wbf-hmid span{display:block;font-size:20px;font-weight:300;margin:18px auto 34px;max-width:560px;opacity:.95}' +
      '.wbf-ghost:link,.wbf-ghost:visited{display:inline-block;border:2px solid #fff;border-radius:3px;color:#fff;padding:13px 34px;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase}' +
      '.wbf-ghost:hover{background:#fff;color:#1abc9c}' +
      '.wbf-drawer{background:#2c3e50;text-align:center;padding:26px;display:none;font-size:14px;letter-spacing:2px;text-transform:uppercase;line-height:2.6}.wbf-drawer.wbf-open{display:block}' +
      '.wbf-drawer a:link,.wbf-drawer a:visited{color:#ecf0f1;margin:0 14px;white-space:nowrap}.wbf-drawer a:hover{color:#1abc9c}' +
      '.wbf-foot{margin:96px calc(50% - 50vw) 0;background:#2c3e50;color:#95a5a6;text-align:center;padding:56px 24px 110px;font-size:13px;letter-spacing:2px;text-transform:uppercase}' +
      '.wbf-dots span{display:inline-block;width:44px;height:44px;line-height:44px;border-radius:50%;background:#34495e;color:#ecf0f1;margin:0 6px 22px;letter-spacing:0;box-shadow:3px 3px 0 #1f2d3a}';
  },
  build: function (T) {
    var hero = el('div', 'wbf-hero', '<div class="wbf-hbar"><button type="button" class="wbf-burger" aria-label="Menu" aria-expanded="false">\u2630</button><span>' + esc(PAGE.site) + '</span><span>&nbsp;</span></div>' +
      '<div class="wbf-hmid"><b>' + esc(PAGE.site) + '</b><span>' + esc(clip(PAGE.title, 90)) + '</span><a class="wbf-ghost" href="#wbf-start">Learn more</a></div>');
    var drawer = navList('wbf-drawer', 12, 'div');
    T.top.appendChild(hero);
    if (drawer) T.top.appendChild(drawer);
    var anchor = el('div', ''); anchor.id = 'wbf-start'; T.top.appendChild(anchor);
    var burger = hero.querySelector('.wbf-burger');
    burger.addEventListener('click', function () {
      if (!drawer) return;
      var open = drawer.classList.toggle('wbf-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    hero.querySelector('.wbf-ghost').addEventListener('click', function (e) { e.preventDefault(); anchor.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
    T.foot.innerHTML = '<div class="wbf-dots"><span>\u2665</span><span>\u2197</span><span>\u2709</span><span>\u2302</span></div>&copy; 2014 ' + esc(PAGE.site) + '<br>Made with love in a co-working space';
  }
});

// Now: the page as its authors shipped it. The dial stays so you can leave again.
era({
  id: 'now', year: NOWD.getFullYear(), label: 'NOW', name: 'The present',
  css: function () { return ''; }, build: function () {}
});

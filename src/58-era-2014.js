// ---- 2014: the phone has won. Flat colour, big type, and one design for every screen. ---------------

// One colour to hang a 2014 style on: the site's own, if it has one that works.
function brandColour(fallback) { return PAGE.accent || fallback; }
var FLAT_FORMS = 'pre,code{background:#eceff1;border-radius:3px;font-family:Menlo,Consolas,monospace;font-size:.85em;padding:2px 6px}svg{max-width:28px;max-height:28px}';

era({
  id: 'flat', year: 2014, label: '2014', name: 'Flat design', tune: 'ambient', navhide: true, headhide: true,
  styles: [
    // The landing page: a full-screen block of colour, a thin headline, a ghost button, a hamburger.
    { id: 'hero', name: 'Landing page', fits: ['corporate', 'personal', 'shop', 'general'],
      title: function () { return PAGE.site + ' \u2014 Simple. Beautiful.'; },
      css: function () {
        var c = brandColour('#1abc9c'), ink = inkOn(c);
        return 'html{background:#fff}body{background:#fff;color:#5b6770;font-family:"Helvetica Neue","Open Sans","Segoe UI",Helvetica,Arial,sans-serif;font-weight:300;font-size:18px;line-height:1.75;max-width:720px;padding:0 24px 0}' +
          'h1,h2,h3{font-weight:200;color:#2c3e50;letter-spacing:-.5px;text-align:center}h1{font-size:44px}h2{font-size:34px}h3{font-size:25px}h4,h5,h6{font-size:13px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:' + c + ';text-align:center}' +
          'b,strong{font-weight:500;color:#2c3e50}a:link,a:visited,a:link *,a:visited *{color:' + c + ';text-decoration:none}a:hover,a:hover *{text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:100%;margin:36px auto}table{border:0;border-spacing:0;margin:24px auto}td,th{border-bottom:1px solid #ecf0f1;padding:12px 18px}th{font-weight:500;color:#2c3e50;text-transform:uppercase;font-size:12px;letter-spacing:2px}' +
          'hr{border:0;height:1px;background:#ecf0f1;margin:56px auto;width:80px}' +
          'button,input[type=submit],input[type=button]{background:' + c + ';color:' + ink + ';border:0;border-radius:3px;padding:12px 28px;font:600 12px "Helvetica Neue",Arial,sans-serif;letter-spacing:2px;text-transform:uppercase}' +
          'input,textarea,select{background:#fff;color:#2c3e50;border:2px solid #dfe6e9;border-radius:3px;padding:10px 12px;font:300 15px "Helvetica Neue",Arial,sans-serif}' +
          'blockquote{border-left:4px solid ' + c + ';padding-left:22px;font-size:22px;font-weight:200;color:#2c3e50;margin:32px 0}' + FLAT_FORMS + ':is(section,article){margin:48px 0}' +
          '.wbf-top{margin:0 calc(50% - 50vw) 64px}.wbf-hero{background:' + c + ';color:' + ink + ';text-align:center;padding:26px 24px 84px;min-height:78vh;display:flex;flex-direction:column}' +
          '.wbf-hbar{display:flex;justify-content:space-between;align-items:center;font-size:13px;letter-spacing:3px;text-transform:uppercase;font-weight:500}' +
          '.wbf-burger{background:none;border:0;color:' + ink + ';font-size:26px;line-height:1;padding:4px 8px;cursor:pointer;letter-spacing:0}' +
          '.wbf-hmid{margin:auto 0}.wbf-hmid b{display:block;font-weight:100;font-size:min(72px,11vw);line-height:1.05;color:' + ink + ';letter-spacing:-2px}' +
          '.wbf-hmid span{display:block;font-size:20px;font-weight:300;margin:18px auto 34px;max-width:560px;opacity:.95}' +
          '.wbf-ghost:link,.wbf-ghost:visited{display:inline-block;border:2px solid ' + ink + ';border-radius:3px;color:' + ink + ';padding:13px 34px;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase}' +
          '.wbf-ghost:hover{background:' + ink + ';color:' + c + ';text-decoration:none}' +
          '.wbf-drawer{background:#2c3e50;text-align:center;padding:26px;display:none;font-size:14px;letter-spacing:2px;text-transform:uppercase;line-height:2.6}.wbf-drawer.wbf-open{display:block}' +
          '.wbf-drawer a:link,.wbf-drawer a:visited{color:#ecf0f1;margin:0 14px;white-space:nowrap}' +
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
        burger.addEventListener('click', function () { if (!drawer) return; burger.setAttribute('aria-expanded', drawer.classList.toggle('wbf-open') ? 'true' : 'false'); });
        hero.querySelector('.wbf-ghost').addEventListener('click', function (e) { e.preventDefault(); anchor.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
        T.foot.innerHTML = '<div class="wbf-dots"><span>\u2665</span><span>\u2197</span><span>\u2709</span><span>\u2302</span></div>&copy; 2014 ' + esc(PAGE.site) + '<br>Made with love in a co-working space';
      } },

    // Paper and ink: an app bar, cards with shadows, and a round button floating in the corner.
    { id: 'cards', name: 'Paper cards', fits: ['app', 'code', 'social', 'general'],
      title: function () { return PAGE.site; },
      css: function () {
        var c = brandColour('#3f51b5'), ink = inkOn(c);
        return 'html{background:#eceff1}body{background:#eceff1;color:rgba(0,0,0,.74);font-family:Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif;font-size:14px;line-height:1.5;max-width:640px;padding:0 16px 110px}' +
          'h1,h2,h3{font-family:Roboto,"Helvetica Neue",Arial,sans-serif;font-weight:400;color:rgba(0,0,0,.87)}h1{font-size:24px}h2{font-size:20px;font-weight:500}h3{font-size:16px;font-weight:500}h4,h5,h6{font-size:14px;font-weight:500;color:rgba(0,0,0,.54)}' +
          ':is(article,section,main>div,li:has(h2,h3,[data-wbf-h])){background:#fff;border-radius:2px;box-shadow:0 1px 3px rgba(0,0,0,.24),0 1px 2px rgba(0,0,0,.16);padding:16px;margin:8px 0}:is(article,section) :is(article,section){box-shadow:none;padding:0}' +
          'a:link,a:visited,a:link *,a:visited *{color:' + c + ';text-decoration:none}a:hover,a:hover *{text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:100%;margin:8px 0}hr{border:0;height:1px;background:rgba(0,0,0,.12);margin:16px 0}table{border:0;border-spacing:0;background:#fff}td,th{border-bottom:1px solid rgba(0,0,0,.12);padding:12px 16px}th{font-weight:500;color:rgba(0,0,0,.54);font-size:12px}' +
          'button,input[type=submit],input[type=button]{background:transparent;color:' + c + ';border:0;border-radius:2px;padding:8px 14px;font:500 14px Roboto,Arial,sans-serif;text-transform:uppercase;letter-spacing:.5px}' +
          'input,textarea,select{background:transparent;color:rgba(0,0,0,.87);border:0;border-bottom:1px solid rgba(0,0,0,.42);padding:6px 0;font:16px Roboto,Arial,sans-serif}blockquote{border-left:3px solid ' + c + ';padding-left:14px;color:rgba(0,0,0,.6)}' + FLAT_FORMS +
          '.wbf-top{margin:0 calc(50% - 50vw) 16px}.wbf-appbar{background:' + c + ';color:' + ink + ';box-shadow:0 2px 5px rgba(0,0,0,.26);padding:0 16px;height:56px;display:flex;align-items:center;gap:24px;font:500 20px Roboto,"Helvetica Neue",Arial,sans-serif;position:sticky;top:0}' +
          '.wbf-appbar button{background:none;border:0;color:' + ink + ';font-size:22px;padding:4px;cursor:pointer}.wbf-appbar span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
          '.wbf-tabs{background:' + c + ';display:flex;overflow:hidden;padding:0 8px;box-shadow:0 2px 5px rgba(0,0,0,.26)}.wbf-tabs a:link,.wbf-tabs a:visited{color:' + ink + ';opacity:.75;font:500 14px Roboto,Arial,sans-serif;text-transform:uppercase;padding:14px 14px 12px;white-space:nowrap;border-bottom:2px solid transparent}' +
          '.wbf-tabs a:first-child{opacity:1;border-bottom-color:' + ink + '}.wbf-tabs a:hover{opacity:1;text-decoration:none}' +
          '.wbf-fab{position:fixed;right:24px;bottom:76px;width:56px;height:56px;border-radius:50%;background:#ff4081;color:#fff;font:300 30px/56px Roboto,Arial,sans-serif;text-align:center;box-shadow:0 6px 10px rgba(0,0,0,.3);border:0;cursor:pointer;z-index:10;padding:0}' +
          '.wbf-snack{position:fixed;left:24px;bottom:76px;background:#323232;color:#fff;border-radius:2px;padding:14px 24px;font:14px Roboto,Arial,sans-serif;box-shadow:0 3px 5px rgba(0,0,0,.3);z-index:10}.wbf-snack b{color:#ff4081;margin-left:24px;text-transform:uppercase;font-weight:500}' +
          '.wbf-foot{text-align:center;color:rgba(0,0,0,.38);font-size:12px;margin-top:32px}';
      },
      build: function (T) {
        var barEl = el('div', 'wbf-appbar', '<button type="button" aria-label="Menu">\u2630</button><span>' + esc(PAGE.site) + '</span><button type="button" aria-label="Search">\u2315</button><button type="button" aria-label="More">\u22EE</button>');
        T.top.appendChild(barEl);
        var tabs = navList('wbf-tabs', 6, 'div'); if (tabs) T.top.appendChild(tabs);
        var fab = el('button', 'wbf-fab', '+'); fab.type = 'button'; fab.setAttribute('aria-label', 'Add');
        fab.addEventListener('click', function () {
          var old = T.foot.querySelector('.wbf-snack'); if (old) old.remove();
          var s = el('div', 'wbf-snack', 'Added to your reading list <b>Undo</b>'); T.foot.appendChild(s);
          setTimeout(function () { if (s.parentNode) s.remove(); }, 3000);
        });
        T.foot.appendChild(fab);
        T.foot.appendChild(el('div', '', '&copy; 2014 ' + esc(PAGE.site) + ' \u00b7 Also available as an app for your phone'));
      } },

    // The long read: one narrow column of big serif type, a full-width title, minutes to read.
    { id: 'longread', name: 'Long read', fits: ['news', 'reference', 'media', 'general'],
      title: function (t) { return clip(t, 70) + ' \u2014 ' + PAGE.site; },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:rgba(0,0,0,.8);font-family:Georgia,Cambria,"Times New Roman",Times,serif;font-size:21px;line-height:1.58;max-width:700px;padding:0 20px 120px;letter-spacing:-.003em}' +
          'h1,h2,h3{font-family:"Helvetica Neue","Lucida Grande",Helvetica,Arial,sans-serif;font-weight:700;color:rgba(0,0,0,.84);letter-spacing:-.022em;line-height:1.15}h1{font-size:40px;margin-top:56px}h2{font-size:32px;margin-top:56px}h3{font-size:24px;margin-top:38px}' +
          'h4,h5,h6{font:400 15px "Helvetica Neue",Arial,sans-serif;color:rgba(0,0,0,.44)}p{margin:29px 0 0}' +
          'a:link,a:visited{color:inherit;text-decoration:underline;text-decoration-color:rgba(0,0,0,.4);text-underline-offset:2px}h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{text-decoration:none}' +
          'img[data-wbf-pic]{max-width:none;width:min(1000px,96vw);margin:44px 0 10px 50%;transform:translateX(-50%)}figcaption{font:14px "Helvetica Neue",Arial,sans-serif;color:rgba(0,0,0,.5);text-align:center}' +
          'blockquote{font-style:italic;font-size:30px;line-height:1.48;color:rgba(0,0,0,.44);padding-left:50px;margin:44px 0;border:0}hr{border:0;height:auto;margin:52px 0;text-align:center;background:none}hr::before{content:"\\00B7  \\00B7  \\00B7";font-size:28px;letter-spacing:.6em;color:rgba(0,0,0,.68)}' +
          'ul,ol{padding-left:30px}li{margin:14px 0}table{border:0;border-spacing:0;font:15px "Helvetica Neue",Arial,sans-serif}td,th{border-bottom:1px solid rgba(0,0,0,.1);padding:10px 14px}' +
          'button,input[type=submit],input[type=button]{background:#fff;color:#02b875;border:1px solid #02b875;border-radius:999px;padding:8px 18px;font:15px "Helvetica Neue",Arial,sans-serif}' +
          'input,textarea,select{background:#fff;color:rgba(0,0,0,.8);border:0;border-bottom:1px solid rgba(0,0,0,.2);font:16px "Helvetica Neue",Arial,sans-serif;padding:6px 0}' + FLAT_FORMS +
          '.wbf-top{margin:0 calc(50% - 50vw) 20px;font-family:"Helvetica Neue","Lucida Grande",Arial,sans-serif;letter-spacing:0}.wbf-lbar{display:flex;justify-content:space-between;align-items:center;padding:14px 24px;font-size:15px;color:rgba(0,0,0,.6);border-bottom:1px solid rgba(0,0,0,.08);position:sticky;top:0;background:rgba(255,255,255,.97)}' +
          '.wbf-lbar b{font:700 22px Georgia,serif;color:#000;letter-spacing:-.5px}.wbf-lbar span b{font:15px "Helvetica Neue",Arial,sans-serif;color:#02b875;border:1px solid #02b875;border-radius:999px;padding:5px 14px;margin-left:14px;letter-spacing:0}' +
          '.wbf-prog{position:absolute;left:0;bottom:-2px;height:2px;background:#02b875;width:0}' +
          '.wbf-cover{min-height:62vh;display:flex;flex-direction:column;justify-content:flex-end;padding:40px max(20px,calc(50vw - 350px)) 44px;background:#222 center/cover no-repeat;color:#fff;position:relative}.wbf-cover::before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 20%,rgba(0,0,0,.72))}' +
          '.wbf-cover>*{position:relative}.wbf-cover b{font:700 min(60px,9vw)/1.05 "Helvetica Neue","Lucida Grande",Arial,sans-serif;letter-spacing:-.03em}.wbf-cover span{font-size:16px;margin-top:18px;opacity:.9}' +
          '.wbf-by{display:flex;align-items:center;gap:12px;font:15px "Helvetica Neue",Arial,sans-serif;color:rgba(0,0,0,.5);margin:28px auto 0;max-width:700px;padding:0 20px}.wbf-by i{width:44px;height:44px;border-radius:50%;background:#ddd;font:700 20px/44px "Helvetica Neue",Arial,sans-serif;color:#fff;text-align:center;font-style:normal}.wbf-by b{color:rgba(0,0,0,.8);font-weight:500}' +
          '.wbf-foot{font:15px "Helvetica Neue",Arial,sans-serif;letter-spacing:0;color:rgba(0,0,0,.5);margin-top:70px;border-top:1px solid rgba(0,0,0,.1);padding-top:22px}.wbf-rec{display:inline-block;border:1px solid #02b875;color:#02b875;border-radius:999px;padding:7px 18px;margin-right:10px;cursor:pointer;background:#fff;font:15px "Helvetica Neue",Arial,sans-serif}.wbf-rec.wbf-done{background:#02b875;color:#fff}' +
          '.wbf-ltags{margin-top:18px;line-height:2.4;display:block}.wbf-ltags a:link,.wbf-ltags a:visited{background:rgba(0,0,0,.05);border-radius:3px;padding:5px 10px;margin-right:6px;font-size:14px;text-decoration:none;white-space:nowrap}';
      },
      build: function (T) {
        var mins = Math.max(1, Math.round(PAGE.words / 265));
        var lb = el('div', 'wbf-lbar', '<b>' + esc(PAGE.site.charAt(0).toUpperCase()) + '</b><span>' + esc(PAGE.site) + '<b>Follow</b></span><i class="wbf-prog"></i>');
        T.top.appendChild(lb);
        var cover = el('div', 'wbf-cover'), first = doc.querySelector('img[data-wbf-pic]'), b = el('b'), s = el('span');
        if (first && (first.currentSrc || first.src)) cover.style.setProperty('background-image', 'url("' + (first.currentSrc || first.src).replace(/"/g, '%22') + '")', 'important');
        else cover.style.setProperty('background', 'linear-gradient(135deg,hsl(' + PAGE.hue + ',45%,32%),hsl(' + ((PAGE.hue + 50) % 360) + ',50%,18%))', 'important');
        b.textContent = clip(PAGE.title, 90); s.textContent = 'Scroll down \u2193';
        cover.appendChild(b); cover.appendChild(s); T.top.appendChild(cover);
        T.top.appendChild(el('div', 'wbf-by', '<i style="background:hsl(' + PAGE.hue + ',45%,45%)">' + esc(PAGE.site.charAt(0).toUpperCase()) + '</i><span><b>' + esc(PAGE.site) + '</b><br>' + MONTHS[NOWD.getMonth()].slice(0, 3) + ' ' + NOWD.getDate() + ', 2014 \u00b7 ' + mins + ' min read</span>'));
        var prog = lb.querySelector('.wbf-prog');
        function onScroll() { var max = doc.documentElement.scrollHeight - w.innerHeight; prog.style.setProperty('width', (max > 0 ? Math.min(100, w.scrollY / max * 100) : 0) + '%', 'important'); }
        w.addEventListener('scroll', onScroll, { passive: true }); eraCleanups.push(function () { w.removeEventListener('scroll', onScroll); });
        var rec = el('button', 'wbf-rec', '\u2661 Recommend'); rec.type = 'button';
        var n = 40 + hash(PAGE.title) % 900;
        rec.addEventListener('click', function () { var on = rec.classList.toggle('wbf-done'); rec.textContent = (on ? '\u2665 ' : '\u2661 ') + 'Recommend' + (on ? 'ed \u00b7 ' + (n + 1) : ''); });
        T.foot.appendChild(rec); T.foot.appendChild(doc.createTextNode(n + ' people recommended this'));
        var tags = navList('wbf-ltags', 8, 'div'); if (tags) T.foot.appendChild(tags);
      } },

    // The start screen: flat tiles in bright colours, thin white type, everything a square.
    { id: 'tiles', name: 'Start-screen tiles', fits: ['media', 'social', 'shop'],
      title: function () { return PAGE.site; },
      css: function () {
        var bg = 'hsl(' + PAGE.hue + ',55%,16%)';
        return 'html{background:' + bg + '}body{background:' + bg + ';color:#fff;font-family:"Segoe UI","Segoe WP","Helvetica Neue",Arial,sans-serif;font-weight:300;font-size:15px;line-height:1.5;max-width:900px;padding:0 28px 120px}' +
          'h1,h2,h3{font-family:"Segoe UI Light","Segoe UI","Helvetica Neue",Arial,sans-serif;font-weight:200;color:#fff;letter-spacing:-.5px}h1{font-size:42px}h2{font-size:30px}h3{font-size:22px}h4,h5,h6{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:rgba(255,255,255,.7)}' +
          'a:link,a:visited,a:link *,a:visited *{color:#fff;text-decoration:none}a:hover,a:hover *{text-decoration:underline}p{color:rgba(255,255,255,.82)}' +
          'img[data-wbf-pic]{max-width:min(100%,420px);margin:12px 0;border:0}hr{border:0;height:1px;background:rgba(255,255,255,.25);margin:24px 0}ul,ol{list-style:none;padding:0}' +
          'table{border:0;border-spacing:0}td,th{border-bottom:1px solid rgba(255,255,255,.2);padding:8px 14px}' +
          'button,input[type=submit],input[type=button]{background:transparent;color:#fff;border:2px solid #fff;border-radius:0;padding:6px 18px;font:600 13px "Segoe UI",Arial,sans-serif}' +
          'input,textarea,select{background:#fff;color:#000;border:2px solid #fff;font:15px "Segoe UI",Arial,sans-serif;padding:5px 8px}pre,code{background:rgba(0,0,0,.3);font-family:Consolas,Menlo,monospace;font-size:13px;padding:2px 6px}svg{max-width:28px;max-height:28px}' +
          '.wbf-top{padding:46px 0 10px}.wbf-start{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:28px}.wbf-start b{font:200 54px/1 "Segoe UI Light","Segoe UI","Helvetica Neue",Arial,sans-serif}.wbf-start span{text-align:right;font-size:20px;font-weight:300}.wbf-start small{display:block;font-size:12px;opacity:.7}' +
          '.wbf-tiles{display:grid;grid-template-columns:repeat(auto-fill,120px);grid-auto-rows:120px;grid-auto-flow:dense;gap:8px;margin-bottom:40px}' +
          '.wbf-tiles a:link,.wbf-tiles a:visited{position:relative;padding:10px;font-size:13px;font-weight:400;overflow:hidden;display:flex;align-items:flex-end;line-height:1.2;transition:transform .1s}.wbf-tiles a:hover{text-decoration:none;outline:3px solid rgba(255,255,255,.5)}.wbf-tiles a:active{transform:scale(.96)}' +
          '.wbf-tiles a.wbf-wide{grid-column:span 2}.wbf-tiles a.wbf-big{grid-column:span 2;grid-row:span 2;font-size:19px;font-weight:300;background-size:cover;background-position:center}' +
          '.wbf-tiles a i{position:absolute;left:10px;top:6px;font:200 44px/1 "Segoe UI Light","Segoe UI",Arial,sans-serif;font-style:normal;opacity:.95}.wbf-tiles a.wbf-big span{background:rgba(0,0,0,.45);margin:-10px;padding:10px;width:calc(100% + 20px)}' +
          '.wbf-grp{font:300 20px "Segoe UI",Arial,sans-serif;margin:0 0 10px;opacity:.9}.wbf-foot{font-size:12px;color:rgba(255,255,255,.55);margin-top:40px}';
      },
      build: function (T) {
        var d = new Date();
        T.top.appendChild(el('div', 'wbf-start', '<b>Start</b><span>' + esc(PAGE.site) + '<small>' + DAYS[d.getDay()] + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) + '</small></span>'));
        var cols = ['#00aba9', '#2d89ef', '#9f00a7', '#da532c', '#00a300', '#e3a21a', '#b91d47', '#603cba', '#1e7145', '#ee1111'];
        var tiles = el('div', 'wbf-tiles'), first = doc.querySelector('img[data-wbf-pic]');
        PAGE.heads.slice(0, 3).forEach(function (h, i) {
          var a = el(h.h ? 'a' : 'a', i === 0 ? 'wbf-big' : 'wbf-wide'); if (h.h) a.href = h.h; else a.href = '#';
          a.style.background = cols[(hash(h.t) + i) % 10];
          if (i === 0 && first && (first.currentSrc || first.src)) a.style.setProperty('background-image', 'url("' + (first.currentSrc || first.src).replace(/"/g, '%22') + '")', 'important');
          var s = el('span'); s.textContent = clip(h.t, i === 0 ? 90 : 60); a.appendChild(s); tiles.appendChild(a);
        });
        PAGE.nav.slice(0, 12).forEach(function (n, i) {
          var a = el('a', hash(n.t) % 5 === 0 ? 'wbf-wide' : ''); a.href = n.h; a.style.background = cols[(hash(n.t) + i) % 10];
          var ic = el('i'); ic.textContent = n.t.charAt(0).toUpperCase(); a.appendChild(ic);
          var s = el('span'); s.textContent = clip(n.t, 26); a.appendChild(s); tiles.appendChild(a);
        });
        T.top.appendChild(tiles);
        T.top.appendChild(el('div', 'wbf-grp', 'Everything on this page \u2193'));
        T.foot.innerHTML = '&copy; 2014 ' + esc(PAGE.site) + ' \u00b7 Pin this site to your start screen';
      } }
  ]
});

// Now: the page as its authors shipped it. The dial stays so you can leave again.
era({
  id: 'now', year: NOWD.getFullYear(), label: 'NOW', name: 'The present',
  styles: [{ id: 'asis', name: 'As shipped', css: function () { return ''; }, build: function () {} }]
});

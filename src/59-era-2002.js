// ---- 2002: the dot-com years. Small type, many boxes, and a banner ad that wants a word with you. --

var Y2K_FORMS = 'button,input[type=submit],input[type=button]{background:#ddd;color:#000;border:2px outset #eee;padding:0 6px;font:11px Arial,sans-serif}' +
  'input,textarea,select{background:#fff;color:#000;border:1px solid #666;font:11px Arial,sans-serif;padding:1px}iframe{display:none}svg{max-width:20px;max-height:20px}';
function bannerAd(box) {
  var ad = el('div', 'wbf-ad');
  ad.appendChild(sprite(234, 30, 2, ART.banner, 'Banner advertisement'));
  ad.appendChild(el('small', '', 'ADVERTISEMENT'));
  box.appendChild(ad);
}
function findBox(html, sel) {
  var s = el('div', '', html);
  s.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var q = s.querySelector(sel || 'input').value; if (q && w.find) w.find(q); });
  return quiet(s);
}

era({
  id: 'portal', year: 2002, label: '2002', name: 'The dot-com web', tune: 'midnight', navhide: true, headhide: true, noembed: true, dialup: true,
  styles: [
    // The news portal: three columns, section list, navy headlines, boxed modules.
    { id: 'news', name: 'News portal', fits: ['news', 'general'], side: 150,
      title: function () { return PAGE.site + ' - Home'; },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;max-width:770px;padding:6px 6px 40px}' +
          'h1,h2,h3{font-family:"Times New Roman",Times,serif;color:#000066}h1{font-size:22px}h2{font-size:17px}h3{font-size:15px}h4,h5,h6{font-size:12px;color:#cc0000;text-transform:uppercase}' +
          'h1 a:link,h2 a:link,h3 a:link{text-decoration:underline}p{font-family:"Times New Roman",Times,serif;font-size:14px}' +
          'a:link,a:link *{color:#000066;text-decoration:underline}a:visited,a:visited *{color:#666699}a:hover,a:hover *{color:#cc0000}' +
          'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,220px);float:right;margin:2px 0 6px 10px}' +
          'ul{padding-left:1.3em}li{font-size:11px}table{border:1px solid #999;border-spacing:0}td,th{border:1px solid #ccc;font-size:11px}th{background:#ccc}' +
          'hr{border:0;border-top:1px solid #999;height:0;margin:8px 0;background:none;clear:both}:is(article,section){clear:both}' + Y2K_FORMS +
          '.wbf-ad{text-align:center;margin:0 0 6px}.wbf-ad small{display:block;font-size:9px;color:#666}' +
          '.wbf-brand{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid #000;padding:2px 0 4px}' +
          '.wbf-brand b{font:bold 28px "Times New Roman",Times,serif}.wbf-brand span{font-size:10px}' +
          '.wbf-tabs{background:#000066;padding:3px 4px 0;margin:0;font-size:11px;line-height:1.9;display:block}' +
          '.wbf-tabs a:link,.wbf-tabs a:visited{background:#99aacc;color:#000;font-weight:bold;text-decoration:none;padding:3px 7px;margin-right:2px;white-space:nowrap}.wbf-tabs a:first-child{background:#fff}' +
          '.wbf-sub{background:#ccd6e6;font-size:10px;padding:3px 6px;margin:0 0 8px;display:flex;justify-content:space-between}' +
          '.wbf-mod{border:1px solid #666;margin:0 0 8px;background:#fff}.wbf-mod h6{background:#666;color:#fff;font:bold 10px Arial,sans-serif;letter-spacing:1px;padding:2px 4px;margin:0;text-transform:uppercase}' +
          '.wbf-mod ul{list-style:none;margin:0;padding:3px 4px}.wbf-mod li{margin:1px 0;font-size:11px}.wbf-mod div{padding:4px;font-size:11px}' +
          '.wbf-pollbar{display:block;height:8px;background:#000066;margin:1px 0 4px}' +
          '.wbf-foot{clear:both;border-top:1px solid #000;margin-top:20px;padding-top:6px;font-size:10px;text-align:center;color:#333}';
      },
      build: function (T) {
        bannerAd(T.top);
        T.top.appendChild(el('div', 'wbf-brand', '<b>' + esc(PAGE.site) + '</b><span>UPDATED ' + dateIn(2002).toUpperCase() + ' &nbsp;|&nbsp; <u>Personalize Your Weather</u></span>'));
        var tabs = navList('wbf-tabs', 7, 'div');
        if (tabs && /^home$/i.test(PAGE.nav[0].t)) T.top.appendChild(tabs);
        else if (tabs) { var home = el('a'); home.href = w.location.origin + '/'; home.textContent = 'Home'; tabs.insertBefore(doc.createTextNode(' '), tabs.firstChild); tabs.insertBefore(home, tabs.firstChild); T.top.appendChild(tabs); }
        T.top.appendChild(el('div', 'wbf-sub', '<span><u>Make this your home page</u> | <u>Free E-mail</u> | <u>Site Map</u> | <u>Help</u></span><span>Welcome, Guest [<u>Sign In</u>]</span>'));
        var nav = navList('', 14);
        if (nav) { var m = el('div', 'wbf-mod', '<h6>Sections</h6>'); m.appendChild(nav); T.side.appendChild(m); }
        var s = findBox('<h6>Search</h6><div><form><input type="text" size="12" aria-label="Find on this page"> <input type="submit" value="Go"></form></div>'); s.className = 'wbf-mod';
        T.side.appendChild(s);
        var poll = el('div', 'wbf-mod', '<h6>Today\u2019s Poll</h6><div>Is the Internet a fad?<br><label><input type="radio" name="wbfpoll"> Yes</label><br><label><input type="radio" name="wbfpoll"> No</label><br><button type="button">Vote</button></div>');
        poll.querySelector('button').addEventListener('click', function () {
          poll.lastChild.innerHTML = 'Is the Internet a fad?<br>Yes 38%<span class="wbf-pollbar" style="width:38%"></span>No 62%<span class="wbf-pollbar" style="width:62%"></span><small>Not a scientific poll.</small>';
        });
        T.side.appendChild(poll);
        var v = el('div', 'wbf-mod', '<h6>Visitors</h6>'), vd = el('div', '');
        vd.appendChild(counter('font:bold 12px \'Courier New\',monospace', 7)); v.appendChild(vd); T.side.appendChild(v);
        T.foot.innerHTML = '<u>About Us</u> | <u>Advertise</u> | <u>Privacy Policy</u> | <u>Terms of Service</u> | <u>Jobs</u><br>Copyright &copy; 2002 ' + esc(PAGE.site) + '. All rights reserved. Optimized for Internet Explorer 6 at 800&times;600.';
      } },

    // The online store: tabs for the departments, a cart in the corner, and a button on everything.
    { id: 'store', name: 'Online store', fits: ['shop'], side: 150,
      title: function () { return PAGE.site + ': Shop Online'; },
      css: function () {
        var c = PAGE.accent || '#003399';
        return 'html{background:#fff}body{background:#fff;color:#000;font-family:Verdana,Arial,Helvetica,sans-serif;font-size:11px;line-height:1.4;max-width:780px;padding:6px 6px 40px}' +
          'h1,h2,h3{font-family:Verdana,Arial,sans-serif;color:#cc6600;font-weight:bold}h1{font-size:17px}h2{font-size:14px;border-bottom:1px dashed #ccc;padding-bottom:2px}h3{font-size:12px;color:#000}h4,h5,h6{font-size:11px;color:#990000}' +
          'a:link,a:link *{color:#003399;text-decoration:underline}a:visited,a:visited *{color:#996633}a:hover,a:hover *{color:#cc6600}' +
          'img[data-wbf-pic]{border:1px solid #ccc;padding:3px;background:#fff;max-width:min(100%,120px);float:left;margin:2px 10px 6px 0}' +
          'hr{border:0;border-top:1px dashed #999;height:0;margin:8px 0;background:none;clear:both}ul{padding-left:1.4em}table{border:0;border-spacing:0}td,th{border-bottom:1px solid #eee;font-size:11px}' +
          'button,input[type=submit],input[type=button]{background:#ffcc33 linear-gradient(#ffe680,#ffb300);color:#000;border:1px solid #996600;border-radius:10px;padding:1px 10px;font:bold 10px Verdana,sans-serif}' +
          'input,textarea,select{background:#fff;color:#000;border:1px solid #666;font:11px Verdana,sans-serif;padding:1px}iframe{display:none}svg{max-width:16px;max-height:16px}' +
          '.wbf-shead{display:flex;justify-content:space-between;align-items:flex-end;padding:2px 0 6px}.wbf-shead b{font:bold italic 30px Georgia,"Times New Roman",serif;color:' + c + ';letter-spacing:-1px}' +
          '.wbf-shead span{font-size:10px;text-align:right}.wbf-cart{display:inline-block;border:1px solid #996600;background:#ffffcc;padding:2px 8px;margin-bottom:3px;font-weight:bold}' +
          '.wbf-stabs{background:' + c + ';padding:4px 4px 0;font-size:10px;line-height:2;display:block;border-bottom:3px solid #ffcc33}' +
          '.wbf-stabs a:link,.wbf-stabs a:visited{background:#e8e8e8;color:#000;font-weight:bold;text-decoration:none;padding:3px 8px;margin-right:2px;border-radius:6px 6px 0 0;white-space:nowrap}.wbf-stabs a:first-child{background:#ffcc33}' +
          '.wbf-sfind{background:#eee;border-bottom:1px solid #ccc;padding:4px 6px;margin:0 0 8px;font-size:10px}.wbf-sfind form{display:inline}' +
          '.wbf-promo{border:2px solid #cc0000;background:#ffffcc;color:#cc0000;font-weight:bold;text-align:center;padding:4px;margin:0 0 8px}' +
          '.wbf-mod{border:1px solid ' + c + ';margin:0 0 8px}.wbf-mod h6{background:' + c + ';color:' + inkOn(c.length === 7 ? c : '#003399') + ';font:bold 10px Verdana,sans-serif;padding:2px 4px;margin:0}.wbf-mod ul{list-style:none;margin:0;padding:3px 4px}.wbf-mod li{margin:1px 0;font-size:10px}.wbf-mod li::before{content:"\\00BB ";color:#cc6600}.wbf-mod div{padding:4px;font-size:10px}' +
          '.wbf-foot{clear:both;border-top:1px solid #999;margin-top:20px;padding-top:6px;font-size:10px;text-align:center;color:#333}.wbf-safe{display:inline-block;border:1px solid #999;padding:2px 8px;margin:4px;color:#006600;font-weight:bold}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-shead', '<b>' + esc(PAGE.site) + '</b><span><span class="wbf-cart">\u25A3 Shopping Cart: 0 items</span><br><u>Your Account</u> | <u>Order Status</u> | <u>Wish List</u> | <u>Help</u></span>'));
        var tabs = navList('wbf-stabs', 7, 'div'); if (tabs) T.top.appendChild(tabs);
        var f = findBox('<form>Search: <select aria-label="Department"><option>All Products</option></select> <input type="text" size="26" aria-label="Find on this page"> <input type="submit" value="Go!"></form>'); f.className = 'wbf-sfind';
        T.top.appendChild(f);
        T.top.appendChild(el('div', 'wbf-promo', 'FREE shipping on orders over $25! <u>See details</u>'));
        var nav = navList('', 14);
        if (nav) { var m = el('div', 'wbf-mod', '<h6>Browse</h6>'); m.appendChild(nav); T.side.appendChild(m); }
        if (PAGE.heads.length) {
          var t = el('div', 'wbf-mod', '<h6>Top Sellers</h6>'), ol = el('ul');
          PAGE.heads.slice(0, 5).forEach(function (h) { var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = clip(h.t, 40); li.appendChild(a); ol.appendChild(li); });
          t.appendChild(ol); T.side.appendChild(t);
        }
        T.side.appendChild(el('div', 'wbf-mod', '<h6>New Customer?</h6><div>Start here. Checkout is safe and easy with our secure server.</div>'));
        T.foot.innerHTML = '<span class="wbf-safe">\u2713 Secure Shopping</span><span class="wbf-safe">\u2709 E-mail a Friend</span><br><u>About Us</u> | <u>Shipping Rates</u> | <u>Returns</u> | <u>Privacy Notice</u> | <u>Affiliates</u><br>&copy; 2002 ' + esc(PAGE.site) + '. All rights reserved.';
      } },

    // The directory: before search won, the web was a list of categories kept by hand.
    { id: 'directory', name: 'Web directory', fits: ['reference', 'personal', 'shop', 'general'],
      title: function () { return PAGE.site + '!'; },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.3;max-width:700px;padding:8px 8px 40px}' +
          'h1,h2,h3{font-family:Arial,Helvetica,sans-serif;background:#eeeeee;border-top:1px solid #9c9c9c;padding:2px 5px;color:#000;font-size:14px}h4,h5,h6{font-size:13px}' +
          'a:link,a:link *{color:#0000cc;text-decoration:underline}a:visited,a:visited *{color:#551a8b}a:hover,a:hover *{color:#cc0000}' +
          'img[data-wbf-pic]{border:1px solid #999;max-width:min(100%,180px);float:right;margin:2px 0 6px 10px}:is(article,section){clear:both}' +
          'table{border:0;border-spacing:0}td,th{border-bottom:1px solid #ddd;font-size:12px}hr{border:0;border-top:1px solid #9c9c9c;height:0;margin:8px 0;background:none;clear:both}' + Y2K_FORMS +
          '.wbf-top{text-align:center}.wbf-logo{font:italic bold 46px/1 "Times New Roman",Times,serif;color:#cc0000;letter-spacing:-2px;margin:4px 0}.wbf-logo sup{font-size:20px}' +
          '.wbf-icons{font-size:11px;margin:4px 0}.wbf-icons u{margin:0 6px;color:#0000cc}' +
          '.wbf-search{background:#eeeeee;border:1px solid #9c9c9c;padding:8px;margin:8px auto}.wbf-search input[type=text]{width:60%;font-size:13px}' +
          '.wbf-dir{columns:2;column-gap:24px;text-align:left;margin:10px 0;padding:0;list-style:none}.wbf-dir li{break-inside:avoid;margin:0 0 8px;list-style:none}' +
          '.wbf-dir li>a:link,.wbf-dir li>a:visited{font-weight:bold;font-size:15px}.wbf-dir small{display:block;font-size:11px;color:#0000cc}' +
          '.wbf-innews{text-align:left;border:1px solid #9c9c9c;margin:10px 0}.wbf-innews b{display:block;background:#ffffcc;border-bottom:1px solid #9c9c9c;padding:2px 5px}.wbf-innews ul{margin:4px 0;padding-left:1.6em}.wbf-innews li{font-size:12px}' +
          '.wbf-foot{clear:both;text-align:center;font-size:11px;border-top:1px solid #9c9c9c;margin-top:20px;padding-top:6px}';
      },
      build: function (T) {
        T.top.innerHTML = '<div class="wbf-logo">' + esc(PAGE.site) + '<sup>!</sup></div><div class="wbf-icons"><u>Mail</u><u>My Page</u><u>Chat</u><u>Auctions</u><u>Weather</u><u>Help</u></div>';
        var s = findBox('<form><input type="text" aria-label="Find on this page"> <input type="submit" value="Search"> <small><u>advanced search</u></small></form>'); s.className = 'wbf-search';
        T.top.appendChild(s);
        if (PAGE.nav.length) {
          var dir = el('ul', 'wbf-dir'), subs = ['Guides', 'Directories', 'Events', 'People', 'Reviews', 'Photos', 'Local', 'Humor', 'History', 'FAQs'];
          PAGE.nav.slice(0, 12).forEach(function (n, i) {
            var li = el('li'), a = el('a'); a.href = n.h; a.textContent = n.t;
            li.appendChild(a); li.appendChild(el('small', '', subs[i % 10] + ', ' + subs[(i * 3 + 1) % 10] + ', ' + subs[(i * 7 + 4) % 10] + '...'));
            dir.appendChild(li);
          });
          T.top.appendChild(dir);
        }
        if (PAGE.heads.length) {
          var box = el('div', 'wbf-innews', '<b>In the News</b>'), ul = el('ul');
          PAGE.heads.slice(0, 5).forEach(function (h) { var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = h.t; li.appendChild(a); ul.appendChild(li); });
          box.appendChild(ul); T.top.appendChild(box);
        }
        T.foot.innerHTML = '<u>How to Suggest a Site</u> - <u>Company Info</u> - <u>Privacy Policy</u> - <u>Terms of Service</u> - <u>Jobs</u> - <u>Advertise With Us</u><br>Copyright &copy; 2002 ' + esc(PAGE.site) + '. All rights reserved.';
      } },

    // The agency-built company site: an intro you must skip, tiny capitals, and one accent colour.
    { id: 'intro', name: 'Skip-intro company site', fits: ['corporate', 'shop', 'media', 'app'],
      title: function () { return ':: ' + PAGE.site.toLowerCase() + ' ::'; },
      css: function () {
        return 'html{background:#27323f linear-gradient(#1b2530,#3a4a5c);background-attachment:fixed}' +
          'body{background:#f3f3f3;color:#444;font-family:Verdana,Geneva,Arial,sans-serif;font-size:10px;line-height:1.6;max-width:740px;padding:0 20px 30px;margin:24px auto 60px;border:1px solid #000}' +
          'h1,h2,h3{font-family:"Trebuchet MS",Verdana,sans-serif;color:#ff6600;text-transform:lowercase;font-weight:normal;letter-spacing:1px}h1{font-size:22px}h2{font-size:17px}h3{font-size:13px}h4,h5,h6{font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#27323f}' +
          'h1::before,h2::before{content:":: ";color:#27323f}' +
          'a:link,a:link *{color:#27323f;text-decoration:none;border-bottom:1px dotted #ff6600}a:visited,a:visited *{color:#777}a:hover,a:hover *{color:#ff6600}' +
          'img[data-wbf-pic]{border:1px solid #27323f;padding:3px;background:#fff;max-width:min(100%,240px);float:left;margin:2px 12px 8px 0}:is(article,section){clear:both}' +
          'table{border:0;border-spacing:1px;background:#27323f}td,th{background:#f3f3f3;font-size:10px}th{background:#ff6600;color:#fff;text-transform:uppercase}' +
          'hr{border:0;border-top:1px dotted #27323f;height:0;margin:12px 0;background:none;clear:both}' +
          'button,input[type=submit],input[type=button]{background:#ff6600 linear-gradient(#ffa040,#ff6600);color:#fff;border:1px solid #c04000;border-radius:9px;padding:1px 10px;font:bold 9px Verdana,sans-serif;text-transform:uppercase}' +
          'input,textarea,select{background:#fff;color:#27323f;border:1px solid #27323f;font:10px Verdana,sans-serif}iframe{display:none}svg{max-width:16px;max-height:16px}' +
          '.wbf-top{margin:0 -20px 14px}.wbf-stage{background:#27323f linear-gradient(90deg,#27323f,#52677f);color:#fff;padding:22px 20px 16px;border-bottom:3px solid #ff6600}' +
          '.wbf-stage b{font:normal 26px "Trebuchet MS",sans-serif;letter-spacing:6px;text-transform:lowercase}.wbf-stage i{display:block;font:9px Verdana,sans-serif;letter-spacing:3px;text-transform:uppercase;color:#ffb070;font-style:normal;margin-top:4px}' +
          '.wbf-pix{background:#000;padding:5px 20px;font-size:9px;letter-spacing:1px;text-transform:uppercase;display:block}.wbf-pix a:link,.wbf-pix a:visited{color:#fff;border:0;margin-right:4px}.wbf-pix a::before{content:"\\00BB ";color:#ff6600}.wbf-pix a:hover{color:#ff6600}' +
          '.wbf-foot{clear:both;margin-top:24px;border-top:1px solid #27323f;padding-top:6px;font-size:9px;letter-spacing:1px;text-transform:uppercase;color:#777;display:flex;justify-content:space-between}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-stage', '<b>' + esc(PAGE.site) + '</b><i>solutions for the new economy</i>'));
        var nav = navList('wbf-pix', 8, 'div'); if (nav) T.top.appendChild(nav);
        T.foot.innerHTML = '<span>&copy; 2002 ' + esc(PAGE.site) + ' :: all rights reserved</span><span>best viewed with flash player 6 at 1024\u00d7768</span>';
      },
      splash: function () {
        var s = splashScreen('background:#1b2530;color:#fff;font:10px Verdana,sans-serif;letter-spacing:3px;text-transform:uppercase;cursor:pointer',
          '<div style="font:normal 34px \'Trebuchet MS\',sans-serif;letter-spacing:10px;text-transform:lowercase;margin-bottom:18px">' + esc(PAGE.site) + '</div>' +
          '<div style="width:220px;height:6px;border:1px solid #ff6600;padding:1px"><div class="wbf-load" style="height:100%;width:0;background:#ff6600"></div></div>' +
          '<div class="wbf-pct" style="margin:8px 0 26px;color:#ffb070">loading 0%</div><div style="color:#9ab">skip intro \u00bb</div>');
        var p = 0, barEl = s.querySelector('.wbf-load'), pct = s.querySelector('.wbf-pct');
        var t = setInterval(function () { p = Math.min(100, p + 4 + Math.random() * 9); barEl.style.width = p + '%'; pct.textContent = 'loading ' + Math.round(p) + '%'; if (p >= 100) { clearInterval(t); setTimeout(function () { if (s.parentNode) s.remove(); }, 350); } }, 120);
        s.addEventListener('click', function () { clearInterval(t); s.remove(); });
        eraCleanups.push(function () { clearInterval(t); });
      } },

    // The message board: every page is a thread, and somebody is always online.
    { id: 'board', name: 'Message board', fits: ['social', 'code', 'personal'],
      title: function (t) { return PAGE.site + ' :: View topic - ' + clip(t, 40); },
      css: function () {
        return 'html{background:#e5e5e5}body{background:#fff;color:#000;font-family:Verdana,Arial,Helvetica,sans-serif;font-size:11px;line-height:1.45;max-width:880px;padding:10px 10px 30px;margin:10px auto 60px;border:1px solid #98aab1}' +
          'h1,h2,h3{font-family:"Trebuchet MS",Verdana,sans-serif;background:#006699 linear-gradient(#1c86b8,#006699);color:#ffa34f;font-size:12px;padding:5px 8px;margin:10px 0 0;border:1px solid #fff;outline:1px solid #006699}' +
          'h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:#ffa34f}h4,h5,h6{font-size:11px;color:#006699}' +
          'p{background:#efefef;margin:0;padding:6px 8px;border-bottom:1px solid #fff}p:nth-of-type(even){background:#dee3e7}' +
          'a:link,a:link *{color:#006699;text-decoration:none}a:visited,a:visited *{color:#5493b4}a:hover,a:hover *{color:#dd6900;text-decoration:underline}' +
          'img[data-wbf-pic]{border:1px solid #006699;max-width:min(100%,300px);margin:6px 8px}ul,ol{background:#efefef;margin:0;padding:6px 8px 6px 2.4em}' +
          'table{border:1px solid #006699;border-spacing:1px;background:#fff}td,th{background:#efefef;font-size:11px}th{background:#006699;color:#ffa34f}' +
          'blockquote{background:#fafafa;border:1px solid #d1d7dc;margin:6px 20px;padding:5px;font-size:10px}hr{border:0;border-top:1px solid #d1d7dc;height:0;margin:8px 0;background:none}' +
          'pre,code{font-family:Courier,"Courier New",monospace;color:#006600;background:#fafafa;border:1px solid #d1d7dc}' +
          'button,input[type=submit],input[type=button]{background:#efefef;color:#000;border:1px solid #98aab1;font:11px Verdana,sans-serif;padding:1px 8px}' +
          'input,textarea,select{background:#fff;color:#000;border:1px solid #98aab1;font:11px Verdana,sans-serif}iframe{display:none}svg{max-width:16px;max-height:16px}' +
          '.wbf-bhead{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:6px}.wbf-bhead b{font:bold 24px "Trebuchet MS",sans-serif;color:#006699}' +
          '.wbf-crumb{font-size:10px;margin:4px 0}.wbf-bbtn span{display:inline-block;border:1px solid #98aab1;background:#dee3e7;border-radius:3px;padding:2px 8px;margin:4px 4px 4px 0;font-weight:bold;color:#006699}' +
          '.wbf-who{border:1px solid #006699;margin-top:14px}.wbf-who b{display:block;background:#006699;color:#ffa34f;padding:4px 8px}.wbf-who div{background:#efefef;padding:6px 8px}' +
          '.wbf-gb{border:1px solid #006699;margin-top:14px}.wbf-gb-title{background:#006699;color:#ffa34f;font-weight:bold;padding:4px 8px}.wbf-gb-row{background:#efefef;padding:5px 8px;border-bottom:1px solid #fff}' +
          '.wbf-gb-form{padding:6px 8px;background:#dee3e7}.wbf-gb-note{font-size:9px;padding:2px 8px;color:#666}.wbf-foot{text-align:center;font-size:9px;color:#666}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-bhead', '<b>' + esc(PAGE.site) + '</b><span><u>FAQ</u> \u00b7 <u>Search</u> \u00b7 <u>Memberlist</u> \u00b7 <u>Usergroups</u> \u00b7 <u>Register</u> \u00b7 <u>Log in</u></span>'));
        var crumb = el('div', 'wbf-crumb'); crumb.appendChild(doc.createTextNode(PAGE.site + ' Forum Index'));
        PAGE.nav.slice(0, 5).forEach(function (n) { var a = el('a'); a.href = n.h; a.textContent = n.t; crumb.appendChild(doc.createTextNode(' \u00bb ')); crumb.appendChild(a); });
        T.top.appendChild(crumb);
        T.top.appendChild(el('div', 'wbf-bbtn', '<span>new topic</span><span>post reply</span> &nbsp; Moderators: webmaster &nbsp;\u00b7&nbsp; Goto page 1'));
        T.foot.appendChild(guestbook({ title: 'Quick Reply', button: 'Submit', msg: 'Message body', sep: ' wrote: ', seeds: [{ n: 'lurker_no_more', m: 'first post! long time reader.' }, { n: 'Moderator', m: 'Please use the search function before posting. Thread stays open for now.' }] }));
        var who = el('div', 'wbf-who', '<b>Who is Online</b>'), wd = el('div', '');
        withVisits(function (v) { wd.innerHTML = 'Our users have posted a total of <b style="display:inline;background:none;color:#000;padding:0">' + num(v) + '</b> articles. In total there are <b style="display:inline;background:none;color:#000;padding:0">' + (3 + v % 40) + '</b> users online :: 2 Registered, 0 Hidden and ' + (1 + v % 40) + ' Guests<br>Most users ever online was 214 on ' + dateIn(2002); });
        who.appendChild(wd); T.foot.appendChild(who);
        T.foot.appendChild(el('p', '', 'Powered by bulletin board software &copy; 2001, 2002 \u00b7 All times are GMT - 5 Hours'));
      } }
  ]
});

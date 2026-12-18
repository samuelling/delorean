// ---- 2006: the page is about a person now, and people fill it in themselves. -------------------------

function profileCss(c) {
  return 'body{font-family:Verdana,Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;max-width:820px;padding:8px 8px 70px}' +
    'h1,h2,h3{font-family:Verdana,Arial,sans-serif;background:' + c.bar + ';color:' + c.barInk + ';padding:3px 6px;font-size:13px;margin:14px 0 6px}h1{font-size:15px}' +
    'h4,h5,h6{font-size:12px;color:' + c.link + '}' +
    'a:link,a:link *{color:' + c.link + ';text-decoration:none;font-weight:bold}a:visited,a:visited *{color:' + c.vlink + '}a:hover,a:hover *{color:' + c.hover + ';text-decoration:underline}' +
    'h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:' + c.barInk + '}' +
    'img[data-wbf-pic]{border:' + c.edge + ';max-width:min(100%,300px);background:' + c.panel + ';padding:2px}' +
    'table{border:' + c.edge + ';background:' + c.panel + '}td,th{border:1px solid ' + c.rule + '}' +
    'hr{border:0;height:2px;background:' + c.bar + ';margin:10px 0}' +
    'button,input[type=submit],input[type=button]{background:' + c.bar + ';color:' + c.barInk + ';border:1px solid ' + c.hover + ';font:bold 11px Verdana,sans-serif;padding:2px 8px}' +
    'input,textarea,select{background:' + c.field + ';color:' + c.hover + ';border:1px solid ' + c.bar + ';font:11px Verdana,sans-serif}' +
    'blockquote{border:1px dashed ' + c.link + ';padding:6px;margin:8px 0}svg{max-width:18px;max-height:18px}' +
    ':is(main,article,[role=main]){background:' + c.panel + ';border:1px solid ' + c.bar + ';padding:8px;margin:8px 0}' +
    '.wbf-net{border:' + c.edge + ';background:' + c.panel + ';padding:8px;margin:0 0 8px;font-size:13px;font-weight:bold;color:' + c.hover + '}' +
    '.wbf-side{font-size:11px}' +
    '.wbf-card{border:' + c.edge + ';background:' + c.panel + ';margin:0 0 8px}.wbf-card h6{background:' + c.bar + ';color:' + c.barInk + ';margin:0;padding:3px 6px;font-size:11px}.wbf-card>div{padding:6px}' +
    '.wbf-name{font-size:17px;font-weight:bold;color:' + c.hover + ';margin:0 0 4px}' +
    '.wbf-photo{width:150px;height:150px;border:' + c.edge + ';background:' + c.field + ' center/cover no-repeat;display:flex;align-items:center;justify-content:center;font:bold 64px Verdana,sans-serif;color:' + c.bar + ';margin:0 0 6px}' +
    '.wbf-on{color:' + c.on + ';font-weight:bold}' +
    '.wbf-contact{display:grid;grid-template-columns:1fr 1fr;gap:3px}.wbf-contact span{border:1px solid ' + c.link + ';padding:2px 3px;color:' + c.link + ';white-space:nowrap;overflow:hidden}' +
    '.wbf-top8{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center}' +
    '.wbf-top8 a:link,.wbf-top8 a:visited{display:block;font-weight:normal;font-size:10px;overflow:hidden;color:' + c.link + '}' +
    '.wbf-top8 i{display:block;aspect-ratio:1;font:bold 20px/2.1 Verdana,sans-serif;color:#000;font-style:normal;margin:0 0 2px}' +
    '.wbf-song button{margin:4px 0 0}' +
    '.wbf-gb{border:' + c.edge + ';background:' + c.panel + ';margin:16px 0;padding:0 0 6px}.wbf-gb-title{background:' + c.bar + ';color:' + c.barInk + ';font-weight:bold;padding:3px 6px}' +
    '.wbf-gb-row{border-bottom:1px solid ' + c.rule + ';padding:6px}.wbf-gb-form{padding:6px}.wbf-gb-note{font-size:10px;color:' + c.vlink + ';padding:0 6px}' +
    '.wbf-foot{text-align:center;font-size:10px;margin-top:20px}';
}
function profileBuild(T) {
  var glitter = this.id === 'glitter';
  if (glitter) T.top.appendChild(sprite(270, 8, 3, ART.glitter, 'Glitter'));
  T.top.appendChild(el('div', 'wbf-net', esc(PAGE.site) + ' is in your extended network'));
  var first = doc.querySelector('img[data-wbf-pic]');
  var c = el('div', 'wbf-card', '<h6>' + esc(PAGE.site) + '</h6>');
  var body = el('div', '');
  var photo = el('div', 'wbf-photo', first ? '' : esc(PAGE.site.charAt(0).toUpperCase()));
  if (first && (first.currentSrc || first.src)) photo.style.setProperty('background-image', 'url("' + (first.currentSrc || first.src).replace(/"/g, '%22') + '")', 'important');
  body.appendChild(photo);
  body.appendChild(el('div', 'wbf-name', esc(PAGE.site)));
  body.appendChild(el('div', '', '\u201c' + esc(clip(PAGE.title, 60)) + '\u201d<br><span class="wbf-on' + (glitter ? ' wbf-blink' : '') + '">\u25CF Online Now!</span><br>Mood: nostalgic<br>Last Login: ' + (NOWD.getMonth() + 1) + '/' + NOWD.getDate() + '/2006'));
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
  T.foot.appendChild(guestbook({ title: PAGE.site + '\u2019s Friends Comments', button: 'Post a Comment', msg: 'Leave a comment', sep: ' says: ',
    seeds: glitter ? [{ n: 'your first friend', m: 'Thanks for the add!' }, { n: 'xo_jess_xo', m: 'omg love ur layout!! where did u get the glitter' }]
                   : [{ n: 'your first friend', m: 'Thanks for the add!' }, { n: 'Dave', m: 'hey, good to see you on here. call me sometime' }] }));
  if (glitter) T.foot.appendChild(sprite(270, 8, 3, ART.glitter, 'Glitter'));
  T.foot.appendChild(el('div', '', '&copy; 2006 \u00b7 About \u00b7 FAQ \u00b7 Terms \u00b7 Privacy \u00b7 Safety Tips' + (glitter ? ' \u00b7 Layout by a friend of a friend' : '')));
}

era({
  id: 'profile', year: 2006, label: '2006', name: 'Profiles and blogs', tune: 'profile', navhide: true, headhide: true,
  styles: [
    // The decorated profile: black, hot pink, glitter, and a song that starts by itself.
    { id: 'glitter', name: 'Decorated profile', fits: ['social', 'media', 'shop', 'general'], side: 210, sparkles: true,
      title: function () { return PAGE.site + '\u2019s Profile'; },
      css: function () {
        var stars = tiled('<rect width="60" height="60" fill="#000"/><path d="M12 8l2 5 5 0-4 3 2 5-5-3-5 3 2-5-4-3 5 0z" fill="#ff3399"/><circle cx="44" cy="40" r="2" fill="#66ffff"/><circle cx="30" cy="52" r="1" fill="#fff"/><circle cx="52" cy="12" r="1" fill="#fff"/>', 60);
        return 'html,body{background:#000 ' + stars + ' repeat fixed;color:#ffb3dd}' +
          profileCss({ bar: '#ff3399', barInk: '#000', link: '#66ffff', vlink: '#cc99ff', hover: '#fff', edge: '2px solid #ff3399', panel: 'rgba(0,0,0,.78)', rule: '#661444', field: '#111', on: '#66ff66' });
      },
      build: profileBuild },

    // The same profile before anyone pasted a layout into it.
    { id: 'plain', name: 'Default profile', fits: ['corporate', 'app', 'personal', 'general'], side: 210,
      title: function () { return PAGE.site + '\u2019s Profile'; },
      css: function () {
        return 'html{background:#e5e5e5}body{background:#fff;color:#000}' +
          profileCss({ bar: '#6699cc', barInk: '#fff', link: '#003399', vlink: '#663399', hover: '#cc0000', edge: '1px solid #6699cc', panel: '#fff', rule: '#d5e0ee', field: '#fff', on: '#009900' }) +
          'h1,h2,h3{background:#ffcc99;color:#ff6600}h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:#ff6600}.wbf-net{color:#000}.wbf-name{color:#000}input,textarea,select{color:#000}';
      },
      build: profileBuild },

    // The weblog: a header picture, posts newest first, and a sidebar of archives and friends.
    { id: 'blog', name: 'Weblog', fits: ['news', 'personal', 'reference', 'code', 'general'], side: 190, sideRight: true, tune: 'ambient',
      title: function (t) { return PAGE.site + ' \u00bb ' + clip(t, 50); },
      css: function () {
        return 'html{background:#d5d6d7}body{background:#fff;color:#333;font-family:"Lucida Grande",Verdana,Arial,sans-serif;font-size:13px;line-height:1.55;max-width:760px;padding:0 20px 30px;margin:20px auto 70px;border:1px solid #959596}' +
          'h1,h2,h3{font-family:"Trebuchet MS","Lucida Grande",Verdana,sans-serif;color:#333}h1{font-size:23px}h2{font-size:20px}h3{font-size:16px}h4,h5,h6{font-size:13px}' +
          'h1::after,h2::after{content:"Posted by admin in Uncategorized  |  " attr(data-wbf-n) " Comments \\00BB";display:block;font:normal 11px "Lucida Grande",Verdana,sans-serif;color:#777;margin:3px 0 0}' +
          'a:link,a:link *{color:#0066cc;text-decoration:none}a:visited,a:visited *{color:#4d7fb3}a:hover,a:hover *{color:#114477;text-decoration:underline}' +
          'h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:#333}' +
          'img[data-wbf-pic]{padding:4px;border:1px solid #ccc;background:#fff;max-width:min(100%,360px);margin:10px auto}' +
          'blockquote{border-left:5px solid #ddd;margin:12px 20px;padding-left:14px;color:#666}hr{border:0;border-top:1px dotted #999;height:0;margin:16px 0;background:none}' +
          'pre,code{font:12px "Courier New",Courier,monospace;background:#f4f4f4}table{border:1px solid #ccc;border-spacing:0}td,th{border-bottom:1px solid #eee}' +
          'button,input[type=submit],input[type=button]{background:#eee;color:#333;border:1px solid #999;font:12px "Lucida Grande",Verdana,sans-serif;padding:2px 8px}' +
          'input,textarea,select{background:#fff;color:#333;border:1px solid #aaa;font:12px "Lucida Grande",Verdana,sans-serif}svg{max-width:16px;max-height:16px}' +
          '.wbf-top{margin-left:-20px;margin-bottom:18px}.wbf-bhead{background:#4180b6 linear-gradient(#6aa0cf,#2f6ea4);color:#fff;text-align:center;padding:52px 20px 46px;border:8px solid #fff;border-radius:16px}' +
          '.wbf-bhead b{display:block;font:bold 36px "Trebuchet MS","Lucida Grande",sans-serif}.wbf-bhead span{font-size:13px}' +
          '.wbf-side{font-size:11px;color:#555;top:190px}.wbf-side h6{font:bold 13px "Lucida Grande",Verdana,sans-serif;color:#333;margin:14px 0 4px}.wbf-side ul{list-style:none;margin:0;padding:0}' +
          '.wbf-side li{margin:2px 0}.wbf-side li::before{content:"\\00BB ";color:#999}.wbf-cal{border-collapse:collapse;font-size:10px;border:0}.wbf-cal td{border:0;padding:1px 4px;text-align:right}.wbf-cal .wbf-today{background:#4180b6;color:#fff}' +
          '.wbf-feed{display:inline-block;background:#f60;color:#fff;font:bold 9px Verdana,sans-serif;padding:1px 4px;border:1px solid #c40;margin-top:10px}' +
          '.wbf-gb{margin-top:26px;border-top:1px solid #ccc;padding-top:8px}.wbf-gb-title{font:bold 16px "Trebuchet MS",sans-serif}.wbf-gb-row{background:#f4f4f4;border:1px solid #e4e4e4;margin:6px 0;padding:6px 8px}.wbf-gb-row:nth-child(even){background:#fff}' +
          '.wbf-gb-form{margin:8px 0}.wbf-gb-note{font-size:10px;color:#999}.wbf-foot p{text-align:center;font-size:11px;color:#777;margin-top:24px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-bhead', '<b>' + esc(PAGE.site) + '</b><span>Just another weblog</span>'));
        var d = NOWD.getDate(), cal = '<table class="wbf-cal"><tr>';
        for (var i = 1; i <= 28; i++) { cal += '<td' + (i === Math.min(d, 28) ? ' class="wbf-today"' : '') + '>' + i + '</td>' + (i % 7 === 0 && i < 28 ? '</tr><tr>' : ''); }
        T.side.appendChild(el('div', '', '<h6>' + MONTHS[NOWD.getMonth()] + ' 2006</h6>' + cal + '</tr></table>'));
        var nav = navList('', 10);
        if (nav) { T.side.appendChild(el('h6', '', 'Categories')); T.side.appendChild(nav); }
        var arch = '<h6>Archives</h6><ul>';
        for (var m = 0; m < 5; m++) { var mm = (NOWD.getMonth() - m + 12) % 12; arch += '<li>' + MONTHS[mm] + ' ' + (NOWD.getMonth() - m < 0 ? 2005 : 2006) + '</li>'; }
        T.side.appendChild(el('div', '', arch + '</ul><h6>Blogroll</h6><ul><li>A friend\u2019s blog</li><li>Another friend\u2019s blog</li><li>Somebody famous</li></ul><h6>Meta</h6><ul><li>Log in</li><li>Valid XHTML</li></ul><span class="wbf-feed">RSS 2.0</span>'));
        T.foot.appendChild(guestbook({ title: 'Leave a Reply', button: 'Submit Comment', msg: 'Your comment', sep: ' Says: ', seeds: [{ n: 'first!', m: 'Great post. Subscribed to your feed.' }, { n: 'Pingback', m: 'links for ' + (NOWD.getMonth() + 1) + '-' + NOWD.getDate() + '-2006' }] }));
        T.foot.appendChild(el('p', '', esc(PAGE.site) + ' is proudly powered by blog software \u00b7 Entries (RSS) and Comments (RSS)'));
      } },

    // The video-sharing site: one small player, star ratings, and view counts.
    { id: 'tube', name: 'Video-sharing site', fits: ['media'], side: 220, sideRight: true, tune: 'ambient',
      title: function (t) { return PAGE.site + ' - ' + clip(t, 50); },
      css: function () {
        return 'html{background:#fff}body{background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.35;max-width:800px;padding:6px 8px 60px}' +
          'h1,h2,h3{font-family:Arial,Helvetica,sans-serif;color:#000}h1{font-size:18px}h2{font-size:15px}h3{font-size:13px}h4,h5,h6{font-size:12px;color:#666}' +
          'h1::after,h2::after,h3::after{content:"\\2605\\2605\\2605\\2605\\2606   " attr(data-wbf-n) " ratings   Views: " attr(data-wbf-n) "7";display:block;font:normal 11px Arial,sans-serif;color:#cc0000;margin:2px 0 0;white-space:pre}' +
          'a:link,a:link *{color:#0033cc;text-decoration:underline}a:visited,a:visited *{color:#800080}a:hover,a:hover *{color:#cc0000}' +
          'img[data-wbf-pic]{border:1px solid #999;padding:0;max-width:min(100%,130px);float:left;margin:2px 8px 6px 0}:is(article,section,li){clear:left}' +
          'hr{border:0;border-top:1px dashed #999;height:0;margin:8px 0;background:none;clear:both}table{border:1px solid #ccc;border-spacing:0}td,th{border-bottom:1px solid #eee;font-size:11px}' +
          'button,input[type=submit],input[type=button]{background:#f0f0f0;color:#000;border:1px solid #999;font:11px Arial,sans-serif;padding:1px 8px}' +
          'input,textarea,select{background:#fff;color:#000;border:1px solid #999;font:11px Arial,sans-serif}svg{max-width:16px;max-height:16px}' +
          '.wbf-tlogo{display:flex;justify-content:space-between;align-items:center}.wbf-tlogo b{font:bold 26px Arial,sans-serif;letter-spacing:-1px}.wbf-tlogo b span{background:#cc0000;color:#fff;border-radius:6px;padding:0 6px;margin-left:2px}.wbf-tlogo i{font:italic 11px Arial,sans-serif;color:#666}' +
          '.wbf-ttabs{border-bottom:3px solid #cc0000;margin:8px 0 10px;padding:0 4px;display:flex;gap:3px}.wbf-ttabs span{background:#e8e8e8;border:1px solid #bbb;border-bottom:0;padding:4px 14px;font-weight:bold;color:#0033cc}.wbf-ttabs span:first-child{background:#cc0000;color:#fff;border-color:#cc0000}' +
          '.wbf-player{background:#000;aspect-ratio:4/3;max-width:425px;position:relative;margin:0 0 4px;background-position:center;background-size:cover}' +
          '.wbf-player::after{content:"\\25B6";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:44px;color:#fff;background:rgba(0,0,0,.55);border-radius:10px;padding:4px 22px;border:2px solid #fff}' +
          '.wbf-ctl{max-width:425px;background:#d8d8d8 linear-gradient(#f4f4f4,#c4c4c4);border:1px solid #999;padding:3px 6px;font-size:10px;display:flex;gap:8px;align-items:center}.wbf-ctl i{flex:1;height:5px;background:#fff;border:1px solid #999}.wbf-ctl i::before{content:"";display:block;height:100%;width:31%;background:#cc0000}' +
          '.wbf-side{font-size:11px;top:96px}.wbf-box{border:1px solid #ccc;background:#eee;padding:6px;margin:0 0 8px}.wbf-box b{display:block;margin-bottom:4px}.wbf-box ul{list-style:none;margin:0;padding:0}.wbf-box li{margin:0 0 6px;padding-left:44px;position:relative;min-height:30px}' +
          '.wbf-box li::before{content:"\\25B6";position:absolute;left:0;top:0;width:38px;height:28px;background:#333;color:#999;text-align:center;line-height:28px;font-size:10px}.wbf-box small{display:block;color:#666}' +
          '.wbf-gb{clear:both;margin-top:20px}.wbf-gb-title{font-weight:bold;border-bottom:1px solid #ccc;padding-bottom:2px}.wbf-gb-row{padding:5px 0;border-bottom:1px dotted #ccc}.wbf-gb-note{font-size:10px;color:#666}.wbf-gb-form{margin:6px 0}' +
          '.wbf-foot p{text-align:center;font-size:10px;color:#666;border-top:1px solid #ccc;padding-top:6px;margin-top:16px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-tlogo', '<b>' + esc(PAGE.site.replace(/\s+/g, '')) + '<span>Clips</span></b><i>Upload, tag and share your videos worldwide!</i>'));
        T.top.appendChild(el('div', 'wbf-ttabs', '<span>Home</span><span>Videos</span><span>Channels</span><span>Groups</span><span>Upload</span>'));
        var first = doc.querySelector('img[data-wbf-pic]'), player = el('div', 'wbf-player');
        if (first && (first.currentSrc || first.src)) player.style.setProperty('background-image', 'url("' + (first.currentSrc || first.src).replace(/"/g, '%22') + '")', 'important');
        T.top.appendChild(player);
        T.top.appendChild(el('div', 'wbf-ctl', '<span>\u25B6</span><i></i><span>0:57 / 3:04</span><span>\u266A</span>'));
        var box = el('div', 'wbf-box', '<b>Related Videos</b>'), ul = el('ul');
        (PAGE.heads.length ? PAGE.heads : PAGE.nav).slice(0, 7).forEach(function (h, i) {
          var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = clip(h.t, 60);
          li.appendChild(a); li.appendChild(el('small', '', '0' + (1 + hash(h.t) % 9) + ':' + two(hash(h.t + 'x') % 60) + ' \u00b7 Views: ' + num(300 + hash(h.t) % 90000)));
          ul.appendChild(li);
        });
        box.appendChild(ul); T.side.appendChild(box);
        var tags = navList('', 10, 'div');
        if (tags) { var tb = el('div', 'wbf-box', '<b>Tags</b>'); tb.appendChild(tags); T.side.appendChild(tb); }
        T.foot.appendChild(guestbook({ title: 'Comments & Responses', button: 'Post Comment', msg: 'Comment on this video', sep: ' (1 minute ago): ', seeds: [{ n: 'sk8erdude91', m: 'lol first' }, { n: 'musicfan', m: 'what is the song at 0:57??' }] }));
        T.foot.appendChild(el('p', '', 'About \u00b7 Help \u00b7 Terms of Use \u00b7 Privacy Policy \u00b7 Copyright &copy; 2006 ' + esc(PAGE.site)));
      } }
  ]
});

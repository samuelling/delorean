// ---- 2011: skeuomorphism. Software dressed as the things it replaced. ------------------------------
// After the phone arrived, apps and then web pages borrowed real materials: linen, stitched leather,
// yellow legal pads with torn tops, wooden shelves. Two or three years later flat design swept it away.

var NOISE = tiled('<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter><rect width="140" height="140" filter="url(#n)"/>', 140);
var LINEN = tiled('<rect width="8" height="8" fill="#d9d5cd"/><path d="M0 1.5h8M0 5.5h8" stroke="#cfcac1" stroke-width="1"/><path d="M1.5 0v8M5.5 0v8" stroke="#e3dfd8" stroke-width="1"/>', 8);
var GLOSS_BTN = 'background:#3b82d6 linear-gradient(#6ea8ef,#3b82d6 50%,#2a6fc4 51%,#3e86dc);color:#fff;border:1px solid #1f5aa8;border-radius:6px;font:bold 13px "Helvetica Neue",Helvetica,Arial,sans-serif;padding:6px 14px;text-shadow:0 -1px 0 rgba(0,0,0,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 1px 1px rgba(0,0,0,.25)';

era({
  id: 'skeuo', year: 2011, label: '2011', name: 'Skeuomorphism', tune: 'ambient', navhide: true, headhide: true,
  styles: [
    // Linen behind, a stitched leather bar on top, a sheet of paper for the page.
    { id: 'leather', name: 'Linen and leather', fits: ['app', 'corporate', 'social', 'shop', 'general'],
      title: function () { return PAGE.site; },
      css: function () {
        return 'html{background:#d9d5cd ' + LINEN + '}' +
          'body{background:#fbfaf7 ' + NOISE + ';color:#3c3f45;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:15px;line-height:1.55;max-width:780px;padding:0 34px 40px;margin:0 auto 90px;border-radius:0 0 8px 8px;box-shadow:0 3px 10px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.08)}' +
          'h1,h2,h3{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-weight:bold;color:#4c566c;text-shadow:0 1px 0 #fff;letter-spacing:-.3px}h1{font-size:26px}h2{font-size:21px}h3{font-size:17px}h4,h5,h6{font-size:13px;color:#6d7891;text-transform:uppercase;letter-spacing:1px}' +
          'a:link,a:visited,a:link *,a:visited *{color:#2a5db0;text-decoration:none}a:hover,a:hover *{text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:min(100%,420px);border:6px solid #fff;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.35);margin:16px auto}' +
          'blockquote{background:#f1efe8;border:1px solid #dcd8cd;border-radius:8px;box-shadow:inset 0 1px 3px rgba(0,0,0,.12);padding:12px 16px;margin:14px 0}' +
          'table{background:#fff;border:1px solid #c8cdd6;border-radius:8px;border-spacing:0;overflow:hidden}td,th{border-bottom:1px solid #e1e4ea;padding:8px 12px}th{background:linear-gradient(#f7f8fa,#e4e8ee);text-shadow:0 1px 0 #fff}' +
          'hr{border:0;height:2px;background:none;border-top:1px solid #d6d2c8;border-bottom:1px solid #fff;margin:20px 0}' +
          'button,input[type=submit],input[type=button]{' + GLOSS_BTN + '}' +
          'input,textarea,select{background:#fff;color:#333;border:1px solid #b9bfc9;border-radius:14px;padding:5px 12px;font:14px "Helvetica Neue",Arial,sans-serif;box-shadow:inset 0 1px 3px rgba(0,0,0,.18)}' +
          'pre,code{background:#f1efe8;border:1px solid #dcd8cd;border-radius:4px;font-family:Menlo,Monaco,monospace;font-size:13px}svg{max-width:22px;max-height:22px}' +
          '.wbf-top{margin:0 -34px 24px}' +
          '.wbf-leather{position:relative;background:' + NOISE + ',radial-gradient(circle at 30% 0%,#8a6446,#5c3d27);background-color:#6b4a32;padding:18px 30px 16px;text-align:center;border-bottom:1px solid #3a2516;box-shadow:inset 0 -1px 0 rgba(255,255,255,.15)}' +
          '.wbf-leather::after{content:"";position:absolute;inset:6px 8px;border:2px dashed rgba(240,220,190,.55);border-radius:4px;pointer-events:none}' +
          '.wbf-leather b{font:bold 24px "Helvetica Neue",Helvetica,Arial,sans-serif;color:#f6e6cf;text-shadow:0 -1px 0 rgba(0,0,0,.6),0 1px 0 rgba(255,255,255,.12);letter-spacing:.5px}' +
          '.wbf-seg{display:flex;justify-content:center;flex-wrap:wrap;margin:14px 30px 0;padding:0}' +
          '.wbf-seg a:link,.wbf-seg a:visited{background:linear-gradient(#fdfdfd,#d9dde3);border:1px solid #9aa3b1;border-left-width:0;color:#4c566c;font:bold 12px "Helvetica Neue",Arial,sans-serif;padding:6px 12px;text-shadow:0 1px 0 #fff;white-space:nowrap}' +
          '.wbf-seg a:first-child{border-left-width:1px;border-radius:6px 0 0 6px;background:linear-gradient(#6c92c9,#3f6fb4);color:#fff;text-shadow:0 -1px 0 rgba(0,0,0,.3)}.wbf-seg a:last-child{border-radius:0 6px 6px 0}.wbf-seg a:hover{text-decoration:none}' +
          '.wbf-foot{text-align:center;color:#8a8f98;font-size:12px;text-shadow:0 1px 0 #fff;margin-top:28px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-leather', '<b>' + esc(PAGE.site) + '</b>'));
        var seg = navList('wbf-seg', 6, 'div'); if (seg) T.top.appendChild(seg);
        T.foot.innerHTML = '&copy; 2011 ' + esc(PAGE.site) + ' \u00b7 Designed to feel like something you could hold';
      } },

    // A yellow legal pad under a leather binding, written in marker.
    { id: 'notepad', name: 'Yellow notepad', fits: ['personal', 'reference', 'news', 'code'],
      title: function () { return 'Notes \u2014 ' + PAGE.site; },
      css: function () {
        var ruled = 'linear-gradient(90deg,transparent 58px,#e8a3a3 58px 59px,transparent 59px 62px,#e8a3a3 62px 63px,transparent 63px),repeating-linear-gradient(#fdf6a8 0 27px,#9cc3e6 27px 28px)';
        return 'html{background:' + NOISE + ',linear-gradient(#6d5640,#4d3a28);background-color:#5b4632}' +
          'body{background:' + ruled + ';color:#2e3a5a;font-family:"Marker Felt","Chalkboard SE","Comic Neue","Comic Sans MS",cursive;font-size:18px;line-height:28px;max-width:740px;padding:0 34px 56px 80px;margin:0 auto 90px;box-shadow:0 6px 18px rgba(0,0,0,.5)}' +
          'h1,h2,h3,h4,h5,h6{font:inherit;line-height:28px;margin:28px 0 0;color:#1b2440;text-decoration:underline;text-decoration-color:#c0392b;text-underline-offset:4px}h1{font-size:26px}h2{font-size:23px}' +
          'p,ul,ol,blockquote,figure,table{margin:28px 0 0}li{margin:0}ul{list-style:none;padding-left:24px}li::before{content:"\\2013  "}' +
          'a:link,a:visited,a:link *,a:visited *{color:#1f4fa8;text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:min(100%,280px);background:#fff;padding:8px 8px 30px;box-shadow:0 3px 8px rgba(0,0,0,.3);transform:rotate(-2deg);margin:28px auto 0}' +
          'blockquote{border-left:3px solid #c0392b;padding-left:14px}hr{border:0;height:28px;margin:0;background:none}' +
          'button,input[type=submit],input[type=button]{' + GLOSS_BTN + '}' +
          'input,textarea,select{background:transparent;color:#2e3a5a;border:0;border-bottom:1px solid #2e3a5a;font:inherit}pre,code{font-family:Menlo,monospace;font-size:14px;background:rgba(255,255,255,.5)}' +
          'svg{max-width:22px;max-height:22px}table{border:0}td,th{border-bottom:1px solid #9cc3e6}' +
          '.wbf-top{margin:0 -34px 0 -80px;position:relative}' +
          '.wbf-bind{background:' + NOISE + ',linear-gradient(#93302a,#5e1612);background-color:#7a1f1f;height:62px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 4px rgba(0,0,0,.4)}' +
          '.wbf-bind b{font:bold 20px "Helvetica Neue",Arial,sans-serif;color:#f1d9c9;text-shadow:0 -1px 0 rgba(0,0,0,.6);letter-spacing:.5px}' +
          '.wbf-torn{height:12px;background:#fdf6a8;clip-path:polygon(0 0,3% 100%,6% 20%,9% 90%,12% 10%,15% 100%,18% 30%,21% 90%,24% 0,27% 80%,30% 20%,33% 100%,36% 10%,39% 90%,42% 30%,45% 100%,48% 0,51% 80%,54% 20%,57% 100%,60% 10%,63% 90%,66% 30%,69% 100%,72% 0,75% 80%,78% 20%,81% 100%,84% 10%,87% 90%,90% 30%,93% 100%,96% 0,100% 70%,100% 100%,0 100%)}' +
          '.wbf-date{text-align:right;margin:14px 0 0;color:#6a7591}' +
          '.wbf-foot{margin-top:28px;color:#6a7591;font-size:15px}';
      },
      build: function (T) {
        T.top.appendChild(el('div', 'wbf-bind', '<b>' + esc(PAGE.site) + '</b>'));
        T.top.appendChild(el('div', 'wbf-torn'));
        T.top.appendChild(el('div', 'wbf-date', MONTHS[NOWD.getMonth()] + ' ' + NOWD.getDate() + ', 2011'));
        T.foot.innerHTML = 'Synced with your other devices \u00b7 ' + num(PAGE.words) + ' words';
      } },

    // Wooden shelves: covers and pictures stand on planks, like a newsstand app.
    { id: 'shelf', name: 'Wooden shelves', fits: ['media', 'shop'],
      title: function () { return PAGE.site + ' Newsstand'; },
      css: function () {
        var plank = 'linear-gradient(#a36b3c,#7c4a24 70%,#5a3214)';
        var wood = 'repeating-linear-gradient(90deg,#b07a48 0 3px,#a8713f 3px 11px,#b88452 11px 14px,#a26c3b 14px 30px)';
        return 'html{background:#8a5a30 ' + wood + '}' +
          'body{background:transparent;color:#2b1d10;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;max-width:860px;padding:0 24px 90px}' +
          'h1,h2,h3{font-family:Georgia,serif;color:#fff4e0;text-shadow:0 2px 3px rgba(0,0,0,.6);margin:28px 0 8px}h1{font-size:30px}h2{font-size:23px}h3{font-size:18px}' +
          'h1 a:link,h2 a:link,h3 a:link,h1 a:visited,h2 a:visited,h3 a:visited{color:#fff4e0}' +
          'p,li,blockquote,table{background:rgba(255,250,240,.93);border-radius:3px;padding:10px 14px;box-shadow:0 2px 4px rgba(0,0,0,.35)}ul,ol{padding-left:0;list-style:none}li{margin:6px 0}' +
          'a:link,a:visited,a:link *,a:visited *{color:#7a3b0e;text-decoration:none}a:hover{text-decoration:underline}' +
          'img[data-wbf-pic]{max-width:min(100%,220px);box-shadow:4px 6px 8px rgba(0,0,0,.55);margin:20px auto 0;border-radius:2px 6px 6px 2px}' +
          'img[data-wbf-pic]{border-bottom:0}figure,picture{display:block}' +
          '[data-wbf-strip]{background:none;padding:16px 10px 0;border-bottom:22px solid #7c4a24;border-image:' + plank + ' 1;box-shadow:0 14px 12px -8px rgba(0,0,0,.6)}' +
          '[data-wbf-strip]>*{background:transparent;box-shadow:none;color:#fff4e0}[data-wbf-strip] a:link,[data-wbf-strip] a:visited{color:#fff4e0}' +
          '[data-wbf-strip] img{box-shadow:3px 5px 6px rgba(0,0,0,.6)}' +
          'button,input[type=submit],input[type=button]{' + GLOSS_BTN + '}input,textarea,select{background:#fff;border:1px solid #7a5a3a;border-radius:12px;padding:4px 10px}svg{max-width:22px;max-height:22px}' +
          'hr{border:0;height:22px;background:' + plank + ';margin:24px -24px;box-shadow:0 8px 10px -6px rgba(0,0,0,.6)}' +
          '.wbf-top{margin:0 -24px 10px;padding:22px 24px 26px;background:linear-gradient(#dfe3e6,#b9bfc4);border-bottom:22px solid #7c4a24;border-image:' + plank + ' 1;text-align:center;box-shadow:0 14px 12px -8px rgba(0,0,0,.6)}' +
          '.wbf-top b{font:bold 30px Georgia,serif;color:#3a4048;text-shadow:0 1px 0 #fff}.wbf-top span{display:block;font-size:13px;color:#59616b;text-shadow:0 1px 0 #fff}' +
          '.wbf-foot{text-align:center;color:#fff4e0;text-shadow:0 1px 2px #000;font-size:12px;margin-top:30px}';
      },
      build: function (T) {
        T.top.innerHTML = '<b>' + esc(PAGE.site) + '</b><span>New issue on your shelf</span>';
        T.foot.innerHTML = '&copy; 2011 ' + esc(PAGE.site) + ' \u00b7 Subscriptions renew automatically';
      } }
  ]
});

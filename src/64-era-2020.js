// ---- 2020: the consent era. The page is the page as it is; the year is everything laid on top. -----
// By 2020 the heaviest thing on many pages was what stood between the reader and the words: a cookie
// banner (with "accept" one click away and "reject" many), an app prompt, a newsletter pop-up, a
// notifications request, a paywall, a chat bubble and a video that follows you down the page.
// Everything here is local and does nothing: no address is sent anywhere, nothing is stored.

var C20 = 'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.45;color:#1f2328;text-align:left;letter-spacing:0;text-transform:none;font-weight:normal;font-style:normal';

era({
  id: 'consent', year: 2020, label: '2020', name: 'The consent era', tune: 'ambient', raw: true,
  styles: [
    { id: 'wall', name: 'Everything at once', fits: [],
      title: function (t) { return '(4) ' + t; },
      css: function () {
        var c = PAGE.accent || '#1a73e8', ink = inkOn(c.length === 7 ? c : '#1a73e8');
        return '.wbf-c20{position:fixed;inset:0;z-index:2147483600;pointer-events:none;margin:0;padding:0;background:none;' + C20 + '}' +
          '.wbf-c20 *{box-sizing:border-box;' + C20 + '}' +
          '.wbf-c20 button{pointer-events:auto;cursor:pointer;border-radius:6px;padding:9px 16px;font-weight:600;border:1px solid transparent;margin:0}' +
          '.wbf-c20 .wbf-go{background:' + c + ';color:' + ink + ';border-color:' + c + '}' +
          '.wbf-c20 .wbf-meh{background:transparent;color:#6b7280;border:0;padding:4px 2px;font-weight:normal;font-size:12px;text-decoration:underline}' +
          '.wbf-c20 .wbf-x{position:absolute;right:8px;top:6px;background:transparent;color:#6b7280;border:0;font-size:20px;line-height:1;padding:4px 8px}' +
          '.wbf-c20 .wbf-box{position:absolute;pointer-events:auto;background:#fff;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.28);padding:18px 20px}' +
          '.wbf-c20 h4{font-size:17px;font-weight:700;margin:0 0 6px;color:#111}' +
          '.wbf-c20 p{margin:0 0 12px;color:#374151}' +
          '.wbf-c20 .wbf-app{left:0;right:0;top:0;border-radius:0;padding:10px 46px 10px 14px;display:flex;align-items:center;gap:12px;box-shadow:0 2px 10px rgba(0,0,0,.2)}' +
          '.wbf-c20 .wbf-icon{width:40px;height:40px;border-radius:10px;background:' + c + ';color:' + ink + ';display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;flex:none}' +
          '.wbf-c20 .wbf-app span{flex:1}.wbf-c20 .wbf-app small{display:block;color:#6b7280;font-size:12px}' +
          '.wbf-c20 .wbf-cookie{left:16px;right:16px;bottom:72px;max-width:980px;margin:0 auto;display:flex;gap:18px;align-items:flex-end}' +
          '.wbf-c20 .wbf-cookie div{flex:1}.wbf-c20 .wbf-cookie nav{display:flex;flex-direction:column;gap:6px;align-items:stretch;min-width:180px}' +
          '.wbf-c20 .wbf-shade{position:absolute;inset:0;background:rgba(17,24,39,.55);pointer-events:auto}' +
          '.wbf-c20 .wbf-modal{left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,calc(100vw - 32px));max-height:calc(100vh - 140px);overflow:auto}' +
          '.wbf-c20 .wbf-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #e5e7eb;font-size:13px}' +
          '.wbf-c20 .wbf-row b{font-weight:600}.wbf-c20 .wbf-row small{display:block;color:#6b7280;font-size:11px}' +
          '.wbf-c20 .wbf-sw{pointer-events:auto;width:38px;height:22px;border-radius:11px;background:' + c + ';position:relative;flex:none;cursor:pointer;border:0;padding:0}' +
          '.wbf-c20 .wbf-sw::after{content:"";position:absolute;right:2px;top:2px;width:18px;height:18px;border-radius:50%;background:#fff}' +
          '.wbf-c20 .wbf-sw[aria-checked=false]{background:#cbd5e1}.wbf-c20 .wbf-sw[aria-checked=false]::after{right:auto;left:2px}' +
          '.wbf-c20 .wbf-news input{width:100%;border:1px solid #d1d5db;border-radius:6px;padding:10px 12px;margin:0 0 10px;pointer-events:auto;background:#fff}' +
          '.wbf-c20 .wbf-bell{left:16px;top:76px;width:340px;display:flex;gap:12px}' +
          '.wbf-c20 .wbf-chat{right:20px;bottom:76px;width:290px}.wbf-c20 .wbf-bub{position:absolute;right:20px;bottom:76px;width:56px;height:56px;border-radius:50%;background:' + c + ';color:' + ink + ';display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 6px 20px rgba(0,0,0,.3);pointer-events:auto;cursor:pointer}' +
          '.wbf-c20 .wbf-dot{position:absolute;right:-2px;top:-2px;background:#e11d48;color:#fff;border-radius:10px;font-size:11px;font-weight:700;padding:1px 6px}' +
          '.wbf-c20 .wbf-vid{left:20px;bottom:76px;width:300px;padding:0;overflow:hidden}' +
          '.wbf-c20 .wbf-screen{height:168px;background:linear-gradient(120deg,#0f172a,' + c + ',#0f172a);background-size:300% 100%;animation:wbfRainbow 6s linear infinite;display:flex;align-items:flex-end;justify-content:space-between;padding:8px 10px;color:#fff;font-size:12px}' +
          '.wbf-c20 .wbf-vid p{padding:8px 12px;margin:0;font-size:12px}' +
          '.wbf-c20 .wbf-pay{left:0;right:0;bottom:0;border-radius:16px 16px 0 0;padding:26px 24px 80px;text-align:center}' +
          '.wbf-c20 .wbf-fade{position:absolute;left:0;right:0;bottom:0;height:70vh;background:linear-gradient(transparent,#fff 60%);pointer-events:auto}' +
          '.wbf-c20 .wbf-tally{right:14px;top:70px;padding:6px 12px;border-radius:20px;background:#111827;color:#fff;font-size:12px;box-shadow:0 4px 14px rgba(0,0,0,.3)}' +
          '.wbf-c20 .wbf-tally *{color:#fff}' +
          '';
      },
      build: function (T) {
        var L = el('div', 'wbf-keep wbf-layer wbf-c20'); doc.body.appendChild(L);
        var partners = num(600 + hash(host) % 1200), done = 0, TOTAL = 7, timers = [];
        function later(f, ms) { var t = setTimeout(f, calm ? Math.min(ms, 300) : ms); timers.push(t); }
        eraCleanups.push(function () { timers.forEach(clearTimeout); w.removeEventListener('scroll', onScroll); });
        var tally = el('div', 'wbf-box wbf-tally'); L.appendChild(tally);
        function count() { done++; tally.textContent = 'Interruptions dismissed: ' + done + ' of ' + TOTAL + (done >= TOTAL ? ' \u2014 you may now read' : ''); }
        tally.textContent = 'Interruptions dismissed: 0 of ' + TOTAL;
        function box(cls, html) { var b = el('div', 'wbf-box ' + cls, html); L.appendChild(b); return quiet(b); }
        function gone(b) { if (b.parentNode) { b.parentNode.removeChild(b); count(); } }
        function x(b, then) { var k = el('button', 'wbf-x', '\u00d7'); k.type = 'button'; k.setAttribute('aria-label', 'Close'); k.addEventListener('click', function () { gone(b); if (then) then(); }); b.appendChild(k); }
        var letter = esc(PAGE.site.charAt(0).toUpperCase());

        // 1. open in the app
        var app = box('wbf-app', '<div class="wbf-icon">' + letter + '</div><span><b>' + esc(PAGE.site) + '</b><small>Open in the app for a better experience</small></span>');
        var open = el('button', 'wbf-go', 'OPEN'); open.type = 'button'; open.addEventListener('click', function () { open.textContent = 'Not installed'; }); app.appendChild(open); x(app);

        // 2. cookies: accepting takes one click; refusing takes a dialog and every switch
        var ck = box('wbf-cookie', '<div><h4>We value your privacy</h4><p>We and our ' + partners + ' partners store and access information on your device, such as cookies, and process personal data, such as unique identifiers, for personalised ads and content, ad and content measurement, audience research and services development. With your permission we and our partners may use precise geolocation data.</p></div><nav></nav>');
        var acc = el('button', 'wbf-go', 'Accept all'); acc.type = 'button';
        var man = el('button', 'wbf-meh', 'Manage options'); man.type = 'button';
        ck.querySelector('nav').appendChild(acc); ck.querySelector('nav').appendChild(man);
        acc.addEventListener('click', function () { gone(ck); });
        man.addEventListener('click', function () {
          var shade = el('div', 'wbf-shade'); L.appendChild(shade);
          var purposes = ['Store and/or access information on a device', 'Use limited data to select advertising', 'Create profiles for personalised advertising', 'Use profiles to select personalised advertising', 'Create profiles to personalise content', 'Use profiles to select personalised content', 'Measure advertising performance', 'Measure content performance', 'Understand audiences through statistics', 'Develop and improve services', 'Use limited data to select content', 'Ensure security, prevent and detect fraud', 'Deliver and present advertising and content', 'Match and combine data from other sources', 'Link different devices', 'Identify devices based on information transmitted automatically'];
          var m = box('wbf-modal', '<h4>Privacy preferences</h4><p>Your choices apply to ' + partners + ' vendors. Some vendors process your data on the basis of <b>legitimate interest</b>, which you can object to below. Scroll to the end to confirm.</p>');
          purposes.forEach(function (pp, i) {
            var r = el('div', 'wbf-row', '<span><b></b><small>' + (i % 3 === 2 ? 'Legitimate interest' : 'Consent') + ' \u00b7 ' + (40 + hash(pp) % 700) + ' vendors</small></span>');
            r.querySelector('b').textContent = pp;
            var sw = el('button', 'wbf-sw'); sw.type = 'button'; sw.setAttribute('role', 'switch'); sw.setAttribute('aria-checked', 'true'); sw.setAttribute('aria-label', pp);
            sw.addEventListener('click', function () { sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') === 'true' ? 'false' : 'true'); });
            r.appendChild(sw); m.appendChild(r);
          });
          var row = el('p', '', ''); row.style.cssText = 'margin-top:14px;display:flex;gap:8px;justify-content:space-between';
          var conf = el('button', 'wbf-go', 'Confirm my choices'); conf.type = 'button';
          var all = el('button', 'wbf-meh', 'Object to all'); all.type = 'button';
          all.addEventListener('click', function () { Array.prototype.forEach.call(m.querySelectorAll('.wbf-sw'), function (s2) { s2.setAttribute('aria-checked', 'false'); }); });
          conf.addEventListener('click', function () { m.parentNode.removeChild(m); shade.parentNode.removeChild(shade); gone(ck); });
          row.appendChild(all); row.appendChild(conf); m.appendChild(row);
        });

        // 3. the newsletter, a few seconds in
        later(function () {
          var shade = el('div', 'wbf-shade'); L.appendChild(shade);
          var nl = box('wbf-modal wbf-news', '<h4>Don\u2019t miss a thing</h4><p>Get the best of ' + esc(PAGE.site) + ' in your inbox, every day. Plus partner offers we think you\u2019ll love.</p><form><input type="email" placeholder="Your email address" aria-label="Email address"><button class="wbf-go" type="submit" style="width:100%">Sign me up</button></form>');
          var no = el('button', 'wbf-meh', 'No thanks, I prefer not to be informed'); no.type = 'button'; nl.appendChild(no);
          function close() { if (shade.parentNode) shade.parentNode.removeChild(shade); gone(nl); later(bell, 1500); }
          nl.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); nl.querySelector('p').textContent = 'Nothing was sent. This is 2020 as a museum piece.'; later(close, 1400); });
          no.addEventListener('click', close); x(nl, function () { if (shade.parentNode) shade.parentNode.removeChild(shade); later(bell, 1500); });
        }, 5000);

        // 4. notifications, asked for by the page itself
        function bell() {
          var b = box('wbf-bell', '<div class="wbf-icon">\uD83D\uDD14</div><div><h4>Stay in the loop?</h4><p>' + esc(PAGE.site) + ' would like to send you breaking updates.</p></div>');
          var row = el('div', ''); row.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;margin-top:4px';
          var l8 = el('button', 'wbf-meh', 'Maybe later'); l8.type = 'button'; var ok = el('button', 'wbf-go', 'Yes, notify me'); ok.type = 'button';
          l8.addEventListener('click', function () { gone(b); }); ok.addEventListener('click', function () { b.querySelector('p').textContent = 'Nothing will arrive: this is only a picture of 2020.'; later(function () { gone(b); }, 1400); });
          row.appendChild(l8); row.appendChild(ok); b.lastChild.appendChild(row);
        }

        // 5. the chat bubble
        later(function () {
          var bub = el('div', 'wbf-bub', '\uD83D\uDCAC<span class="wbf-dot">1</span>'); L.appendChild(bub);
          var chat = box('wbf-chat', '<h4>\uD83D\uDC4B Hi there!</h4><p>Have any questions? I\u2019m here to help.</p>'); chat.style.setProperty('bottom', '144px', 'important');
          x(chat);
          bub.addEventListener('click', function () {
            if (chat.parentNode) chat.querySelector('p').textContent = 'Thanks! An agent will be with you in 3\u20135 business days.';
            else if (bub.parentNode) bub.parentNode.removeChild(bub);
          });
        }, 9000);

        // 6 and 7. once you start reading: a video that follows you, then the paywall
        var vidShown = false, payShown = false;
        function onScroll() {
          var y = w.scrollY;
          if (!vidShown && y > 300) {
            vidShown = true;
            var v = box('wbf-vid', '<div class="wbf-screen"><span>\uD83D\uDD07 Sponsored</span><span class="wbf-t">0:15</span></div><p>Up next: you won\u2019t believe what happens</p>');
            var s = 15, t2 = setInterval(function () { s = s > 0 ? s - 1 : 15; var tt = v.querySelector('.wbf-t'); if (tt) tt.textContent = '0:' + two(s); }, 1000);
            eraCleanups.push(function () { clearInterval(t2); });
            x(v, function () { clearInterval(t2); });
          }
          if (!payShown && y > w.innerHeight * 1.2) {
            payShown = true;
            var fade = el('div', 'wbf-fade'); L.appendChild(fade);
            var pay = box('wbf-pay', '<h4>You\u2019ve read 3 of 3 free articles this month</h4><p>Subscribe for just $1 a week.* Cancel anytime.<br><small style="font-size:11px;color:#6b7280">*Billed as $4 every 4 weeks for the first year, then $25 every 4 weeks. Cancellation by phone, weekdays.</small></p>');
            var sub = el('button', 'wbf-go', 'Subscribe now'); sub.type = 'button'; sub.addEventListener('click', function () { pay.querySelector('p').textContent = 'No payment here. This is a museum piece.'; });
            var nn = el('button', 'wbf-meh', 'Not now'); nn.type = 'button';
            nn.addEventListener('click', function () { if (fade.parentNode) fade.parentNode.removeChild(fade); gone(pay); });
            pay.appendChild(sub); pay.appendChild(doc.createElement('br')); pay.appendChild(nn);
          }
        }
        w.addEventListener('scroll', onScroll, { passive: true });
      } }
  ]
});

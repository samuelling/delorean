// Live mode and link-following. Registered on every page (minus the exceptions) while live mode is
// on, and injected into a followed tab's next page.
// It runs before the page draws: the page is held blank for a moment so the modern version never
// flashes up, then the background worker applies the filter and the page is revealed.
(function () {
  if (window.top !== window || window.__waybackFilter || document.getElementById('wbf-pending')) return;
  var st = document.createElement('style');
  st.id = 'wbf-pending';
  st.textContent = 'body{opacity:0 !important}html::before{content:"Dialing\\2026";position:fixed;top:45%;left:0;right:0;text-align:center;font:15px Menlo,Consolas,monospace;color:#888;z-index:2147483647}';
  (document.documentElement || document).appendChild(st);
  function reveal() { var s = document.getElementById('wbf-pending'); if (s && s.parentNode) s.parentNode.removeChild(s); }
  var asked = false;
  function go() {
    if (asked) return;
    asked = true;
    if (document.querySelector('input[type=password]')) { reveal(); return; }     // never on sign-in pages
    try { chrome.runtime.sendMessage({ type: 'wbf-auto' }, function (r) { if (chrome.runtime.lastError || !r || !r.apply) reveal(); }); }
    catch (e) { reveal(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 120); });
  else go();
  setTimeout(reveal, 4000);                                                         // whatever happens, show the page
})();

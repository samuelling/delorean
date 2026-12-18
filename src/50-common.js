// ---- Shared by the eras ------------------------------------------------------------------------------
var NOWD = new Date();
var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dateIn(year) { return DAYS[NOWD.getDay()] + ', ' + MONTHS[NOWD.getMonth()] + ' ' + NOWD.getDate() + ', ' + year; }
function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function two(n) { return (n < 10 ? '0' : '') + n; }
function splashScreen(cssText, html) {
  var s = el('div', 'wbf-keep wbf-splash', html);
  s.style.cssText = cssText;
  doc.body.appendChild(s);
  return s;
}
// A timer that stops when the era or style changes.
function every(ms, f) { var t = setInterval(f, ms); eraCleanups.push(function () { clearInterval(t); }); return t; }
function rule(n, ch) { return new Array(n + 1).join(ch); }

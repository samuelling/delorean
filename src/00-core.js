// ---- Core: toggle, helpers, storage, and reading the page before touching it --------------------
// build.js wraps all src/NN-*.js files, in order, in one function. Everything here is local to it.

var KEY = '__waybackFilter';
var w = window, doc = document, root = doc.documentElement;

// Running the filter a second time turns it off.
if (w[KEY]) { w[KEY].off(); w[KEY] = null; return; }
if (!doc.body) return;

var O = w.__waybackOptions || {};
var cleanups = [];        // undone when the filter is switched off
var eraCleanups = [];     // undone every time the era changes

function el(tag, cls, html) {
  var e = doc.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
function clip(s, n) { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trim() + '\u2026' : s; }

// ---- Storage: the extension's own store when there is one, else this site's localStorage --------
var ext = null;
try { if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id && chrome.storage) ext = chrome; } catch (e) {}
function sget(key, def, cb) {
  if (ext) {
    try { ext.storage.local.get([key], function (r) { cb(r && r[key] !== undefined ? r[key] : def); }); return; } catch (e) {}
  }
  try { var v = w.localStorage.getItem('wbf:' + key); cb(v == null ? def : JSON.parse(v)); } catch (e2) { cb(def); }
}
function sset(key, val) {
  if (ext) { try { var o = {}; o[key] = val; ext.storage.local.set(o); return; } catch (e) {} }
  try { w.localStorage.setItem('wbf:' + key, JSON.stringify(val)); } catch (e2) {}
}
function tell(msg) { if (ext) { try { ext.runtime.sendMessage(msg); } catch (e) {} } }

// ---- Reading the page --------------------------------------------------------------------------
// Modern pages keep a lot in the DOM that you never see: closed menus, dialogs, screen-reader text,
// off-canvas drawers. Every era flattens the layout, which would dig all of that up, so first note
// what is hidden right now (data-wbf-hide), what is laid out with flex/grid (data-wbf-flat), what
// is faded out waiting for a scroll animation (data-wbf-show) and which images are real pictures
// (data-wbf-pic). The marks are the same for every era, so switching eras never re-reads the page.
var seen = 0, picCount = 0;
var seenSet = new WeakSet();                 // elements already read, kept off the DOM so pages don't notice
function mark(n, attr, val) {
  n.setAttribute(attr, val == null ? '1' : val);
  cleanups.push(function () { n.removeAttribute(attr); });
}
function frame(im) {
  if (im.hasAttribute('data-wbf-pic') || im.closest('.wbf-keep')) return;
  if (/\.gif(\?|$)/i.test(im.currentSrc || im.src || '')) return;                 // animated GIFs stay un-mangled
  if (Math.max(im.naturalWidth || 0, im.width || 0) >= 120) {
    mark(im, 'data-wbf-pic');
    im.style.setProperty('--wbf-i', String(Math.min(picCount++, 12)));           // staggers the dial-up reveal
  }
}
// `layout` is true when the page's own layout is in force (our stylesheet absent or switched off),
// so position and size still mean what the page intended.
function hiddenNow(n, cs, layout) {
  if (cs.visibility === 'hidden' || cs.visibility === 'collapse') return true;
  var out = cs.position === 'absolute' || cs.position === 'fixed';
  if (parseFloat(cs.opacity) === 0) {
    if (!layout || out) return true;
    var r0 = n.getBoundingClientRect();
    if (r0.height < 40) return true;
    mark(n, 'data-wbf-show');                                                     // scroll-reveal content: keep it
    return false;
  }
  if (!layout) return false;
  var r = n.getBoundingClientRect();
  var clips = cs.overflowX !== 'visible' || cs.overflowY !== 'visible';
  if (clips && (r.width < 1 || r.height < 1)) return true;                        // collapsed panels
  if (out) {
    if (clips && (r.width < 3 || r.height < 3)) return true;                      // screen-reader-only text
    if (cs.clipPath && cs.clipPath !== 'none' && /inset\(\s*(50%|100%)/.test(cs.clipPath)) return true;
    if (cs.clip && /rect\(\s*0(px)?[, ]+0(px)?[, ]+0(px)?[, ]+0(px)?\s*\)/.test(cs.clip)) return true;
    var x = r.left + w.scrollX, y = r.top + w.scrollY;
    if (x + r.width <= 0 || y + r.height <= 0 || x >= root.scrollWidth) return true;   // parked off-screen
  }
  return false;
}
var bodyText = (doc.body.innerText || '').length || 1;
var AD_WORDS = /^(skip )?(advertisement|sponsored|sponsored content|paid post|ad)$/i;
var AD_NAME = /(^|[\s_-])(ad|ads|adslot|advert|advertisement|sponsor|sponsored|promo|banner-ad)([\s_-]|$)/i;
// Page furniture that only makes sense in the modern layout: overlays pinned to the window, empty
// ad slots and their labels, and buttons that are only an icon.
function clutter(n, cs, layout, tag) {
  if (layout && cs.position === 'fixed' && (n.innerText || '').length < bodyText * 0.3) return true;
  var text = (n.textContent || '').trim();
  if (text.length < 40) {
    if (AD_WORDS.test(text)) return true;
    var nm = (typeof n.className === 'string' ? n.className : '') + ' ' + (n.id || '');
    if (nm.length > 1 && AD_NAME.test(nm) && !n.querySelector('img,video,a[href]')) return true;
  }
  var role = n.getAttribute('role');
  if ((tag === 'BUTTON' || role === 'button') && !text && !n.querySelector('img')) return true;
  if (text.length < 3 && (role === 'tablist' || role === 'tab' || role === 'progressbar' || role === 'slider' || role === 'scrollbar')) return true;   // carousel dots and the like
  return false;
}
function widget(n, layout) {
  var r = layout ? n.getBoundingClientRect() : null;
  if (r && r.height > root.scrollHeight * 0.5) return false;                      // that's the whole app, not a widget
  if (n.shadowRoot) return true;
  return !!r && r.height > 300 && (n.textContent || '').trim().length < 80;
}
// Many sites set their headlines in <p> or <span>. Without the page's type sizes those would sink
// into the body text, so note what looked like a heading: data-wbf-h="1|2|3" is styled as h1-h3.
function headingByLook(n, cs, tag) {
  var fs = parseFloat(cs.fontSize);
  if (!(fs >= 17.5) || /^H[1-6]$/.test(tag)) return;
  var wt = parseInt(cs.fontWeight, 10) || 400;
  var lvl = fs >= 30 ? 1 : fs >= 22 ? 2 : wt >= 600 ? 3 : 0;
  if (!lvl) return;
  var own = 0;
  for (var c = n.firstChild; c; c = c.nextSibling) if (c.nodeType === 3) own += c.nodeValue.trim().length;
  if (own < 12 || own > 200 || n.closest('h1,h2,h3,h4,h5,h6,[data-wbf-h],button,label')) return;
  mark(n, 'data-wbf-h', String(lvl));
}
function scan(node, layout) {
  var kids = node.children || [];
  for (var i = 0; i < kids.length; i++) {
    var n = kids[i];
    if (seen > 25000) return;
    if (n.hasAttribute('data-wbf-hide') || (n.classList && n.classList.contains('wbf-keep'))) continue;
    var tag = n.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE' || tag === 'NOSCRIPT' || tag === 'svg') continue;
    if (seenSet.has(n)) { scan(n, layout); continue; }
    seen++;
    var cs = w.getComputedStyle(n);
    if (cs.display === 'none') continue;                                          // not marked: it may be shown later
    seenSet.add(n);
    if (hiddenNow(n, cs, layout) || clutter(n, cs, layout, tag)) { mark(n, 'data-wbf-hide'); continue; }
    // Players, frames and self-contained widgets can't be restyled from outside: box them, don't enter.
    if (tag === 'VIDEO' || tag === 'IFRAME' || tag === 'OBJECT' || tag === 'EMBED' || tag === 'CANVAS' || (tag.indexOf('-') > 0 && widget(n, layout))) {
      mark(n, 'data-wbf-embed');
      continue;
    }
    if (layout) headingByLook(n, cs, tag);
    var d = cs.display;
    if (d === 'flex' || d === 'grid' || d === 'inline-flex' || d === 'inline-grid') mark(n, 'data-wbf-flat');
    if (tag === 'IMG') frame(n);
    scan(n, layout);
  }
}
scan(doc.body, true);

// The site's own banner, which eras with a masthead of their own replace.
(function () {
  var heads = doc.querySelectorAll('header, [role=banner]');
  for (var i = 0; i < heads.length; i++) {
    var h = heads[i];
    if (h.closest('.wbf-keep') || h.closest('main, article, section, [data-wbf-hide]')) continue;
    if ((h.innerText || '').trim().length < 700) mark(h, 'data-wbf-head');       // visible text only: a banner, not an article header
    break;
  }
})();
// ---- What the page is, in a form every era can reuse ---------------------------------------------
function visibleText(a) { return clip(a.textContent || a.getAttribute('aria-label') || '', 60); }
function gatherNav() {
  var out = [], seenText = {}, used = [];
  function take(scope, allowHidden) {
    var as = scope.querySelectorAll('a[href]');
    var got = 0;
    for (var i = 0; i < as.length && out.length < 16; i++) {
      var a = as[i], t = visibleText(a), href = a.getAttribute('href') || '';
      if (t.length < 2 || t.length > 26 || href === '#' || /^javascript:/i.test(href)) continue;
      if (!allowHidden && a.closest('[data-wbf-hide]')) continue;
      var k = t.toLowerCase();
      if (seenText[k]) continue;
      seenText[k] = 1; out.push({ t: t, h: a.href }); got++;
    }
    return got;
  }
  var navs = doc.querySelectorAll('nav, [role=navigation]');
  for (var pass = 0; pass < 2 && out.length < 6; pass++) {
    for (var i = 0; i < navs.length && out.length < 16; i++) {
      if (navs[i].closest('.wbf-keep') || navs[i].closest('footer')) continue;
      if (pass === 0 && navs[i].closest('[data-wbf-hide]')) continue;
      if (take(navs[i], pass === 1) && used.indexOf(navs[i]) < 0) used.push(navs[i]);
    }
  }
  if (out.length < 4) {
    var hd = doc.querySelector('header');
    if (hd && !hd.closest('.wbf-keep')) take(hd, false);
    used = [];                                              // don't hide a whole header: the logo lives there
  }
  if (out.length < 4) return [];
  used.forEach(function (n) { if (!n.closest('[data-wbf-hide]')) mark(n, 'data-wbf-nav'); });
  return out;
}
function gatherHeads() {
  var out = [], seenText = {};
  var hs = doc.querySelectorAll('h1, h2, h3, [data-wbf-h]');
  for (var i = 0; i < hs.length && out.length < 10; i++) {
    var h = hs[i];
    if (h.closest('.wbf-keep') || h.closest('[data-wbf-hide]') || h.closest('nav') || h.closest('footer') || h.closest('[data-wbf-head]')) continue;
    var t = clip(h.textContent || '', 110);
    if (t.length < 12 || seenText[t]) continue;
    seenText[t] = 1;
    var a = h.closest('a[href]') || h.querySelector('a[href]');
    var p = null, box = h.parentNode;
    for (var up = 0; up < 3 && box && !p; up++, box = box.parentNode) {
      var ps = box.querySelectorAll ? box.querySelectorAll('p') : [];
      for (var j = 0; j < ps.length; j++) { if ((ps[j].textContent || '').trim().length > 40 && !ps[j].contains(h) && !ps[j].closest('[data-wbf-hide]')) { p = ps[j]; break; } }
    }
    out.push({ t: t, h: a ? a.href : '', p: p ? clip(p.textContent, 170) : '' });
  }
  return out;
}
function gatherActions() {
  var out = [], seenText = {};
  var want = /^(subscribe|sign ?in|log ?in|sign ?up|register|search|donate|buy|shop|cart|checkout|contact|download|get started|join|book|play|listen|watch|share|follow|apply)\b/i;
  var els = doc.querySelectorAll('a[href], button, input[type=submit]');
  for (var i = 0; i < els.length && out.length < 8; i++) {
    var e = els[i];
    if (e.closest('.wbf-keep')) continue;
    var t = clip(e.textContent || e.value || e.getAttribute('aria-label') || '', 24);
    if (!want.test(t)) continue;
    var k = t.toLowerCase();
    if (seenText[k]) continue;
    seenText[k] = 1; out.push({ t: t, h: e.href || '' });
  }
  if (doc.querySelector('input[type=search], form[role=search]') && !seenText.search) out.push({ t: 'Search', h: '' });
  return out;
}
var meta = doc.querySelector('meta[property="og:site_name"]');
var host = (w.location.hostname || 'localhost').replace(/^www\./, '');
var PAGE = {
  host: host,
  title: doc.title || host,
  site: clip((meta && meta.getAttribute('content')) || (doc.title || '').split(/\s[|\u2013\u2014\u00b7-]\s/).sort(function (a, b) { return a.length - b.length; })[0] || host, 40) || host,
  nav: gatherNav(),
  heads: gatherHeads(),
  actions: gatherActions(),
  words: (doc.body.innerText || '').split(/\s+/).length,
  links: doc.links.length,
  imgs: doc.images.length,
  forms: doc.forms.length
};

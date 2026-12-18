/*!
 * Wayback Filter. Turn the era dial on any web page: 1985 BBS, 1993, 1996, 1999 GeoCities, 2002,
 * 2006, 2009, 2014, now, and two guesses at 2030 and 2040.
 * No servers, no AI, no dependencies. Runs as a Chrome extension or a bookmarklet.
 * Running it a second time on the same page undoes it. Source: src/ (this file is generated).
 */
(function () {
// ===== 00-core.js =====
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

// ===== 10-sprites.js =====
// ---- Animated pixel art, drawn in code -----------------------------------------------------------
// The spinning @, the flames and friends are small canvases redrawn a few times a second and scaled
// up with hard pixels, so they look like period GIFs. Drawing them here instead of shipping image
// files means they work in the bookmarklet too, and on sites that refuse outside images.
var sprites = [], spriteTimer = null, spriteFrame = 0;
function sprite(wd, ht, scale, draw, title) {
  var c = el('canvas', 'wbf-sprite');
  c.width = wd; c.height = ht;
  c.style.cssText = 'width:' + (wd * scale) + 'px;height:' + (ht * scale) + 'px;image-rendering:pixelated;vertical-align:middle;display:inline-block';
  if (title) { c.title = title; c.setAttribute('role', 'img'); c.setAttribute('aria-label', title); }
  var s = { c: c, g: c.getContext('2d'), draw: draw, state: {} };
  s.g.imageSmoothingEnabled = false;
  sprites.push(s);
  try { draw(s.g, 0, wd, ht, s.state); } catch (e) {}
  if (!spriteTimer) {
    spriteTimer = setInterval(function () {
      spriteFrame++;
      for (var i = sprites.length - 1; i >= 0; i--) {
        var p = sprites[i];
        if (!p.c.isConnected) { if (spriteFrame > 4) sprites.splice(i, 1); continue; }
        try { p.draw(p.g, spriteFrame, p.c.width, p.c.height, p.state); } catch (e) {}
      }
    }, 110);
  }
  return c;
}
function stopSprites() { if (spriteTimer) clearInterval(spriteTimer); spriteTimer = null; sprites = []; }
cleanups.push(stopSprites);

var FIRE = (function () {           // black -> red -> orange -> yellow -> white
  var p = [];
  for (var i = 0; i < 37; i++) {
    var t = i / 36;
    p.push('rgb(' + Math.min(255, Math.round(t * 3 * 255)) + ',' + Math.max(0, Math.min(255, Math.round((t * 3 - 1) * 255))) + ',' + Math.max(0, Math.min(255, Math.round((t * 3 - 2) * 255))) + ')');
  }
  return p;
})();
var ART = {
  // The classic demo-scene fire: heat rises from the bottom row and cools as it goes.
  fire: function (g, f, W, H, st) {
    var x, y, rounds = 1;
    if (!st.b) { st.b = new Uint8Array(W * H); rounds = H + 6; }               // start already burning
    var b = st.b;
    while (rounds--) {
      for (x = 0; x < W; x++) b[(H - 1) * W + x] = 36;
      for (y = 1; y < H; y++) for (x = 0; x < W; x++) {
        var src = y * W + x, r = (Math.random() * 3) | 0, dst = src - W - r + 1;
        if (dst < 0) dst = 0;
        b[dst] = Math.max(0, b[src] - (r & 1) - ((Math.random() * 4.6) | 0));
      }
    }
    g.clearRect(0, 0, W, H);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var v = b[y * W + x]; if (v > 2) { g.fillStyle = FIRE[v]; g.fillRect(x, y, 1, 1); } }
  },
  // Yellow-and-black barrier with marching stripes and two blinking lamps.
  barrier: function (g, f, W, H) {
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#222'; g.fillRect(6, H - 7, 3, 7); g.fillRect(W - 9, H - 7, 3, 7);
    g.fillStyle = '#fc0'; g.fillRect(0, 8, W, 10);
    g.fillStyle = '#111';
    for (var x = -20 + (f % 10); x < W + 10; x += 10) for (var k = 0; k < 10; k++) g.fillRect(x + k, 8 + k, 5, 1);
    g.fillStyle = '#111'; g.fillRect(0, 7, W, 1); g.fillRect(0, 18, W, 1);
    var on = (f >> 2) & 1;
    g.fillStyle = on ? '#f60' : '#630'; g.fillRect(5, 2, 5, 5);
    g.fillStyle = on ? '#630' : '#f60'; g.fillRect(W - 10, 2, 5, 5);
  },
  // Spinning @ sign.
  at: function (g, f, W, H) {
    g.clearRect(0, 0, W, H);
    var s = Math.cos(f * 0.45);
    g.save(); g.translate(W / 2, H / 2); g.scale(s || 0.05, 1);
    g.font = 'bold ' + (H - 2) + 'px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = s > 0 ? '#06c' : '#039'; g.fillText('@', 0, 1);
    g.restore();
  },
  // Envelope whose flap opens and shuts.
  mail: function (g, f, W, H) {
    g.clearRect(0, 0, W, H);
    var open = (f >> 2) & 1;
    g.fillStyle = '#fff'; g.fillRect(1, 6, W - 2, H - 8);
    g.strokeStyle = '#000'; g.lineWidth = 1; g.strokeRect(1.5, 6.5, W - 3, H - 9);
    g.beginPath();
    if (open) { g.moveTo(1.5, 6.5); g.lineTo(W / 2, 0.5); g.lineTo(W - 1.5, 6.5); g.fillStyle = '#ffd'; g.fill(); }
    else { g.moveTo(1.5, 6.5); g.lineTo(W / 2, H / 2 + 2); g.lineTo(W - 1.5, 6.5); }
    g.stroke();
    if (open) { g.fillStyle = '#c00'; g.fillRect(W / 2 - 3, 2, 6, 5); }
  },
  // Pulsing starburst with NEW! on it.
  burst: function (g, f, W, H) {
    g.clearRect(0, 0, W, H);
    var big = (f >> 1) & 1, cx = W / 2, cy = H / 2, R = big ? W / 2 - 1 : W / 2 - 3, r = R * 0.62;
    g.beginPath();
    for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12 + f * 0.1, q = i % 2 ? r : R; g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
    g.closePath(); g.fillStyle = big ? '#ff0' : '#f33'; g.fill(); g.strokeStyle = '#900'; g.stroke();
    g.font = 'bold 9px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = big ? '#c00' : '#ff0'; g.fillText('NEW!', cx, cy + 1);
  },
  // Rotating globe: longitude bands of "land" slide across a blue disc.
  globe: function (g, f, W, H) {
    g.clearRect(0, 0, W, H);
    var R = W / 2 - 1, cx = W / 2, cy = H / 2;
    for (var y = -R; y <= R; y++) for (var x = -R; x <= R; x++) {
      if (x * x + y * y > R * R) continue;
      var lat = Math.asin(y / R), lon = Math.asin(x / (R * Math.cos(lat) || 1)) + f * 0.12;
      var land = Math.sin(lon * 2.1) * Math.cos(lat * 3.3) + Math.sin(lon * 0.9 + lat * 2.4) * 0.6 > 0.35;
      var shade = x + y > R * 0.7;
      g.fillStyle = land ? (shade ? '#063' : '#0a4') : (shade ? '#027' : '#05c');
      g.fillRect(cx + x, cy + y, 1, 1);
    }
  },
  // Dot-com banner ad that cannot make up its mind.
  banner: function (g, f, W, H) {
    var ph = (f >> 3) % 3, flash = (f >> 1) & 1;
    g.fillStyle = ['#00c', '#c00', '#060'][ph]; g.fillRect(0, 0, W, H);
    g.fillStyle = flash ? '#ff0' : '#fff'; g.fillRect(0, 0, W, 2); g.fillRect(0, H - 2, W, 2); g.fillRect(0, 0, 2, H); g.fillRect(W - 2, 0, 2, H);
    g.font = 'bold 13px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = flash ? '#ff0' : '#fff';
    g.fillText(['YOU ARE VISITOR 1,000,000!', 'CLICK HERE TO CLAIM', 'FREE* INTERNET FOR LIFE'][ph], W / 2 - 22, H / 2 + 1);
    g.fillStyle = '#ccc'; g.fillRect(W - 50, 6, 42, H - 12); g.fillStyle = '#fff'; g.fillRect(W - 50, 6, 42, 1); g.fillRect(W - 50, 6, 1, H - 12);
    g.fillStyle = '#000'; g.font = 'bold 9px Arial, sans-serif'; g.fillText('OK', W - 29, H / 2 + 1);
  },
  // Twinkling glitter strip.
  glitter: function (g, f, W, H) {
    g.clearRect(0, 0, W, H);
    for (var i = 0; i < W * H / 9; i++) {
      var x = (Math.random() * W) | 0, y = (Math.random() * H) | 0;
      g.fillStyle = ['#fff', '#f9f', '#9ff', '#ff9', '#f6c'][(Math.random() * 5) | 0];
      g.fillRect(x, y, 1, 1);
      if (Math.random() < 0.25) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }
    }
  },
  // Modem lights for the BBS status line.
  modem: function (g, f, W, H) {
    g.fillStyle = '#111'; g.fillRect(0, 0, W, H);
    for (var i = 0; i < 6; i++) {
      var on = i === 0 || i === 3 || (i === 4 ? Math.random() < 0.6 : i === 5 ? Math.random() < 0.3 : (f >> 3) & 1);
      g.fillStyle = on ? '#f33' : '#400'; g.fillRect(3 + i * 7, 2, 4, 3);
    }
  }
};

// ===== 20-audio.js =====
// ---- Sound: a few original chiptune loops and a synthesized modem handshake ---------------------
// Browsers only allow sound after a click, so music starts from the splash screen or the bar's
// music button, never by itself.
var AC = w.AudioContext || w.webkitAudioContext;
var snd = { ctx: null, timer: null, on: false, tune: null, step: 0 };
var TUNES = {
  // bouncy C-major arpeggios: the personal home page
  homepage: { ms: 190, wave: 'square', vol: 0.035, hat: false,
    lead: [72, 0, 76, 79, 84, 79, 76, 79, 77, 0, 81, 84, 89, 84, 81, 84, 79, 0, 83, 86, 91, 86, 83, 86, 84, 83, 79, 76, 72, 0, 0, 0],
    bass: [48, 48, 53, 53, 55, 55, 48, 48] },
  // A-minor and a little moody: the portal after hours
  midnight: { ms: 230, wave: 'triangle', vol: 0.06, hat: false,
    lead: [69, 72, 76, 72, 81, 0, 79, 76, 77, 76, 72, 69, 71, 0, 0, 0, 65, 69, 72, 69, 77, 0, 76, 72, 71, 68, 64, 68, 69, 0, 0, 0],
    bass: [45, 45, 41, 41, 38, 38, 40, 40] },
  // chugging power-pop: the profile song
  profile: { ms: 150, wave: 'sawtooth', vol: 0.03, hat: true,
    lead: [76, 76, 0, 76, 79, 0, 76, 0, 74, 74, 0, 74, 78, 0, 74, 0, 72, 72, 0, 72, 76, 0, 72, 0, 71, 0, 74, 0, 78, 0, 0, 0],
    bass: [40, 40, 38, 38, 36, 36, 35, 35] },
  // slow sine bells: everything after 2008
  ambient: { ms: 420, wave: 'sine', vol: 0.06, hat: false, long: true,
    lead: [60, 0, 0, 67, 0, 0, 72, 0, 0, 74, 0, 0, 67, 0, 0, 0, 57, 0, 0, 64, 0, 0, 69, 0, 0, 72, 0, 0, 64, 0, 0, 0],
    bass: [36, 36, 36, 36, 33, 33, 33, 33] }
};
function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function beep(freq, at, dur, type, vol) {
  var c = snd.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, at);
  g.gain.exponentialRampToValueAtTime(0.0004, at + dur);
  o.connect(g); g.connect(c.destination);
  o.start(at); o.stop(at + dur + 0.02);
}
function hiss(at, dur, vol, freq) {
  var c = snd.ctx, n = Math.max(1, Math.floor(c.sampleRate * dur)), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  var s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
  s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq || 6000; f.Q.value = 0.8;
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0004, at + dur);
  s.connect(f); f.connect(g); g.connect(c.destination); s.start(at);
}
function ensureAudio() {
  if (!AC) return false;
  if (!snd.ctx) { try { snd.ctx = new AC(); } catch (e) { return false; } }
  if (snd.ctx.state === 'suspended') { try { snd.ctx.resume(); } catch (e2) {} }
  return true;
}
function stopMusic() {
  snd.on = false;
  if (snd.timer) clearInterval(snd.timer);
  snd.timer = null;
}
function playMusic(id) {
  if (!ensureAudio()) return false;
  stopMusic();
  var T = TUNES[id] || TUNES.homepage;
  snd.tune = id; snd.on = true; snd.step = 0;
  snd.timer = setInterval(function () {
    var c = snd.ctx, t = c.currentTime + 0.02, i = snd.step++, sec = T.ms / 1000;
    var m = T.lead[i % T.lead.length];
    if (m) beep(hz(m), t, sec * (T.long ? 5 : 1.1), T.wave, T.vol);
    if (i % 2 === 0) beep(hz(T.bass[(i >> 2) % T.bass.length]), t, sec * 1.8, T.long ? 'sine' : 'triangle', T.vol * 1.5);
    if (T.hat && i % 2 === 1) hiss(t, 0.04, T.vol * 0.9, 8000);
  }, T.ms);
  return true;
}
// Dial tone, seven touch-tones, answer tone, then the carrier negotiation screech. All synthesized.
function playModem() {
  if (!ensureAudio()) return 0;
  var c = snd.ctx, t = c.currentTime + 0.05, v = 0.035;
  beep(350, t, 0.7, 'sine', v); beep(440, t, 0.7, 'sine', v); t += 0.8;
  var rows = [697, 770, 852, 941], cols = [1209, 1336, 1477];
  for (var i = 0; i < 7; i++) { beep(rows[(i * 3 + 1) % 4], t, 0.08, 'sine', v); beep(cols[(i * 2) % 3], t, 0.08, 'sine', v); t += 0.12; }
  t += 0.5; beep(2100, t, 0.9, 'sine', v); t += 1.0;
  for (var k = 0; k < 10; k++) { beep(k % 2 ? 1270 : 1070, t, 0.07, 'square', v * 0.5); beep(k % 2 ? 2225 : 2025, t, 0.07, 'square', v * 0.4); t += 0.07; }
  hiss(t, 0.5, v * 1.6, 1800); beep(1800, t, 0.5, 'sawtooth', v * 0.4); t += 0.5;
  hiss(t, 1.1, v * 2, 3000); beep(980, t, 1.1, 'square', v * 0.3); beep(1650, t + 0.2, 0.9, 'square', v * 0.3); t += 1.1;
  return (t - c.currentTime) * 1000;
}
cleanups.push(function () { stopMusic(); if (snd.ctx) { try { snd.ctx.close(); } catch (e) {} } snd.ctx = null; });

// ===== 30-engine.js =====
// ---- Engine: the shared stylesheet, the era registry, and switching between eras ----------------
//
// How the styles win. Everything goes in three cascade layers, and every declaration is !important.
// For !important declarations, a layer beats anything outside layers, and an earlier layer beats a
// later one. So: wbftop (structure) > wbfera (the look) > wbfbase (the strip-down) > the page's own
// CSS, including its !important utility classes, whatever their specificity.

var calm = false;
try { calm = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

// Lets every h1-h3 rule also style the elements that only looked like headings (data-wbf-h).
function H(css) { return css.replace(/(^|[\s,{}>+~(])h([1-3])(?=[\s,{:.>+~)\[]|$)/g, '$1:is(h$2,[data-wbf-h="$2"])'); }
// Adds !important to every declaration in a CSS string (keyframes are kept out of these strings).
function I(css) { return css.replace(/([^;{}]+:[^;{}]+)(;|(?=}))/g, '$1 !important$2'); }

var KEEP = ':not([class*="wbf-"]):not(.wbf-keep *)';
var ALL = ':where(body *:not(svg):not(svg *)' + KEEP + ')';
var BOX = ':where(body :is(div,section,article,main,aside,nav,header,footer,form,figure,figcaption,ul,ol,li,dl,dd,dt,details,summary,fieldset,label,picture,span,a,p,h1,h2,h3,h4,h5,h6,blockquote)' + KEEP + ')';

var KEYFRAMES =
  '@keyframes wbfBlink{50%{opacity:0}}' +
  '@keyframes wbfRainbow{to{background-position:200% 0}}' +
  '@keyframes wbfScroll{to{transform:translateX(-100%)}}' +
  '@keyframes wbfLoad{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}' +
  '@keyframes wbfCursor{50%{background:transparent;color:inherit}}' +
  '@keyframes wbfPulse{50%{transform:scale(1.06)}}';

var BASE =
  'html{overflow-x:hidden}html,body{height:auto;min-height:0;max-width:none}' +
  'body{overflow:visible;position:relative;margin:0 auto;float:none;width:auto;min-width:0;transform:none;display:block;text-align:left;font-weight:normal;font-style:normal;letter-spacing:0;zoom:1;box-sizing:border-box}' +
  // 1. strip the modern styling off every element of the page (never off our own, marked wbf-*)
  ALL + '{background-image:none;background-color:transparent;color:inherit;box-shadow:none;text-shadow:none;border-radius:0;' +
    'font-family:inherit;font-size:inherit;line-height:inherit;font-weight:inherit;font-style:inherit;letter-spacing:0;word-spacing:0;text-transform:none;text-indent:0;white-space:normal;' +
    'transition:none;animation:none;backdrop-filter:none;filter:none;opacity:1;mask:none;clip-path:none;-webkit-text-fill-color:currentcolor;' +
    'position:static;float:none;transform:none;inset:auto;max-width:100%;text-align:inherit;outline:0;columns:auto}' +
  // 2. flatten boxes: no fixed sizes, no clipping, no borders, no spacing of their own
  BOX + '{margin:0;padding:0;min-height:0;height:auto;max-height:none;width:auto;min-width:0;overflow:visible;border:0;aspect-ratio:auto}' +
  ':where(body *' + KEEP + ')::before,:where(body *' + KEEP + ')::after{content:none}' +
  // 3. sensible document defaults that an era can restyle
  ':where(body) :is(b,strong,th,h1,h2,h3,h4,h5,h6){font-weight:bold}' +
  ':where(body) :is(i,em,cite,dfn){font-style:italic}' +
  ':where(body) :is(p,blockquote,figure){margin:.6em 0}' +
  ':where(body) :is(h1,h2,h3,h4,h5,h6){margin:.8em 0 .35em;line-height:1.15}' +
  ':where(body) :is(ul,ol){margin:.5em 0;padding-left:1.6em;list-style:disc outside}' +
  ':where(body) ol{list-style:decimal outside}' +
  ':where(body) li{display:list-item;margin:.15em 0}' +
  ':where(body) :is(pre,pre *,textarea){white-space:pre-wrap}' +
  ':where(body) :is(img,video,canvas,iframe,embed,object){max-width:100%}' +
  ':where(body) img[data-wbf-pic]{width:auto;height:auto;max-width:min(100%,340px);display:block;margin:8px auto;object-fit:contain}' +
  ':where(body) svg{max-width:min(100%,160px);max-height:160px;position:static;transform:none}' +
  ':where(body) :is(table){max-width:100%;width:auto;border-collapse:separate}' +
  ':where(body) :is(td,th){white-space:normal;overflow-wrap:anywhere;padding:3px 5px;vertical-align:top}' +
  ':where(body) :is(button,input,select,textarea){position:static;transform:none;max-width:100%;box-shadow:none;border-radius:0;text-shadow:none;background-image:none;font-size:13px;height:auto;min-height:0;width:auto;margin:2px;letter-spacing:0;text-transform:none}' +
  ':where(body) a{cursor:pointer}' +
  '[data-wbf-flat],[data-wbf-h]{display:block}' +
  '[data-wbf-embed]{display:block;max-width:min(100%,480px);max-height:300px;overflow:hidden;margin:8px auto;position:static}';

var TOPCSS =
  '[data-wbf-hide]{display:none}' +
  'html[data-wbf-navhide] [data-wbf-nav],html[data-wbf-headhide] [data-wbf-head],html[data-wbf-noembed] [data-wbf-embed]{display:none}' +
  '.wbf-keep,.wbf-keep *{box-sizing:border-box}' +
  '.wbf-side{position:absolute;left:8px;width:var(--wbf-side,150px);margin:0}' +
  'html.wbf-has-side body{padding-left:calc(var(--wbf-side,150px) + 20px)}' +
  'html.wbf-has-side .wbf-top{margin-left:calc(-1 * (var(--wbf-side,150px) + 12px))}' +
  'html[data-wbf-dial] img[data-wbf-pic]{animation:wbfLoad 2.4s steps(12) both;animation-delay:calc(var(--wbf-i,0) * .35s)}' +
  'html[data-wbf-dither="websafe"] img[data-wbf-pic]{filter:url(#wbf-websafe);image-rendering:pixelated}' +
  'html[data-wbf-dither="ansi"] img[data-wbf-pic]{filter:url(#wbf-ansi);image-rendering:pixelated}' +
  'html[data-wbf-dither="gray"] img[data-wbf-pic]{filter:url(#wbf-gray);image-rendering:pixelated}' +
  '.wbf-blink{animation:wbfBlink 1s steps(1) infinite}' +
  'html.wbf-calm .wbf-blink,html.wbf-calm .wbf-marquee span,html.wbf-calm img[data-wbf-pic]{animation:none}' +
  '.wbf-marquee{overflow:hidden;white-space:nowrap}' +
  '.wbf-marquee span{display:inline-block;padding-left:100%;animation:wbfScroll 16s linear infinite}' +
  '.wbf-splash{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;padding:20px;margin:0}' +
  '.wbf-sparkle{position:fixed;pointer-events:none;z-index:2147483645;transition:transform .8s ease-in,opacity .8s ease-in}';

// Dithering filters: add a little noise, then snap each colour channel to a few levels. Six levels
// per channel is the 216-colour "web-safe" palette; two levels gives eight ANSI-ish colours.
function levels(n) { var a = []; for (var i = 0; i < n; i++) a.push((i / (n - 1)).toFixed(3)); return a.join(' '); }
function ditherFilter(id, n, amp, gray) {
  var t = levels(n);
  return '<filter id="' + id + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
    (gray ? '<feColorMatrix in="SourceGraphic" type="saturate" values="0" result="src"/>' : '<feOffset in="SourceGraphic" result="src"/>') +
    '<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="7" result="n"/>' +
    '<feComposite in="src" in2="n" operator="arithmetic" k1="0" k2="1" k3="' + amp + '" k4="' + (-amp / 2) + '" result="d"/>' +
    '<feComponentTransfer in="d"><feFuncR type="discrete" tableValues="' + t + '"/><feFuncG type="discrete" tableValues="' + t + '"/><feFuncB type="discrete" tableValues="' + t + '"/><feFuncA type="discrete" tableValues="1 1"/></feComponentTransfer>' +
    '</filter>';
}
var defs = el('div', 'wbf-keep');
defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
defs.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true">' +
  ditherFilter('wbf-websafe', 6, 0.3, false) + ditherFilter('wbf-ansi', 2, 1.5, false) + ditherFilter('wbf-gray', 4, 0.45, true) + '</svg>';
root.appendChild(defs);
cleanups.push(function () { if (defs.parentNode) defs.parentNode.removeChild(defs); });

var style = el('style');
style.setAttribute('data-wbf', '1');
(doc.head || root).appendChild(style);
cleanups.push(function () { if (style.parentNode) style.parentNode.removeChild(style); });

// ---- Era registry --------------------------------------------------------------------------------
var ERAS = [], ERA = {};
function era(def) { ERAS.push(def); ERA[def.id] = def; }
var cur = null;                  // the era now showing
var TOP = null, SIDE = null, FOOT = null;
var origTitle = doc.title;
var narrow = w.innerWidth < 640;

function clearEra() {
  eraCleanups.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
  [TOP, SIDE, FOOT].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
  TOP = SIDE = FOOT = null;
  Array.prototype.forEach.call(doc.querySelectorAll('.wbf-splash,.wbf-sparkle'), function (n) { n.parentNode.removeChild(n); });
  root.classList.remove('wbf-has-side');
  ['data-wbf-era', 'data-wbf-navhide', 'data-wbf-headhide', 'data-wbf-noembed', 'data-wbf-dial', 'data-wbf-dither'].forEach(function (a) { root.removeAttribute(a); });
  root.style.removeProperty('--wbf-side');
  doc.body.style.removeProperty('min-height');
  doc.title = origTitle;
}

function setEra(id, first) {
  var E = ERA[id] || ERA.geocities;
  clearEra();
  cur = E;
  root.setAttribute('data-wbf-era', E.id);
  if (E.id === 'now') {                                  // the present: the page exactly as it is
    style.textContent = '';
    if (bar) bar.update();
    return;
  }
  var theme = E.theme ? E.theme() : null;
  style.textContent = KEYFRAMES + '@layer wbftop,wbfera,wbfbase;' +
    '@layer wbfbase{' + I(H(BASE)) + '}' +
    '@layer wbfera{' + I(H(E.css(theme))) + '}' +
    '@layer wbftop{' + I(TOPCSS) + '}';

  TOP = el('div', 'wbf-keep wbf-top');
  SIDE = el('div', 'wbf-keep wbf-side');
  FOOT = el('div', 'wbf-keep wbf-foot');
  doc.body.insertBefore(TOP, doc.body.firstChild);
  doc.body.appendChild(FOOT);
  if (calm) root.classList.add('wbf-calm');
  if (E.navhide && PAGE.nav.length) root.setAttribute('data-wbf-navhide', '1');
  if (E.headhide) root.setAttribute('data-wbf-headhide', '1');
  if (E.noembed) root.setAttribute('data-wbf-noembed', '1');
  if (E.dialup && O.dialup !== false && !calm) root.setAttribute('data-wbf-dial', '1');
  if (E.dither) root.setAttribute('data-wbf-dither', E.dither);
  if (E.side) root.style.setProperty('--wbf-side', E.side + 'px');
  try { E.build({ top: TOP, side: narrow ? TOP : SIDE, foot: FOOT, theme: theme }); } catch (e) { if (w.console) console.warn('Wayback Filter:', e); }
  if (!narrow && SIDE.childNodes.length) {
    doc.body.appendChild(SIDE);
    root.classList.add('wbf-has-side');
    SIDE.style.setProperty('top', (TOP.offsetHeight + 10) + 'px', 'important');
    doc.body.style.setProperty('min-height', (TOP.offsetHeight + SIDE.offsetHeight + 60) + 'px', 'important');
  }
  doc.title = E.title ? E.title(origTitle) : origTitle;
  if (E.sparkles && O.sparkles !== false && !calm) sparkleTrail();
  if (snd.on) playMusic(E.tune || 'ambient');             // keep playing, in this era's style
  if (first && E.splash && O.splash !== false && !O.auto) E.splash(theme);
  if (bar) bar.update();
  w.scrollTo(0, 0);
}

// ---- Things several eras share -------------------------------------------------------------------
function sparkleTrail() {
  var marks = ['\u2726', '\u2727', '\u2605', '\u2736', '\u272A'], colors = ['#ff0', '#0ff', '#f0f', '#fff', '#f90', '#6f6'], last = 0;
  function move(e) {
    var now = Date.now();
    if (now - last < 40) return;
    last = now;
    var s = el('span', 'wbf-keep wbf-sparkle', pick(marks));
    s.style.cssText = 'font-size:' + (10 + Math.random() * 12) + 'px;color:' + pick(colors) + ';left:' + (e.clientX + Math.random() * 10 - 5) + 'px;top:' + (e.clientY + Math.random() * 10 - 5) + 'px;opacity:1';
    doc.body.appendChild(s);
    w.requestAnimationFrame(function () { s.style.transform = 'translateY(24px) scale(.2)'; s.style.opacity = '0'; });
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 900);
  }
  doc.addEventListener('mousemove', move, true);
  eraCleanups.push(function () { doc.removeEventListener('mousemove', move, true); });
}

// A list of the page's own navigation links, for sidebars, tab bars and tag clouds.
function navList(cls, max, wrap) {
  if (!PAGE.nav.length) return null;
  var box = el(wrap || 'ul', cls);
  PAGE.nav.slice(0, max || 14).forEach(function (n) {
    var a = el('a'); a.href = n.h; a.textContent = n.t;
    if (wrap === 'div' || wrap === 'p') { box.appendChild(a); box.appendChild(doc.createTextNode(' ')); }
    else { var li = el('li'); li.appendChild(a); box.appendChild(li); }
  });
  return box;
}

// Visitor counter that really counts: one per site, kept in local storage, on top of a made-up
// head start so it never reads "3".
var visits = null, visitWaiters = [];
sget('count:' + host, 0, function (n) {
  n = (parseInt(n, 10) || 0) + 1;
  sset('count:' + host, n);
  visits = 1000 + (hash(host) % 90000) + n;
  visitWaiters.splice(0).forEach(function (f) { f(visits); });
});
function withVisits(f) { if (visits != null) f(visits); else visitWaiters.push(f); }
function counter(digitCss, width) {
  var box = el('span', 'wbf-counter');
  withVisits(function (v) {
    box.innerHTML = String(v).padStart(width || 6, '0').split('').map(function (d) { return '<span style="' + digitCss + '">' + d + '</span>'; }).join('');
  });
  return box;
}

// Guestbook: entries are saved on this computer only, per site.
function guestbook(o) {
  var box = el('div', 'wbf-gb');
  box.innerHTML = '<div class="wbf-gb-title">' + esc(o.title) + '</div><div class="wbf-gb-list"></div>' +
    '<form class="wbf-gb-form"><input type="text" maxlength="30" aria-label="Your name" placeholder="' + esc(o.name || 'Your name') + '"> ' +
    '<input type="text" maxlength="140" size="28" aria-label="Your message" placeholder="' + esc(o.msg || 'Your message') + '"> <button type="submit">' + esc(o.button || 'Sign!') + '</button></form>' +
    '<div class="wbf-gb-note">' + esc(o.note || 'Entries stay on this computer.') + '</div>';
  var list = box.querySelector('.wbf-gb-list'), form = box.querySelector('form'), ins = form.querySelectorAll('input');
  var mine = [];
  function draw() {
    list.textContent = '';
    (o.seeds || []).concat(mine).slice(-8).forEach(function (en) {
      var row = el('div', 'wbf-gb-row');
      var who = el('b'); who.textContent = en.n + (o.sep || ': ');
      var what = el('span'); what.textContent = en.m;
      row.appendChild(who); row.appendChild(what);
      list.appendChild(row);
    });
  }
  sget('gb:' + host, [], function (arr) { mine = Array.isArray(arr) ? arr : []; draw(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = ins[0].value.trim() || 'Anonymous', m = ins[1].value.trim();
    if (!m) return;
    mine.push({ n: n.slice(0, 30), m: m.slice(0, 140), t: Date.now() });
    mine = mine.slice(-50);
    sset('gb:' + host, mine);
    ins[1].value = '';
    draw();
  });
  // keep typing here from setting off the page's keyboard shortcuts, or the era keys
  ['keydown', 'keyup', 'keypress'].forEach(function (t) { box.addEventListener(t, function (e) { e.stopPropagation(); }); });
  return box;
}

function tiled(inner, size) {
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '">' + inner + '</svg>';
  return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
}
var RAINBOW = 'linear-gradient(90deg,#f00,#fa0,#ff0,#0c0,#09f,#60f,#f0f)';

// ===== 40-bar.js =====
// ---- The era dial: a small control bar that stays put while the page around it changes decade ---
// It lives in a shadow root, so neither the page's CSS nor an era's CSS can restyle it.
var bar = null;
function makeBar() {
  var hostEl = el('div', 'wbf-keep wbf-bar-host');
  var css = { position: 'fixed', left: '50%', bottom: '14px', transform: 'translateX(-50%)', 'z-index': '2147483647', margin: '0', padding: '0', border: '0', background: 'none', width: 'auto', height: 'auto', display: 'block', opacity: '1', visibility: 'visible', filter: 'none', 'max-width': 'calc(100vw - 16px)' };
  Object.keys(css).forEach(function (k) { hostEl.style.setProperty(k, css[k], 'important'); });
  var sh = hostEl.attachShadow({ mode: 'open' });
  sh.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    '*{box-sizing:border-box}' +
    '.bar{display:flex;align-items:center;gap:4px;background:#15161a;color:#f1f1f4;border:1px solid #4a4b55;border-radius:999px;padding:5px 8px;' +
      'font:13px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.5);white-space:nowrap}' +
    'button,a{all:unset;box-sizing:border-box;cursor:pointer;padding:7px 10px;border-radius:999px;min-width:30px;min-height:30px;text-align:center;color:#f1f1f4;font:inherit;display:inline-flex;align-items:center;justify-content:center;gap:5px}' +
    'button:hover,a:hover{background:#2d2e37}' +
    'button:focus-visible,a:focus-visible{outline:2px solid #7fffd4;outline-offset:1px}' +
    'button[aria-pressed=true]{background:#1f5b4c}' +
    '.when{display:flex;flex-direction:column;align-items:center;min-width:150px;padding:0 4px}' +
    '.year{font:700 15px/1.1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#7fffd4;font-variant-numeric:tabular-nums}' +
    '.name{font-size:11px;color:#c9cad3}' +
    '.ticks{display:flex;gap:4px;align-items:center;padding:0 6px}' +
    '.ticks button{min-width:0;min-height:0;width:9px;height:9px;padding:0;border-radius:50%;background:#555661}' +
    '.ticks button.on{background:#7fffd4}' +
    '.ticks button.future{border-radius:2px}' +
    '.sep{width:1px;height:20px;background:#4a4b55;margin:0 2px}' +
    '.real{color:#9ccfff}' +
    '@media (max-width:760px){.ticks,.name{display:none}.when{min-width:52px}}' +
    '</style>' +
    '<div class="bar" role="toolbar" aria-label="Wayback Filter era dial">' +
      '<button class="prev" title="Earlier era  [" aria-label="Earlier era">\u25C0</button>' +
      '<div class="when" aria-live="polite"><span class="year"></span><span class="name"></span></div>' +
      '<button class="next" title="Later era  ]" aria-label="Later era">\u25B6</button>' +
      '<div class="ticks"></div>' +
      '<span class="sep"></span>' +
      '<button class="music" title="Music" aria-pressed="false">\u266A</button>' +
      '<a class="real" target="_blank" rel="noopener" title="Open the Internet Archive\u2019s real capture of this page"></a>' +
      '<button class="never" title="Never run Wayback Filter on this site">Never here</button>' +
      '<button class="quit" title="Back to the present (turn the filter off)" aria-label="Turn the filter off">\u2715</button>' +
    '</div>';
  var $ = function (q) { return sh.querySelector(q); };
  var ticks = $('.ticks');
  ERAS.forEach(function (E) {
    var b = el('button', E.future ? 'future' : '');
    b.title = E.label + ' \u00b7 ' + E.name; b.setAttribute('aria-label', E.label + ', ' + E.name);
    b.addEventListener('click', function () { choose(E.id); });
    ticks.appendChild(b);
  });
  function idx() { return ERAS.indexOf(cur); }
  function choose(id) { sset('era', id); tell({ type: 'wbf-era', era: id }); setEra(id, false); }
  function stepEra(d) { var i = Math.max(0, Math.min(ERAS.length - 1, idx() + d)); if (ERAS[i] !== cur) choose(ERAS[i].id); }
  $('.prev').addEventListener('click', function () { stepEra(-1); });
  $('.next').addEventListener('click', function () { stepEra(1); });
  $('.music').addEventListener('click', function () {
    if (snd.on) stopMusic(); else playMusic((cur && cur.tune) || 'ambient');
    update();
  });
  $('.quit').addEventListener('click', function () { if (w[KEY]) { w[KEY].off(); w[KEY] = null; } tell({ type: 'wbf-off' }); });
  $('.never').addEventListener('click', function () {
    tell({ type: 'wbf-exclude', host: w.location.hostname });
    if (w[KEY]) { w[KEY].off(); w[KEY] = null; }
    tell({ type: 'wbf-off' });
  });
  if (!ext) $('.never').style.display = 'none';
  function key(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (e.key === '[') stepEra(-1); else if (e.key === ']') stepEra(1);
  }
  doc.addEventListener('keydown', key, true);
  cleanups.push(function () { doc.removeEventListener('keydown', key, true); });

  function update() {
    var i = idx(), E = cur;
    $('.year').textContent = E.label;
    $('.name').textContent = E.name;
    $('.prev').disabled = i <= 0; $('.next').disabled = i >= ERAS.length - 1;
    $('.prev').style.opacity = i <= 0 ? '.35' : '1'; $('.next').style.opacity = i >= ERAS.length - 1 ? '.35' : '1';
    Array.prototype.forEach.call(ticks.children, function (b, k) { b.className = (ERAS[k].future ? 'future ' : '') + (k === i ? 'on' : ''); });
    $('.music').setAttribute('aria-pressed', snd.on ? 'true' : 'false');
    $('.music').title = snd.on ? 'Music is on. Click to stop it.' : 'Play this era\u2019s music';
    var real = $('.real');
    var here = w.location.origin + w.location.pathname;      // no query string or fragment: those can hold private tokens
    if (E.year >= 1996 && !E.future && E.id !== 'now' && /^https?:/.test(w.location.protocol)) {
      real.style.display = '';
      real.textContent = 'Real ' + E.year + ' \u2197';
      real.href = 'https://web.archive.org/web/' + E.year + '0615000000/' + here;
    } else if (!E.future && E.id !== 'now' && /^https?:/.test(w.location.protocol)) {
      real.style.display = '';
      real.textContent = 'Earliest capture \u2197';
      real.href = 'https://web.archive.org/web/19960101000000/' + here;
    } else {
      real.style.display = 'none';
    }
  }
  root.appendChild(hostEl);
  cleanups.push(function () { if (hostEl.parentNode) hostEl.parentNode.removeChild(hostEl); });
  return { update: update, el: hostEl };
}

// ===== 50-eras-early.js =====
// ---- Eras, part 1: before the browser wars ended ---------------------------------------------------
var NOWD = new Date();
var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function dateIn(year) { return DAYS[NOWD.getDay()] + ', ' + MONTHS[NOWD.getMonth()] + ' ' + NOWD.getDate() + ', ' + year; }
function splashScreen(cssText, html) {
  var s = el('div', 'wbf-keep wbf-splash', html);
  s.style.cssText = cssText;
  doc.body.appendChild(s);
  return s;
}

// 1985: you are not on the web. You dialed a phone number and a stranger's computer answered.
era({
  id: 'bbs', noembed: true, headhide: true, year: 1985, label: '1985', name: 'Dial-up BBS', tune: null, navhide: true, dither: 'ansi',
  title: function (t) { return PAGE.site + ' BBS \u00b7 Node 1'; },
  css: function () {
    return 'html,body{background:#000;color:#aaa}' +
      'body{font-family:"Perfect DOS VGA 437","IBM Plex Mono","Cascadia Mono",Menlo,Consolas,"Courier New",monospace;font-size:min(16px,1.95vw);line-height:1.25;max-width:82ch;padding:1ch 1ch 9ch;margin:0 auto}' +
      'h1,h2,h3,h4,h5,h6{font-size:inherit;color:#ff5;text-transform:uppercase;margin:1.25em 0 0;font-weight:normal}' +
      'h1::before,h2::before{content:"\\2550\\2550\\2561 ";color:#55f}h1::after,h2::after{content:" \\255E\\2550\\2550";color:#55f}' +
      'h3::before,h4::before{content:"\\2500\\2500 ";color:#55f}' +
      'p,blockquote,figure{margin:1.25em 0}' +
      'a:link,a:visited,a:link *,a:visited *{color:#5ff;text-decoration:none}a:hover,a:hover *,a:focus{background:#5ff;color:#000}' +
      'b,strong,th{color:#fff;font-weight:normal}i,em{font-style:normal;color:#5f5}' +
      'img:not([data-wbf-pic]),svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
      'img[data-wbf-pic]{max-width:min(100%,40ch);border:1px solid #555;margin:1.25em 0;padding:0}' +
      'hr{border:0;border-top:1px dashed #555;height:0;margin:1.25em 0;background:none}' +
      'ul,ol{list-style:none;padding-left:2ch}li::before{content:"\\25BA ";color:#5f5}' +
      'button,input,select,textarea{background:#000;color:#5f5;border:1px solid #5f5;font-family:inherit;font-size:inherit;padding:0 1ch}' +
      'table{border:1px solid #555}td,th{border:1px dotted #333}' +
      'pre,code,kbd{color:#5f5;background:#000;font-family:inherit}blockquote{border-left:2px solid #555;padding-left:2ch;margin-left:0}' +
      '.wbf-ansi{white-space:pre;line-height:1.15;overflow:hidden;color:#55f;margin:0}.wbf-ansi b{color:#fff}.wbf-ansi i{color:#ff5}.wbf-ansi u{color:#5f5;text-decoration:none}' +
      '.wbf-menu{columns:2;column-gap:4ch;margin:1.25em 0;padding:0;list-style:none}.wbf-menu li{margin:0;break-inside:avoid}.wbf-menu li::before{content:none}' +
      '.wbf-menu kbd{color:#ff5}' +
      '.wbf-cursor{background:#aaa;color:#000;animation:wbfCursor 1s steps(1) infinite}' +
      '.wbf-foot{margin-top:2.5em;color:#aaa}.wbf-dim{color:#555}';
  },
  build: function (T) {
    var W = 76, name = PAGE.site.toUpperCase().slice(0, 40);
    function row(a, b) { var gap = W - a.length - b.length; return '\u2551 ' + a + new Array(Math.max(1, gap + 1)).join(' ') + b + ' \u2551'; }
    var line = new Array(W + 3).join('\u2550');
    var title = '  ' + name + ' BBS', when = dateIn(1985) + '  ';
    var head = el('pre', 'wbf-ansi');
    head.innerHTML = '\u2554' + line + '\u2557\n' + row('', '') + '\n' +
      esc(row(title, 'Node 1 of 1  ')).replace(esc(title), '<b>' + esc(title) + '</b>') + '\n' +
      esc(row('  2400 baud \u00b7 8-N-1 \u00b7 ANSI \u00b7 SysOp: webmaster', when)).replace(esc(when), '<i>' + esc(when) + '</i>') + '\n' +
      row('', '') + '\n\u255A' + line + '\u255D';
    T.top.appendChild(head);
    var info = el('div', '');
    withVisits(function (v) { info.innerHTML = 'You are caller <b style="color:#fff">#' + v + '</b>. Time left today: <b style="color:#fff">42 min</b>. <span class="wbf-dim">' + PAGE.words + ' words waiting.</span>'; });
    T.top.appendChild(info);
    if (PAGE.nav.length) {
      var menu = el('ul', 'wbf-menu');
      PAGE.nav.slice(0, 16).forEach(function (n, i) {
        var li = el('li'), a = el('a');
        a.href = n.h; a.textContent = n.t;
        li.innerHTML = '<kbd>[' + String.fromCharCode(65 + i) + ']</kbd> ';
        li.appendChild(a); menu.appendChild(li);
      });
      var t = el('div', '', '\u2500\u2500\u2500 <span style="color:#ff5">MAIN MENU</span> \u2500\u2500\u2500');
      T.top.appendChild(t); T.top.appendChild(menu);
    }
    T.top.appendChild(el('div', '', 'Command (?=help): <span class="wbf-cursor">&nbsp;</span>'));
    T.top.appendChild(el('div', 'wbf-dim', new Array(W + 5).join('\u2500')));
    T.foot.appendChild(el('div', 'wbf-dim', new Array(W + 5).join('\u2500')));
    T.foot.appendChild(el('div', '', '<span style="color:#ff5">[N]</span>ext message  <span style="color:#ff5">[R]</span>eply  <span style="color:#ff5">[P]</span>age SysOp  <span style="color:#ff5">[G]</span>oodbye'));
    var lights = el('div', '');
    lights.appendChild(sprite(46, 7, 3, ART.modem, 'Modem lights'));
    lights.appendChild(doc.createTextNode('  HS AA CD OH RD SD'));
    T.foot.appendChild(lights);
    T.foot.appendChild(el('div', 'wbf-dim', 'Thank you for calling. Please hang up so others can connect.'));
  },
  splash: function () {
    var s = splashScreen('background:#000;color:#aaa;font:16px/1.4 Menlo,Consolas,"Courier New",monospace;align-items:flex-start;justify-content:flex-start;text-align:left;cursor:pointer',
      '<pre style="margin:0;font:inherit;color:#aaa;white-space:pre-wrap" class="wbf-log">ATZ\nOK\n</pre><div><span style="color:#ff5">[ CLICK TO DIAL ' + esc(PAGE.site.toUpperCase()) + ' BBS ]</span> <span class="wbf-cursor">&nbsp;</span></div>' +
      '<label style="margin-top:14px;font-size:13px;color:#777"><input type="checkbox" class="wbf-snd"' + (O.music !== false ? ' checked' : '') + '> modem speaker on</label>');
    var log = s.querySelector('.wbf-log'), dialed = false;
    s.querySelector('label').addEventListener('click', function (e) { e.stopPropagation(); });
    s.addEventListener('click', function () {
      if (dialed) { s.remove(); return; }
      dialed = true;
      s.lastChild.previousSibling.style.display = 'none';
      var sound = s.querySelector('.wbf-snd').checked ? playModem() : 0;
      var steps = [[0, 'ATDT 555-0199\n'], [900, 'RINGING\n'], [sound ? 2600 : 1500, 'CARRIER 2400\n'], [sound ? 4600 : 2100, 'CONNECT 2400/ARQ\n\n'], [sound ? 5200 : 2600, 'Welcome to ' + PAGE.site + ' BBS\n']];
      steps.forEach(function (st) { setTimeout(function () { log.textContent += st[1]; }, st[0]); });
      setTimeout(function () { if (s.parentNode) s.remove(); }, (sound ? 5200 : 2600) + 900);
    });
  }
});

// 1993: the web is a few thousand pages of grey with blue links, written by physicists.
era({
  id: 'mosaic', noembed: true, headhide: true, year: 1993, label: '1993', name: 'The first web pages', tune: null, navhide: true, dither: 'websafe', dialup: true,
  title: function (t) { return PAGE.site + ' Home Page'; },
  css: function () {
    return 'html,body{background:#c0c0c0;color:#000}' +
      'body{font-family:"Times New Roman",Times,serif;font-size:16px;line-height:1.2;max-width:none;padding:8px;margin:0}' +
      'h1{font-size:32px}h2{font-size:24px}h3{font-size:19px}h4,h5,h6{font-size:16px}' +
      'a:link,a:link *{color:#0000ee;text-decoration:underline}a:visited,a:visited *{color:#551a8b;text-decoration:underline}a:active,a:active *{color:#ff0000}' +
      'a img,a img[data-wbf-pic]{border:2px solid #0000ee}' +
      'img[data-wbf-pic]{display:inline;margin:4px 8px 4px 0;max-width:min(100%,320px)}' +
      'table,thead,tbody,tr,td,th{display:block;border:0;padding:0}' +                     // tables arrive in 1995
      'hr{border:0;height:2px;border-top:1px solid #808080;border-bottom:1px solid #fff;margin:10px 0;background:none}' +
      'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:2px outset #fff;padding:1px 8px;font-family:inherit}' +
      'input,textarea,select{background:#fff;color:#000;border:2px inset #808080;font-family:"Courier New",monospace}' +
      'pre,code,tt{font-family:"Courier New",Courier,monospace;font-size:13px}' +
      'blockquote{margin:16px 40px}iframe,video{display:none}svg{max-width:32px;max-height:32px}' +
      'address{font-style:italic}';
  },
  build: function (T) {
    T.top.innerHTML = '<h1>' + esc(PAGE.site) + '</h1><p>Welcome to the <b>' + esc(PAGE.host) + '</b> World-Wide Web server. ' +
      'This is an experimental service. Comments are welcome.</p>';
    var nav = navList('', 14);
    if (nav) { T.top.appendChild(el('h2', '', 'Available information')); T.top.appendChild(nav); }
    T.top.appendChild(el('hr'));
    T.foot.innerHTML = '<hr><address>webmaster@' + esc(PAGE.host) + '<br>Last modified: ' + dateIn(1993) + '</address>' +
      '<p><i>This document is best viewed with NCSA Mosaic. Inline images may take several minutes over a modem link.</i></p>';
  }
});

// 1996: companies arrive. Pages are narrow, built from tables, and half of each one is a picture.
era({
  id: 'netscape', noembed: true, headhide: true, year: 1996, label: '1996', name: 'Early commercial web', tune: 'midnight', navhide: true, side: 124, dither: 'websafe', dialup: true,
  title: function (t) { return PAGE.site + ' on the Web'; },
  css: function () {
    return 'html{background:#fff}body{background:#fff;color:#000;font-family:"Times New Roman",Times,serif;font-size:15px;line-height:1.25;max-width:612px;padding:8px 6px 40px;margin:0}' +
      'h1{font-size:26px}h2{font-size:20px}h3{font-size:16px}h4,h5,h6{font-size:15px}' +
      'h1,h2,h3{font-family:"Times New Roman",Times,serif}' +
      'a:link,a:link *{color:#000066;text-decoration:underline}a:visited,a:visited *{color:#663366;text-decoration:underline}a:active,a:active *{color:#cc0000}' +
      'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,260px);margin:6px auto}' +
      'table{border:2px outset #999}td,th{border:1px inset #999}' +
      'hr{border:0;height:2px;border-top:1px solid #666;border-bottom:1px solid #ddd;margin:10px 0;background:none}' +
      'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:2px outset #eee;padding:1px 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px}' +
      'input,textarea,select{background:#fff;color:#000;border:2px inset #999;font-family:"Courier New",monospace;font-size:12px}' +
      'pre,code,tt{font-family:"Courier New",Courier,monospace;font-size:12px}iframe,video{display:none}svg{max-width:24px;max-height:24px}' +
      '.wbf-mast{border-bottom:3px double #000;padding:4px 0 6px;margin:0 0 4px}' +
      '.wbf-mast b{font:bold 30px/1.1 "Times New Roman",Times,serif}.wbf-mast em{font:italic 13px "Times New Roman",serif;letter-spacing:3px;display:block}' +
      '.wbf-date{font:11px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:1px}' +
      '.wbf-welcome{font-size:13px;margin:6px 0}' +
      '.wbf-ruler{font:9px Arial,Helvetica,sans-serif;letter-spacing:7.6px;white-space:nowrap;overflow:hidden;border-bottom:1px solid #000;margin:8px 0;color:#333}' +
      '.wbf-side h6{font:bold 10px Arial,Helvetica,sans-serif;color:#cc0000;letter-spacing:1px;margin:8px 0 2px;text-transform:uppercase}' +
      '.wbf-side ul{list-style:none;margin:0;padding:0}.wbf-side li{margin:0 0 1px}' +
      '.wbf-side li a:link,.wbf-side li a:visited{display:block;background:#000066;color:#fff;font:bold 10px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:.5px;padding:3px 4px;text-decoration:none}' +
      '.wbf-side li:nth-child(n+7) a:link,.wbf-side li:nth-child(n+7) a:visited{background:#ffcc33;color:#000}' +
      '.wbf-side li a:hover{background:#cc0000;color:#fff}' +
      '.wbf-foot{font:11px Arial,Helvetica,sans-serif;margin-top:24px;border-top:1px solid #000;padding-top:8px;text-align:center}' +
      '.wbf-nn{display:inline-block;border:2px outset #ccc;background:#003366;color:#fff;font:bold 10px Arial,sans-serif;padding:4px 8px;margin:6px}';
  },
  build: function (T) {
    T.top.innerHTML = '<div class="wbf-welcome">Welcome! <b>First-time</b> visitors can <u>take a quick tour</u> of the site. A <u>text-only version</u> is available for slower connections.</div>' +
      '<div class="wbf-mast"><b>' + esc(PAGE.site) + '</b><em>ON THE WEB</em></div><div class="wbf-date">' + dateIn(1996) + '</div>' +
      '<div class="wbf-ruler">PLEASE WIDEN YOUR WINDOW TO THE WIDTH OF THIS LINE</div>';
    var nav = navList('', 14);
    if (nav) { T.side.appendChild(el('h6', '', 'Sections')); T.side.appendChild(nav); }
    var f = T.foot;
    f.appendChild(sprite(22, 16, 2, ART.mail, 'Mail'));
    f.appendChild(el('span', '', ' <a href="mailto:webmaster@' + esc(PAGE.host) + '">E-mail the Webmaster</a><br>'));
    f.appendChild(el('span', '', 'You are visitor '));
    f.appendChild(counter('display:inline-block;background:#000;color:#fff;font:bold 13px \'Courier New\',monospace;padding:1px 3px;border-right:1px solid #666'));
    f.appendChild(el('div', '', '<span class="wbf-nn">Netscape Now! 3.0</span><br>Best viewed at 640\u00d7480 in 256 colors. Copyright 1996 ' + esc(PAGE.site) + '.'));
  }
});

// 1999: everyone gets a home page, a visitor counter and a MIDI file.
var GEO = [
  { name: 'Deep Space', bg: '#000022', fg: '#ffff00', link: '#00ffff', vlink: '#ff66ff', alink: '#ff0000',
    tile: tiled('<rect width="64" height="64" fill="#000022"/><circle cx="8" cy="10" r="1.5" fill="#fff"/><circle cx="40" cy="30" r="1" fill="#9cf"/><circle cx="55" cy="6" r="1.2" fill="#fff"/><circle cx="22" cy="50" r="1.4" fill="#ff9"/><circle cx="58" cy="52" r="1" fill="#fff"/>', 64) },
  { name: 'Parchment', bg: '#f4e4b0', fg: '#330000', link: '#0000ee', vlink: '#551a8b', alink: '#ff0000',
    tile: tiled('<rect width="40" height="40" fill="#f4e4b0"/><rect width="40" height="40" fill="none" stroke="#e6d08a" stroke-width="2"/><circle cx="12" cy="14" r="6" fill="#ecd998" opacity=".5"/><circle cx="30" cy="28" r="8" fill="#e9d38c" opacity=".4"/>', 40) },
  { name: 'Hot Pink Argyle', bg: '#ff00aa', fg: '#ffffff', link: '#ffff00', vlink: '#00ff99', alink: '#00ffff',
    tile: tiled('<rect width="48" height="48" fill="#ff00aa"/><path d="M24 0 L48 24 L24 48 L0 24Z" fill="#aa0077"/><path d="M24 12 L36 24 L24 36 L12 24Z" fill="#ff66cc"/>', 48) },
  { name: 'Matrix Green', bg: '#001a00', fg: '#33ff33', link: '#ffffff', vlink: '#99ff99', alink: '#ffff00',
    tile: tiled('<rect width="32" height="32" fill="#001a00"/><path d="M0 0H32M0 0V32" stroke="#003300" stroke-width="1"/><rect x="14" y="14" width="3" height="3" fill="#00aa00"/>', 32) },
  { name: 'Sky and Clouds', bg: '#66ccff', fg: '#000066', link: '#cc0000', vlink: '#660066', alink: '#ff6600',
    tile: tiled('<rect width="96" height="96" fill="#66ccff"/><ellipse cx="30" cy="30" rx="22" ry="9" fill="#fff" opacity=".9"/><ellipse cx="44" cy="25" rx="14" ry="8" fill="#fff" opacity=".9"/><ellipse cx="72" cy="74" rx="18" ry="7" fill="#fff" opacity=".8"/>', 96) },
  { name: 'Disco Checker', bg: '#220044', fg: '#ffffff', link: '#ffcc00', vlink: '#ff66ff', alink: '#33ff33',
    tile: tiled('<rect width="40" height="40" fill="#220044"/><rect width="20" height="20" fill="#5500aa"/><rect x="20" y="20" width="20" height="20" fill="#5500aa"/>', 40) }
];
var geoTheme = null;
era({
  id: 'geocities', noembed: true, year: 1999, label: '1999', name: 'GeoCities home page', tune: 'homepage', navhide: true, side: 150, dither: 'websafe', dialup: true, sparkles: true,
  title: function (t) { return '~*~ ' + t + ' ~*~ (Under Construction)'; },
  theme: function () {
    if (!geoTheme) { GEO.forEach(function (g) { if (g.name === O.theme) geoTheme = g; }); if (!geoTheme) geoTheme = pick(GEO); }
    return geoTheme;
  },
  css: function (T) {
    return 'html,body{background:' + T.bg + ' ' + T.tile + ' repeat;color:' + T.fg + '}' +
      'body{font-family:"Comic Sans MS","Comic Sans","Chalkboard SE",cursive;font-size:16px;line-height:1.35;max-width:780px;padding:12px 10px 60px}' +
      'a:link,a:link *{color:' + T.link + ';text-decoration:underline}a:visited,a:visited *{color:' + T.vlink + '}a:hover,a:hover *,a:active,a:active *{color:' + T.alink + '}' +
      'h1,h2,h3,h4{text-align:center;text-shadow:2px 2px 0 #000}h1{font-size:34px}h2{font-size:26px;text-decoration:underline}h3{font-size:20px;font-style:italic}h4,h5,h6{font-size:16px}' +
      'h1{background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:none;animation:wbfRainbow 2s linear infinite}' +
      'img[data-wbf-pic]{border:4px outset ' + T.link + ';padding:2px;background:#fff}' +
      'hr{height:10px;border:0;background:' + RAINBOW + ';margin:16px 0}' +
      'button,input[type=submit],input[type=button]{background:#c0c0c0;color:#000;border:3px outset #fff;padding:3px 10px;font-family:Arial,sans-serif}' +
      'input,textarea,select{background:#fff;color:#000;border:2px inset #888;font-family:"Courier New",monospace}' +
      'table{border:3px ridge ' + T.link + ';border-spacing:2px}td,th{border:1px solid ' + T.link + '}' +
      'pre,code{font-family:"Courier New",monospace;background:#000;color:#33ff33;padding:2px 4px}pre{border:2px inset #888;padding:8px;overflow:auto}' +
      'blockquote{border-left:8px double ' + T.link + ';margin:12px 16px;padding-left:10px;font-style:italic;background:rgba(0,0,0,.25)}' +
      'iframe{display:none}svg{max-width:28px;max-height:28px}' +
      ':is(main,article,[role=main]){border:6px ridge ' + T.link + ';padding:10px;background:rgba(0,0,0,.26);margin:12px 0}' +
      '.wbf-top,.wbf-foot{text-align:center}' +
      '.wbf-marquee{border:3px ridge ' + T.link + ';background:#000;padding:4px 0;margin:0 0 8px}.wbf-marquee span{color:#ff0;font-weight:bold}' +
      '.wbf-uc{font-weight:bold;color:#f00;text-shadow:1px 1px 0 #000;margin:6px 0}' +
      '.wbf-side{border:4px ridge ' + T.link + ';background:rgba(0,0,0,.35);padding:6px;text-align:center;font-size:14px}' +
      '.wbf-side ul{list-style:none;padding:0;margin:6px 0;text-align:left}.wbf-side li{margin:4px 0}.wbf-side li::before{content:"\\2605 ";color:#ff0}' +
      '.wbf-side h6{font-size:14px;margin:2px 0;text-decoration:underline}' +
      '.wbf-btn88{display:inline-block;width:88px;height:31px;line-height:27px;text-align:center;font:bold 10px/27px Arial,sans-serif;border:2px outset #ddd;margin:3px;color:#fff;vertical-align:middle}' +
      '.wbf-ring{background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:wbfRainbow 2s linear infinite;font-weight:bold}' +
      '.wbf-gb{border:4px ridge ' + T.link + ';background:rgba(0,0,0,.35);padding:8px;margin:16px auto;max-width:520px;text-align:left;font-size:14px}' +
      '.wbf-gb-title{text-align:center;font-weight:bold;font-size:18px;text-decoration:underline}.wbf-gb-row{margin:4px 0;border-bottom:1px dashed ' + T.link + '}' +
      '.wbf-gb-note{font-size:11px;opacity:.8;text-align:center}.wbf-gb-form{margin:8px 0 4px;text-align:center}';
  },
  build: function (T) {
    T.top.innerHTML = '<div class="wbf-marquee"><span>~*~ Welcome to my homepage!!! ~*~ Thanks for visiting ~*~ Please sign my guestbook ~*~ This page is best viewed in Netscape Navigator 4.0 at 800x600 ~*~</span></div>';
    var uc = el('div', 'wbf-uc');
    uc.appendChild(sprite(64, 26, 2, ART.barrier, 'Under construction'));
    uc.appendChild(el('span', 'wbf-blink', ' UNDER CONSTRUCTION '));
    uc.appendChild(sprite(64, 26, 2, ART.barrier, 'Under construction'));
    T.top.appendChild(uc);
    T.top.appendChild(sprite(260, 18, 3, ART.fire, 'Flames'));

    var nav = navList('', 12);
    if (nav) {
      T.side.appendChild(sprite(30, 30, 2, ART.globe, 'Spinning globe'));
      T.side.appendChild(el('h6', '', 'My Links'));
      T.side.appendChild(nav);
      T.side.appendChild(sprite(34, 34, 2, ART.burst, 'New!'));
      var mail = el('div', '');
      mail.appendChild(sprite(20, 20, 2, ART.at, 'E-mail'));
      mail.appendChild(el('div', '', '<a href="mailto:webmaster@geocities.com">E-mail me!</a>'));
      T.side.appendChild(mail);
    }

    var f = T.foot;
    f.appendChild(sprite(260, 18, 3, ART.fire, 'Flames'));
    f.appendChild(el('p', '', 'You are visitor number'));
    f.appendChild(counter('display:inline-block;background:#000;color:#0f0;font:bold 18px \'Courier New\',monospace;padding:2px 5px;border:1px inset #888;margin:1px'));
    f.appendChild(guestbook({ title: 'Sign my Guestbook!', seeds: [{ n: 'xX_sk8r_Xx', m: 'kewl page!! check out mine 2' }, { n: 'Webmistress Luna', m: 'Love the background. Added you to my links ~*~' }] }));
    function badge(label, bg) { return '<span class="wbf-btn88" style="background:' + bg + '">' + label + '</span>'; }
    f.appendChild(el('p', '', badge('Netscape Now!', '#003399') + badge('IE 4.0', '#1166cc') + badge('Made on a Mac', '#666') + badge('Valid HTML 3.2', '#009933') + badge('Webring', '#990066') + badge('Y2K Ready', '#cc6600')));
    f.appendChild(el('p', '', '<span class="wbf-ring">[ &lt;&lt; Prev ]  [ Random ]  [ Next &gt;&gt; ]</span><br><small>This site is a proud member of the <b>Cool Pages Webring</b></small>'));
    f.appendChild(el('p', '', '<small>&copy; 1999 &mdash; Last updated ' + dateIn(1999) + '</small>'));
  },
  splash: function (T) {
    var s = splashScreen('background:' + T.bg + ' ' + T.tile + ';color:' + T.fg + ';font-family:"Comic Sans MS","Chalkboard SE",cursive',
      '<div style="font-size:15px;margin-bottom:6px">~*~ theme: ' + esc(T.name) + ' ~*~</div>' +
      '<div style="font-size:42px;font-weight:bold;margin:8px;background:' + RAINBOW + ' 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:wbfRainbow 2s linear infinite">WELCOME!!!</div>' +
      '<div style="margin:10px 0" class="wbf-blink">&#9888; This page is best viewed at 800x600 &#9888;</div>' +
      '<a href="#" class="wbf-enter" style="font-size:26px;color:' + T.link + ';text-decoration:underline">[ CLICK HERE TO ENTER ]</a>' +
      '<div style="margin-top:18px;font-size:13px"><label><input type="checkbox" class="wbf-music"' + (O.music !== false ? ' checked' : '') + '> turn on the MIDI music</label></div>');
    s.querySelector('.wbf-enter').addEventListener('click', function (e) {
      e.preventDefault();
      if (s.querySelector('.wbf-music').checked) { playMusic('homepage'); if (bar) bar.update(); }
      s.remove();
    });
  }
});

// 2002: the portal. Three columns, eleven-pixel type, and a banner ad that wants a word with you.
era({
  id: 'portal', noembed: true, headhide: true, year: 2002, label: '2002', name: 'Dot-com portal', tune: 'midnight', navhide: true, side: 150, dialup: true,
  title: function (t) { return PAGE.site + ' - Home'; },
  css: function () {
    return 'html{background:#fff}body{background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.3;max-width:770px;padding:6px 6px 40px}' +
      'h1,h2,h3{font-family:"Times New Roman",Times,serif;color:#000066}h1{font-size:22px}h2{font-size:17px}h3{font-size:15px}h4,h5,h6{font-size:12px;color:#cc0000;text-transform:uppercase}' +
      'h1 a:link,h2 a:link,h3 a:link{text-decoration:underline}' +
      'p{font-family:"Times New Roman",Times,serif;font-size:14px}' +
      'a:link,a:link *{color:#000066;text-decoration:underline}a:visited,a:visited *{color:#666699}a:hover,a:hover *{color:#cc0000}' +
      'img[data-wbf-pic]{border:1px solid #000;max-width:min(100%,220px);float:right;margin:2px 0 6px 10px}' +
      'ul{padding-left:1.3em}li{font-size:11px}' +
      'table{border:1px solid #999;border-spacing:0}td,th{border:1px solid #ccc;font-size:11px}th{background:#ccc}' +
      'hr{border:0;border-top:1px solid #999;height:0;margin:8px 0;background:none;clear:both}' +
      'button,input[type=submit],input[type=button]{background:#ddd;color:#000;border:2px outset #eee;padding:0 6px;font:11px Arial,sans-serif}' +
      'input,textarea,select{background:#fff;color:#000;border:1px solid #666;font:11px Arial,sans-serif;padding:1px}' +
      'iframe{display:none}svg{max-width:20px;max-height:20px}:is(article,section){clear:both}' +
      '.wbf-ad{text-align:center;margin:0 0 6px}.wbf-ad small{display:block;font-size:9px;color:#666}' +
      '.wbf-brand{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid #000;padding:2px 0 4px}' +
      '.wbf-brand b{font:bold 28px "Times New Roman",Times,serif}.wbf-brand span{font-size:10px}' +
      '.wbf-tabs{background:#000066;padding:3px 4px 0;margin:0;font-size:11px;line-height:1.9;display:block}' +
      '.wbf-tabs a:link,.wbf-tabs a:visited{background:#99aacc;color:#000;font-weight:bold;text-decoration:none;padding:3px 7px;margin-right:2px;white-space:nowrap}' +
      '.wbf-tabs a:first-child{background:#fff}' +
      '.wbf-sub{background:#ccd6e6;font-size:10px;padding:3px 6px;margin:0 0 8px;display:flex;justify-content:space-between}' +
      '.wbf-mod{border:1px solid #666;margin:0 0 8px;background:#fff}.wbf-mod h6{background:#666;color:#fff;font:bold 10px Arial,sans-serif;letter-spacing:1px;padding:2px 4px;margin:0;text-transform:uppercase}' +
      '.wbf-mod ul{list-style:none;margin:0;padding:3px 4px}.wbf-mod li{margin:1px 0;font-size:11px}.wbf-mod div{padding:4px;font-size:11px}' +
      '.wbf-pollbar{display:block;height:8px;background:#000066;margin:1px 0 4px}' +
      '.wbf-foot{clear:both;border-top:1px solid #000;margin-top:20px;padding-top:6px;font-size:10px;text-align:center;color:#333}';
  },
  build: function (T) {
    var ad = el('div', 'wbf-ad');
    ad.appendChild(sprite(234, 30, 2, ART.banner, 'Banner advertisement'));
    ad.appendChild(el('small', '', 'ADVERTISEMENT'));
    T.top.appendChild(ad);
    T.top.appendChild(el('div', 'wbf-brand', '<b>' + esc(PAGE.site) + '</b><span>UPDATED ' + dateIn(2002).toUpperCase() + ' &nbsp;|&nbsp; <u>Personalize Your Weather</u></span>'));
    var tabs = navList('wbf-tabs', 7, 'div');
    if (tabs) { var home = el('a'); home.href = w.location.origin + '/'; home.textContent = 'Home'; tabs.insertBefore(doc.createTextNode(' '), tabs.firstChild); tabs.insertBefore(home, tabs.firstChild); T.top.appendChild(tabs); }
    T.top.appendChild(el('div', 'wbf-sub', '<span><u>Make this your home page</u> | <u>Free E-mail</u> | <u>Site Map</u> | <u>Help</u></span><span>Welcome, Guest [<u>Sign In</u>]</span>'));

    var nav = navList('', 14);
    if (nav) { var m = el('div', 'wbf-mod', '<h6>Sections</h6>'); m.appendChild(nav); T.side.appendChild(m); }
    var s = el('div', 'wbf-mod', '<h6>Search</h6><div><form class="wbf-find"><input type="text" size="12" aria-label="Find on this page"> <input type="submit" value="Go"></form></div>');
    s.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var q = s.querySelector('input').value; if (q && w.find) w.find(q); });
    ['keydown', 'keyup', 'keypress'].forEach(function (t) { s.addEventListener(t, function (e) { e.stopPropagation(); }); });
    T.side.appendChild(s);
    var poll = el('div', 'wbf-mod', '<h6>Today\u2019s Poll</h6><div>Is the Internet a fad?<br><label><input type="radio" name="wbfpoll"> Yes</label><br><label><input type="radio" name="wbfpoll"> No</label><br><button type="button">Vote</button></div>');
    poll.querySelector('button').addEventListener('click', function () {
      poll.lastChild.innerHTML = 'Is the Internet a fad?<br>Yes 38%<span class="wbf-pollbar" style="width:38%"></span>No 62%<span class="wbf-pollbar" style="width:62%"></span><small>Not a scientific poll.</small>';
    });
    T.side.appendChild(poll);
    var v = el('div', 'wbf-mod', '<h6>Visitors</h6>'), vd = el('div', '');
    vd.appendChild(counter('font:bold 12px \'Courier New\',monospace', 7)); v.appendChild(vd); T.side.appendChild(v);

    T.foot.innerHTML = '<u>About Us</u> | <u>Advertise</u> | <u>Privacy Policy</u> | <u>Terms of Service</u> | <u>Jobs</u><br>' +
      'Copyright &copy; 2002 ' + esc(PAGE.site) + '. All rights reserved. Optimized for Internet Explorer 6 at 800&times;600.';
  }
});

// ===== 51-eras-later.js =====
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

// ===== 52-eras-future.js =====
// ---- Eras, part 3: two guesses about what comes next ------------------------------------------------
// Both are built by rule from the page's own headings, links and buttons. No AI is involved; the
// point is the shape of the thing, extrapolated from where pages have been heading since 2020:
// less a document for people to read, more a source for software to read on their behalf.

function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

// 2030: you no longer read the page. You ask it, and it composes an answer with the page below
// as a footnote.
era({
  id: 'answer', noembed: true, year: 2030, label: '2030', name: 'The answer page', tune: 'ambient', future: true,
  title: function (t) { return 'Ask ' + PAGE.site; },
  css: function () {
    return 'html{background:#f3efff radial-gradient(1200px 700px at 15% -10%,#ffd9c7 0%,transparent 60%),radial-gradient(1000px 700px at 95% 0%,#c9e4ff 0%,transparent 55%),radial-gradient(900px 800px at 50% 110%,#e3d4ff 0%,transparent 60%);background-attachment:fixed;background-color:#f3efff}' +
      'body{background:transparent;color:#55506a;font-family:Inter,"SF Pro Text",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:13px;line-height:1.5;max-width:760px;padding:0 20px 120px}' +
      'h1,h2,h3,h4,h5,h6{font-size:14px;color:#3d3852;font-weight:600;margin:14px 0 2px}' +
      'a:link,a:visited,a:link *,a:visited *{color:#5b46d6;text-decoration:none}a:hover,a:hover *{text-decoration:underline}' +
      'img[data-wbf-pic]{max-width:min(100%,200px);border-radius:14px;margin:8px 0;opacity:.85}' +
      'img:not([data-wbf-pic]),svg,iframe,video{display:none}' +
      'button,input[type=submit],input[type=button]{background:#fff;color:#3d3852;border:1px solid #d9d2f0;border-radius:999px;padding:4px 12px;font:500 12px Inter,system-ui,sans-serif}' +
      'input,textarea,select{background:rgba(255,255,255,.7);color:#3d3852;border:1px solid #d9d2f0;border-radius:10px;padding:4px 8px;font:13px Inter,system-ui,sans-serif}' +
      'table{border:0}td,th{border-bottom:1px solid #e4def5}hr{border:0;height:1px;background:#e4def5;margin:14px 0}' +
      '.wbf-top{padding:64px 0 0;color:#2b2640}' +
      '.wbf-ask{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.78);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.9);border-radius:999px;padding:8px 10px 8px 22px;box-shadow:0 10px 40px rgba(80,60,160,.18)}' +
      '.wbf-ask input{flex:1;border:0;background:transparent;font:400 19px Inter,system-ui,sans-serif;color:#2b2640;padding:8px 0;outline:0;min-width:0;width:auto;margin:0}' +
      '.wbf-orb{width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#a78bfa 45%,#5b46d6);animation:wbfPulse 2.4s ease-in-out infinite;flex:none}' +
      '.wbf-hello{font:600 34px/1.15 Inter,"SF Pro Display",system-ui,sans-serif;letter-spacing:-1px;margin:0 0 20px;color:#2b2640}' +
      '.wbf-meta{font-size:12px;color:#8a84a3;margin:14px 4px 22px}' +
      '.wbf-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}' +
      '.wbf-brief{background:rgba(255,255,255,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);border-radius:20px;padding:16px 18px;box-shadow:0 6px 24px rgba(80,60,160,.10);font-size:14px;color:#55506a}' +
      '.wbf-brief b{display:block;font:600 16px/1.25 Inter,system-ui,sans-serif;color:#2b2640;margin:0 0 6px}' +
      '.wbf-brief a:link,.wbf-brief a:visited{display:inline-block;margin-top:8px;font-size:12px;font-weight:600}' +
      '.wbf-none{grid-column:1/-1;color:#8a84a3;font-size:14px;padding:8px 4px}' +
      '.wbf-chips{margin:18px 0 0;line-height:2.4}.wbf-chips a:link,.wbf-chips a:visited{background:rgba(255,255,255,.7);border:1px solid #e0d8f7;border-radius:999px;padding:6px 14px;margin-right:6px;font-size:13px;font-weight:500;white-space:nowrap}' +
      '.wbf-legacy{margin:56px 0 10px;padding:10px 0;border-top:1px dashed #c9c0e8;font:600 11px Inter,system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#8a84a3}' +
      '.wbf-foot{margin-top:40px;font-size:12px;color:#8a84a3;text-align:center}';
  },
  build: function (T) {
    T.top.innerHTML = '<div class="wbf-hello">What would you like from ' + esc(PAGE.site) + '?</div>' +
      '<form class="wbf-ask"><input type="text" aria-label="Ask this page" placeholder="Ask, or type to narrow the briefing\u2026" autocomplete="off"><span class="wbf-orb" aria-hidden="true"></span></form>' +
      '<div class="wbf-meta">Briefing composed from ' + num(PAGE.words) + ' words, ' + num(PAGE.links) + ' links and ' + num(PAGE.imgs) + ' images on this page. You were shown none of them.</div>' +
      '<div class="wbf-cards"></div>';
    var cards = T.top.querySelector('.wbf-cards'), input = T.top.querySelector('input'), form = T.top.querySelector('form');
    var items = PAGE.heads.length ? PAGE.heads : [{ t: PAGE.title, h: '', p: 'This page has no headings to brief you on. The original is below.' }];
    function draw(q) {
      cards.textContent = '';
      var shown = 0;
      items.forEach(function (it) {
        if (q && (it.t + ' ' + it.p).toLowerCase().indexOf(q) < 0) return;
        var c = el('div', 'wbf-brief'), b = el('b'); b.textContent = it.t; c.appendChild(b);
        if (it.p) c.appendChild(doc.createTextNode(it.p));
        if (it.h) { var a = el('a'); a.href = it.h; a.textContent = 'Source \u2197'; c.appendChild(doc.createElement('br')); c.appendChild(a); }
        cards.appendChild(c); shown++;
      });
      if (!shown) cards.appendChild(el('div', 'wbf-none', 'Nothing in the briefing matches. Press Enter to search the original page below.'));
    }
    draw('');
    input.addEventListener('input', function () { draw(input.value.trim().toLowerCase()); });
    form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value.trim(); if (q && w.find) { input.blur(); w.find(q); } });
    ['keydown', 'keyup', 'keypress'].forEach(function (t) { form.addEventListener(t, function (e) { e.stopPropagation(); }); });
    var chips = navList('wbf-chips', 8, 'div');
    if (chips) { chips.insertBefore(doc.createTextNode('Go deeper: '), chips.firstChild); T.top.appendChild(chips); }
    T.top.appendChild(el('div', 'wbf-legacy', 'Original page \u00b7 legacy view'));
    T.foot.innerHTML = 'A guess at 2030, built by rule from this page\u2019s own headings. No AI was used.';
  }
});

// 2040: pages are written for software. Your agent read this one; you get the receipt.
era({
  id: 'agent', noembed: true, year: 2040, label: '2040', name: 'The agent web', tune: 'ambient', future: true,
  title: function (t) { return PAGE.host + ' \u00b7 read by your agent'; },
  css: function () {
    return 'html{background:#f7f6f1}body{background:#f7f6f1;color:#3b3a36;font-family:"IBM Plex Mono","JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.55;max-width:720px;padding:56px 20px 130px}' +
      'html:not([data-wbf-human]) body>*:not(.wbf-keep){display:none}' +
      'h1,h2,h3,h4,h5,h6{font-size:12px;font-weight:700;margin:14px 0 0;color:#1d1c1a}h1::before,h2::before,h3::before{content:"# ";color:#a8a59a}' +
      'a:link,a:visited,a:link *,a:visited *{color:#1d1c1a;text-decoration:underline;text-decoration-color:#b9b6aa;text-underline-offset:3px}a:hover{background:#1d1c1a;color:#f7f6f1}' +
      'img,svg,iframe,video,canvas:not(.wbf-sprite){display:none}' +
      'button,input,select,textarea{background:#f7f6f1;color:#1d1c1a;border:1px solid #1d1c1a;font:inherit;padding:2px 8px}' +
      'table{border:0}td,th{border-bottom:1px solid #dcd9cd}hr{border:0;border-top:1px solid #dcd9cd;height:0;margin:14px 0}ul,ol{list-style:none;padding-left:2ch}li::before{content:"- ";color:#a8a59a}' +
      '.wbf-receipt{font-family:"IBM Plex Sans",Inter,-apple-system,"Segoe UI",sans-serif;background:#fff;border:1px solid #1d1c1a;padding:26px 28px;box-shadow:6px 6px 0 #1d1c1a;color:#1d1c1a}' +
      '.wbf-receipt h6{font:600 11px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;color:#8a877c;margin:0 0 10px}' +
      '.wbf-receipt p{font-size:22px;line-height:1.3;font-weight:500;margin:0 0 14px;letter-spacing:-.3px}' +
      '.wbf-receipt ul{list-style:none;margin:0 0 16px;padding:0;font-size:14px;color:#4c4a44}.wbf-receipt li{margin:4px 0}.wbf-receipt li::before{content:"\\2713  ";color:#1d1c1a}' +
      '.wbf-acts{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}' +
      '.wbf-acts a:link,.wbf-acts a:visited,.wbf-acts button{background:#1d1c1a;color:#f7f6f1;text-decoration:none;border:1px solid #1d1c1a;padding:8px 14px;font:500 13px "IBM Plex Sans",Inter,system-ui,sans-serif;cursor:pointer}' +
      '.wbf-acts .wbf-alt{background:#fff;color:#1d1c1a}' +
      '.wbf-man{margin:34px 0 0;border-collapse:collapse;width:100%;border:0}.wbf-man td{border:0;border-bottom:1px solid #dcd9cd;padding:5px 0;vertical-align:top}.wbf-man td:first-child{color:#8a877c;width:13ch;white-space:nowrap}' +
      '.wbf-man ol{margin:0;padding:0;list-style:none}.wbf-man li::before{content:none}' +
      '.wbf-legacy{margin:34px 0 6px;color:#8a877c;letter-spacing:1px;text-transform:uppercase;font-size:11px}' +
      'html:not([data-wbf-human]) .wbf-legacy{display:none}' +
      '.wbf-foot{margin-top:40px;color:#8a877c;font-size:11px;border-top:1px solid #dcd9cd;padding-top:12px}';
  },
  build: function (T) {
    var r = el('div', 'wbf-receipt', '<h6>Agent receipt \u00b7 ' + esc(PAGE.host) + '</h6>' +
      '<p>Your agent visited ' + esc(PAGE.site) + ' so you didn\u2019t have to.</p>' +
      '<ul><li>Read ' + num(PAGE.words) + ' words and followed none of ' + num(PAGE.links) + ' links</li>' +
      '<li>Skipped ' + num(PAGE.imgs) + ' images, every animation and the layout</li>' +
      '<li>Found ' + (PAGE.actions.length || 'no') + ' thing' + (PAGE.actions.length === 1 ? '' : 's') + ' you can do here</li></ul>' +
      '<div class="wbf-acts"></div>');
    var acts = r.querySelector('.wbf-acts');
    PAGE.actions.forEach(function (a) {
      var b = el(a.h ? 'a' : 'button'); if (a.h) b.href = a.h; else b.type = 'button';
      b.textContent = a.t; acts.appendChild(b);
    });
    var human = el('button', 'wbf-alt'); human.type = 'button';
    function label() { human.textContent = root.hasAttribute('data-wbf-human') ? 'Hide the human view' : 'Show me the page myself'; }
    human.addEventListener('click', function () {
      if (root.hasAttribute('data-wbf-human')) root.removeAttribute('data-wbf-human'); else root.setAttribute('data-wbf-human', '1');
      label();
    });
    eraCleanups.push(function () { root.removeAttribute('data-wbf-human'); });
    label(); acts.appendChild(human);
    T.top.appendChild(r);

    var man = el('table', 'wbf-man');
    function rowOf(k, v) { var tr = el('tr'), a = el('td'), b = el('td'); a.textContent = k; if (typeof v === 'string') b.textContent = v; else b.appendChild(v); tr.appendChild(a); tr.appendChild(b); man.appendChild(tr); }
    rowOf('site', PAGE.host);
    rowOf('title', clip(PAGE.title, 90));
    rowOf('kind', PAGE.links > 150 ? 'index page (many links, little prose)' : PAGE.words > 1500 ? 'long document' : PAGE.forms > 1 ? 'form or application' : 'short page');
    rowOf('retrieved', NOWD.toISOString().slice(0, 10).replace(/^\d{4}/, '2040'));
    rowOf('content', num(PAGE.words) + ' words \u00b7 ' + num(PAGE.links) + ' links \u00b7 ' + num(PAGE.imgs) + ' images \u00b7 ' + PAGE.forms + ' forms');
    if (PAGE.heads.length) {
      var ol = el('ol');
      PAGE.heads.forEach(function (h, i) {
        var li = el('li'), a = el(h.h ? 'a' : 'span'); if (h.h) a.href = h.h; a.textContent = h.t;
        li.appendChild(doc.createTextNode((i + 1 < 10 ? '0' : '') + (i + 1) + '  ')); li.appendChild(a); ol.appendChild(li);
      });
      rowOf('headings', ol);
    }
    if (PAGE.nav.length) rowOf('sections', PAGE.nav.map(function (n) { return n.t; }).join(' \u00b7 '));
    rowOf('actions', PAGE.actions.length ? PAGE.actions.map(function (a) { return a.t.toLowerCase(); }).join(' \u00b7 ') : 'none found');
    rowOf('for humans', 'on request');
    T.top.appendChild(man);
    T.top.appendChild(el('div', 'wbf-legacy', 'Human view \u00b7 rendered on request'));
    T.foot.innerHTML = 'In 1985 the page was plain text because the wire was slow. In 2040 it is plain text because the reader is a machine.<br>' +
      'A guess, built by rule from this page\u2019s own headings, links and buttons. No AI was used.';
  }
});

// ===== 90-main.js =====
// ---- Start-up, keeping up with the page, and switching off ----------------------------------------
bar = makeBar();

// Pages keep adding content after they load. Re-read new parts with the page's own layout in force:
// our stylesheet is switched off and on again inside one task, so nothing is painted in between.
var rescans = 0, pending = null;
function rescan() {
  pending = null;
  if (rescans++ > 20) return;
  var was = style.disabled;
  style.disabled = true;
  try { scan(doc.body, true); } catch (e) {}
  style.disabled = was;
}
if (w.MutationObserver) {
  var mo = new MutationObserver(function (muts) {
    if (pending) return;
    for (var i = 0; i < muts.length; i++) {
      var added = muts[i].addedNodes;
      for (var j = 0; added && j < added.length; j++) {
        var n = added[j];
        if (n.nodeType !== 1 || (n.classList && n.classList.contains('wbf-keep')) || (n.closest && n.closest('.wbf-keep'))) continue;
        pending = setTimeout(rescan, 700);
        return;
      }
    }
  });
  mo.observe(doc.body, { childList: true, subtree: true });
  cleanups.push(function () { mo.disconnect(); if (pending) clearTimeout(pending); });
}
// Late-loading images only know their size once they arrive.
function onLoad(e) { if (e.target && e.target.tagName === 'IMG') frame(e.target); }
doc.addEventListener('load', onLoad, true);
cleanups.push(function () { doc.removeEventListener('load', onLoad, true); });

w[KEY] = {
  eras: ERAS.map(function (E) { return E.id; }),
  era: function () { return cur && cur.id; },
  setEra: function (id) { if (ERA[id]) setEra(id, false); },
  off: function () {
    clearEra();
    root.classList.remove('wbf-calm');
    cleanups.forEach(function (f) { try { f(); } catch (e) {} });
    Array.prototype.forEach.call(doc.querySelectorAll('.wbf-keep'), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
  }
};

function begin(id) {
  if (!w[KEY]) return;                                   // switched off before storage answered
  setEra(ERA[id] ? id : 'geocities', true);
  var wait = doc.getElementById('wbf-pending');          // live mode hides the page until now
  if (wait && wait.parentNode) wait.parentNode.removeChild(wait);
}
if (O.era && ERA[O.era]) begin(O.era);
else if (ext) begin('geocities');
else sget('era', 'geocities', begin);

})();

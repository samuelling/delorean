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
var seenSet = new WeakSet(), noneList = [];                 // elements already read, kept off the DOM so pages don't notice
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
  if (tag === 'A' && text.length < 40 && /^skip (to|navigation|nav|main|content)/i.test(text)) return true;     // keyboard skip links
  var role = n.getAttribute('role');
  // a button that opens a menu we have already put away is a button that does nothing
  if ((tag === 'BUTTON' || role === 'button') && text.length < 60 && /^(expand|collapse|toggle|show more|open menu)\b/i.test(text)) return true;
  if ((tag === 'BUTTON' || role === 'button') && n.getAttribute('aria-expanded') === 'false' && text.length < 60 && !n.querySelector('img')) return true;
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
  if (/^H[1-6]$/.test(tag)) return;
  // Named as a headline by its own site, whatever size it is set in.
  var cls = typeof n.className === 'string' ? n.className : '';
  if (cls && /(^|[\s_-])(headline|hed|card[_-]*title|story[_-]*title|title[_-]*text|headline[_-]*text)([\s_-]|$)/i.test(cls) && !n.querySelector('div,p,ul,li,[class*="headline"]')) {
    var tl = (n.textContent || '').trim().length;
    if (tl >= 18 && tl <= 200 && !n.closest('h1,h2,h3,h4,h5,h6,[data-wbf-h],button,label,nav,footer')) { mark(n, 'data-wbf-h', fs >= 30 ? '1' : fs >= 22 ? '2' : '3'); return; }
  }
  if (!(fs >= 17.5)) return;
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
    if (cs.display === 'none') {
      // Hidden by the page right now. Era styles set display on lists, tables and flattened boxes,
      // which would otherwise drag these back out (shop sites hide whole menus this way). Noted, so it
      // stays hidden; a later re-read lets it out again if the page has since shown it.
      if (layout && !n.hasAttribute('data-wbf-none')) { mark(n, 'data-wbf-none'); noneList.push(n); }
      continue;
    }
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
    if (layout) strip(n, tag);
    scan(n, layout);
  }
}
// Rows of product tiles, carousels and picture grids. Flattened, each becomes a long column of large
// pictures; noted (data-wbf-strip) so they are laid out as a row of small tiles, and capped.
function strip(n, tag) {
  var k = n.children, len = k.length;
  if (len < 4 || len > 400 || !/^(UL|OL|DIV|SECTION|OL)$/.test(tag) || n.closest('[data-wbf-strip]')) return;
  var withPic = 0;
  for (var i = 0; i < len && i < 60; i++) {
    var c = k[i], im = c.tagName === 'IMG' ? c : c.querySelector('img');
    if (im && (c.textContent || '').trim().length < 300 && !c.querySelector('h1,h2,p')) withPic++;
  }
  if (withPic >= 4 && withPic >= Math.min(len, 60) * 0.75) mark(n, 'data-wbf-strip');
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
var UTILITY = /^(sign ?(in|up|out)|log ?(in|out|off)|register|subscribe|my account|account|profile|settings|preferences|newsletters?|notifications?|download( the)? app|get( the)? app|cart|basket|bag|checkout|wish ?list|watch ?list|search|menu|close|skip|help( & contact)?|edition|topics you follow|purchase history|recently viewed|summary|saved( items)?|messages|more)$/i;
function gatherNav() {
  var out = [], seenText = {}, used = [];
  function take(scope, allowHidden) {
    var as = scope.querySelectorAll('a[href]');
    var got = 0;
    for (var i = 0; i < as.length && out.length < 16; i++) {
      var a = as[i], t = visibleText(a), href = a.getAttribute('href') || '';
      if (t.length < 2 || t.length > 26 || href === '#' || /^javascript:/i.test(href)) continue;
      if (UTILITY.test(t) || /\b(download|get)\b.*\bapp\b/i.test(t) || /^(watch|listen)( live)?$/i.test(t) || /^(my |saved |your )/i.test(t) || /^(bids\/offers|selling|payments|buy again|list an item)$/i.test(t)) continue;                          // account and housekeeping links are not sections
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
  for (var i = 0; i < hs.length && out.length < 24; i++) {
    var h = hs[i];
    if (h.closest('.wbf-keep') || h.closest('[data-wbf-hide]') || h.closest('nav') || h.closest('footer') || h.closest('[data-wbf-head]')) continue;
    var t = clip(h.innerText || h.textContent || '', 110);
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
  // A page with hardly any headings (a file listing, a feed, an app) still has things to say:
  // take its longer links as the items instead.
  if (out.length < 5) {
    var as = doc.querySelectorAll('a[href]');
    for (var k = 0; k < as.length && out.length < 16; k++) {
      var l = as[k];
      if (l.closest('.wbf-keep') || l.closest('[data-wbf-hide]') || l.closest('nav') || l.closest('footer') || l.closest('[data-wbf-head]') || l.closest('[data-wbf-nav]')) continue;
      var lt = clip(l.innerText || l.textContent || '', 110);
      if (lt.length < 24 || lt.split(' ').length < 4 || seenText[lt]) continue;
      seenText[lt] = 1;
      out.push({ t: lt, h: l.href, p: '' });
    }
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
// ---- What kind of site is this? ----------------------------------------------------------------
// Each era has several styles, and the one that opens is the one that suits the page: a news front
// page gets the 2002 news portal, a code host gets the 2002 message board. This is a rule of thumb
// built from the address, the page's own metadata and its shape. Nothing leaves the browser.
function metaOf(name) {
  var m = doc.querySelector('meta[property="' + name + '"], meta[name="' + name + '"]');
  return m ? (m.getAttribute('content') || '') : '';
}
function classify() {
  var sc = { news: 0, reference: 0, code: 0, shop: 0, social: 0, media: 0, personal: 0, corporate: 0, app: 0 };
  var h = host, og = metaOf('og:type').toLowerCase();
  var text = (doc.body.innerText || '').slice(0, 40000);
  var words = text.split(/\s+/).length, links = doc.links.length;
  function n(sel) { return doc.querySelectorAll(sel).length; }
  function hits(re) { var m = text.match(re); return m ? m.length : 0; }
  // 1. the address
  if (/(^|\.)(news|nytimes|washingtonpost|theguardian|bbc|cnn|reuters|apnews|npr|wsj|bloomberg|politico|axios|theatlantic|newyorker|latimes|aljazeera|economist|ft|usatoday|nbcnews|cbsnews|abcnews|foxnews|vox|slate|time)\./.test(h) || /(times|herald|tribune|gazette|post|journal|daily|chronicle|globe)\b/.test(h.split('.')[0])) sc.news += 5;
  if (/wikipedia|wiktionary|wiki|fandom|britannica|dictionary|arxiv|pubmed|ncbi|readthedocs|(^|\.)docs\.|(^|\.)developer\.|mdn|stackexchange|scholar|\.edu$|\.gov$/.test(h)) sc.reference += 5;
  if (/github|gitlab|bitbucket|npmjs|pypi|crates\.io|stackoverflow|codepen|sourceforge|rubygems|packagist|hex\.pm|pkg\.go\.dev|huggingface/.test(h)) sc.code += 6;
  if (/amazon|ebay|etsy|walmart|target|bestbuy|aliexpress|ikea|wayfair|shopify|(^|\.)shop\.|(^|\.)store\./.test(h)) sc.shop += 6;
  if (/reddit|twitter|(^|\.)x\.com|facebook|instagram|mastodon|bsky|threads|tumblr|linkedin|ycombinator|discourse|forum|community|quora|lemmy|discord/.test(h)) sc.social += 6;
  if (/youtube|vimeo|twitch|spotify|soundcloud|netflix|tiktok|bandcamp|imdb|flickr|dailymotion|letterboxd|podcasts?/.test(h)) sc.media += 6;
  if (/github\.io|substack|medium|wordpress|blogspot|neocities|bearblog|ghost\.io|(^|\.)blog\.|~/.test(h + w.location.pathname)) sc.personal += 4;
  // 2. what the page says it is
  if (og === 'article') { sc.news += 2; sc.personal += 1; }
  if (og.indexOf('product') === 0) sc.shop += 4;
  if (og.indexOf('video') === 0 || og.indexOf('music') === 0) sc.media += 4;
  if (og === 'profile') { sc.personal += 3; sc.social += 2; }
  var ld = '';
  Array.prototype.forEach.call(doc.querySelectorAll('script[type="application/ld+json"]'), function (x) { if (ld.length < 20000) ld += x.textContent; });
  if (/"NewsArticle"|"NewsMediaOrganization"|"ReportageNewsArticle"/.test(ld)) sc.news += 4;
  if (/"Product"|"Offer"/.test(ld)) sc.shop += 3;
  if (/"VideoObject"|"MusicRecording"|"Movie"|"PodcastEpisode"/.test(ld)) sc.media += 3;
  if (/"SoftwareSourceCode"|"SoftwareApplication"/.test(ld)) sc.code += 3;
  if (/"Person"|"BlogPosting"|"Blog"/.test(ld)) sc.personal += 2;
  if (/"ScholarlyArticle"|"TechArticle"|"FAQPage"|"HowTo"/.test(ld)) sc.reference += 3;
  // 3. its shape
  var heads = n('h1,h2,h3,[data-wbf-h]'), times = n('time'), code = n('pre,code'), inputs = n('input,select,textarea'), buttons = n('button,[role=button]');
  if (heads >= 10 && links > 120 && words / Math.max(1, links) < 12) sc.news += 3;
  if (times >= 6) { sc.news += 1; sc.social += 1; }
  if (code >= 6) sc.code += 3; else if (code >= 2) sc.code += 1;
  if (words > 2500 && links / words < 0.06) sc.reference += 2;
  if (n('sup.reference,.mw-parser-output,#toc,.toc,nav[aria-label*="ontents"]')) sc.reference += 3;
  var prices = hits(/[$\u20ac\u00a3]\s?\d[\d,]*(\.\d\d)?/g);
  if (prices >= 6) sc.shop += 3;
  if (/add to (cart|bag|basket)|buy now|checkout|free shipping/i.test(text)) sc.shop += 3;
  if (n('video,audio,[data-wbf-embed]') >= 2) sc.media += 2;
  if (hits(/\b(reply|replies|upvote|retweet|repost|followers|comments?)\b/gi) >= 8) sc.social += 3;
  if (/\b(about me|my (blog|photos|projects|cv|resume)|i am a|i'm a)\b/i.test(text)) sc.personal += 3;
  if (words < 900 && links < 90 && /\b(pricing|get started|request a demo|contact sales|our customers|solutions|start for free|free trial|book a demo)\b/i.test(text)) sc.corporate += 5;
  if (/\b(all rights reserved|careers|investors|press)\b/i.test(text) && words < 1500) sc.corporate += 1;
  if ((inputs >= 8 || buttons >= 30) && words < 700) sc.app += 4;
  if (n('[role=application],[role=grid],[contenteditable=true]')) sc.app += 2;
  var order = Object.keys(sc).sort(function (a, b) { return sc[b] - sc[a]; });
  return { kind: sc[order[0]] >= 3 ? order[0] : 'general', kind2: sc[order[1]] >= 2 ? order[1] : '', scores: sc };
}

// The site's own signature colour, so some styles can keep a thread of the original.
function rgbOf(str) { var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/.exec(str || ''); return m ? [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]] : null; }
function lum(c) { return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }
function sat(c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; }
function hexOf(c) { return '#' + c.slice(0, 3).map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
function hueOf(c) {
  var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, hh = 0;
  if (d) { hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; }
  return Math.round(((hh * 60) + 360) % 360);
}
function readColours() {
  var probe = el('span'); probe.style.color = metaOf('theme-color') || 'transparent';
  doc.body.appendChild(probe);
  var best = rgbOf(w.getComputedStyle(probe).color);
  doc.body.removeChild(probe);
  if (best && (best[3] === 0 || sat(best) < 0.3 || lum(best) > 0.9)) best = null;
  if (!best) {
    var cand = doc.querySelectorAll('a[href], button, [role=button]'), score = 0;
    for (var i = 0; i < cand.length && i < 80; i++) {
      var cs = w.getComputedStyle(cand[i]), list = [rgbOf(cs.backgroundColor), rgbOf(cs.color)];
      for (var j = 0; j < 2; j++) {
        var c = list[j];
        if (!c || c[3] < 0.5) continue;
        var v = sat(c) * (j === 0 ? 1.3 : 1) * (lum(c) > 0.08 && lum(c) < 0.85 ? 1 : 0.2);
        if (v > score) { score = v; best = c; }
      }
    }
    if (score < 0.35) best = null;
  }
  var bg = rgbOf(w.getComputedStyle(doc.body).backgroundColor);
  if (!bg || bg[3] < 0.5) bg = rgbOf(w.getComputedStyle(root).backgroundColor);
  if (!bg || bg[3] < 0.5) bg = [255, 255, 255, 1];
  return { accent: best ? hexOf(best) : '', hue: best ? hueOf(best) : hash(host) % 360, dark: lum(bg) < 0.35 };
}
// A stable made-up number for each headline (votes, views), so every style shows the same ones.
Array.prototype.forEach.call(doc.querySelectorAll('h1,h2,h3,[data-wbf-h]'), function (h) {
  if (h.closest('.wbf-keep') || h.closest('[data-wbf-hide]')) return;
  mark(h, 'data-wbf-n', String(12 + hash((h.textContent || '').trim()) % 2400));
});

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
(function () { var k = classify(), c = readColours(); PAGE.kind = k.kind; PAGE.kind2 = k.kind2; PAGE.scores = k.scores; PAGE.accent = c.accent; PAGE.hue = c.hue; PAGE.dark = c.dark; })();
// Black or white, whichever reads on the given colour.
function inkOn(hex) { var c = [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)]; return lum(c) > 0.55 ? '#000' : '#fff'; }

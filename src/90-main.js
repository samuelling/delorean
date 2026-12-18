// ---- Start-up, keeping up with the page, and switching off ----------------------------------------
bar = makeBar();

// Pages keep adding content after they load. Re-read new parts with the page's own layout in force:
// our stylesheet is switched off and on again inside one task, so nothing is painted in between.
var rescans = 0, pending = null;
function rescan() {
  pending = null;
  if (rescans++ > 150) return;                          // pages that keep loading as you scroll
  var was = style.disabled;
  style.disabled = true;
  try {
    // let out anything the page has shown since it was noted as hidden
    for (var i = noneList.length - 1; i >= 0; i--) {
      var n = noneList[i];
      n.removeAttribute('data-wbf-none');
      if (!n.isConnected || w.getComputedStyle(n).display === 'none') { if (n.isConnected) n.setAttribute('data-wbf-none', '1'); else noneList.splice(i, 1); }
      else { noneList.splice(i, 1); seenSet.delete(n); }
    }
    scan(doc.body, true);
  } catch (e) {}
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
  era: function () { return (cur && cur.id) || 'starting'; },
  style: function () { return curStyle && curStyle.id; },
  styles: function (id) { return (ERA[id || (cur && cur.id)] || { styles: [] }).styles.map(function (S) { return S.id; }); },
  kind: function () { return PAGE.kind; },
  page: function () { return { kind: PAGE.kind, kind2: PAGE.kind2, scores: PAGE.scores, accent: PAGE.accent, hue: PAGE.hue, dark: PAGE.dark, site: PAGE.site, words: PAGE.words, links: PAGE.links,
    nav: PAGE.nav.map(function (n) { return n.t; }), heads: PAGE.heads.map(function (h) { return h.t; }), actions: PAGE.actions.map(function (a) { return a.t; }) }; },
  setEra: function (id, styleId) { if (ERA[id]) setEra(id, false, styleId); },
  nextStyle: nextStyle,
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
}
if (O.era && ERA[O.era]) begin(O.era);
else if (ext) begin('geocities');
else sget('era', 'geocities', begin);

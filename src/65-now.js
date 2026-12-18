// ---- The present ------------------------------------------------------------------------------------
// Now: the page as its authors shipped it. The dial stays so you can leave again.
era({
  id: 'now', year: NOWD.getFullYear(), label: 'NOW', name: 'The present',
  styles: [{ id: 'asis', name: 'As shipped', css: function () { return ''; }, build: function () {} }]
});

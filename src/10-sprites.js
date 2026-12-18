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

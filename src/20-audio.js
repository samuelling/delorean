// ---- Sound: a few original chiptune loops and a synthesized modem handshake ---------------------
// Browsers only allow sound after a click, so music starts from the splash screen or the bar's
// music button, never by itself.
var AC = w.AudioContext || w.webkitAudioContext;
var snd = { ctx: null, timer: null, on: false, tune: null, step: 0 };
var TUNES = {
  // the Teletype: no music, just the machine printing (see clack)
  teletype: { machine: true },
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
  if (T.machine) return true;                           // a machine, not a tune: it makes its noise as it works
  snd.timer = setInterval(function () {
    var c = snd.ctx, t = c.currentTime + 0.02, i = snd.step++, sec = T.ms / 1000;
    var m = T.lead[i % T.lead.length];
    if (m) beep(hz(m), t, sec * (T.long ? 5 : 1.1), T.wave, T.vol);
    if (i % 2 === 0) beep(hz(T.bass[(i >> 2) % T.bass.length]), t, sec * 1.8, T.long ? 'sine' : 'triangle', T.vol * 1.5);
    if (T.hat && i % 2 === 1) hiss(t, 0.04, T.vol * 0.9, 8000);
  }, T.ms);
  return true;
}
// One keystroke of a Teletype: the type bar striking, a thump from the carriage, and the bell.
function clack(ch) {
  if (!snd.on || snd.tune !== 'teletype' || !snd.ctx) return;
  var t = snd.ctx.currentTime + 0.005;
  if (ch === '\x07') { beep(1960, t, 1.2, 'sine', 0.05); beep(3920, t, 0.6, 'sine', 0.015); return; }
  if (ch === '\n') { hiss(t, 0.18, 0.05, 900); beep(70, t, 0.2, 'triangle', 0.08); return; }
  hiss(t, 0.03, ch === ' ' ? 0.02 : 0.07, 3500 + Math.random() * 1500);
  beep(110 + Math.random() * 30, t, 0.05, 'triangle', 0.05);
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

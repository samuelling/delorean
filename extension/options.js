const DEFAULTS = { theme: 'random', splash: true, music: true, sparkles: true, always: false };
const ALL_SITES = { origins: ['http://*/*', 'https://*/*'] };
const AUTO_ID = 'wbf-auto';

// Names must match the themes in wayback.js
const THEMES = [
  { name: 'random', label: 'Surprise me', bg: 'linear-gradient(90deg,#f00,#fa0,#ff0,#0c0,#09f,#60f,#f0f)', fg: '#000' },
  { name: 'Deep Space', bg: '#000022', fg: '#ffff00' },
  { name: 'Parchment', bg: '#f4e4b0', fg: '#330000' },
  { name: 'Hot Pink Argyle', bg: '#ff00aa', fg: '#ffffff' },
  { name: 'Matrix Green', bg: '#001a00', fg: '#33ff33' },
  { name: 'Sky and Clouds', bg: '#66ccff', fg: '#000066' },
  { name: 'Disco Checker', bg: '#220044', fg: '#ffffff' }
];

const $ = (id) => document.getElementById(id);
const say = (t) => { $('status').textContent = t; if (t) setTimeout(() => { if ($('status').textContent === t) $('status').textContent = ''; }, 2500); };

async function setAuto(on) {
  const have = await chrome.scripting.getRegisteredContentScripts({ ids: [AUTO_ID] });
  if (on && !have.length) {
    await chrome.scripting.registerContentScripts([{
      id: AUTO_ID, matches: ALL_SITES.origins, js: ['auto.js'], runAt: 'document_idle', persistAcrossSessions: true
    }]);
  } else if (!on && have.length) {
    await chrome.scripting.unregisterContentScripts({ ids: [AUTO_ID] });
  }
}

function paintThemes(current) {
  const box = $('themes');
  box.textContent = '';
  THEMES.forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t.label || t.name;
    b.style.background = t.bg;
    b.style.color = t.fg;
    b.style.fontFamily = '"Comic Sans MS","Chalkboard SE",cursive';
    b.setAttribute('aria-pressed', String(t.name === current));
    b.addEventListener('click', async () => {
      await chrome.storage.sync.set({ theme: t.name });
      paintThemes(t.name);
      say('Saved. Applies the next time you geocitify a page.');
    });
    box.appendChild(b);
  });
}

async function init() {
  const s = Object.assign({}, DEFAULTS, await chrome.storage.sync.get(DEFAULTS));
  paintThemes(s.theme);
  ['splash', 'music', 'sparkles'].forEach((k) => {
    $(k).checked = s[k];
    $(k).addEventListener('change', async () => { await chrome.storage.sync.set({ [k]: $(k).checked }); say('Saved.'); });
  });

  // Always-on is only really on if Chrome still holds the permission
  const granted = await chrome.permissions.contains(ALL_SITES);
  $('always').checked = s.always && granted;
  if (s.always && !granted) { await chrome.storage.sync.set({ always: false }); await setAuto(false); }

  $('always').addEventListener('change', async () => {
    if ($('always').checked) {
      const ok = await chrome.permissions.request(ALL_SITES);   // must run straight from the click
      if (!ok) { $('always').checked = false; say('Left off: permission was not granted.'); return; }
      await setAuto(true);
      await chrome.storage.sync.set({ always: true });
      say('On. Every page you open from now on gets the treatment.');
    } else {
      await chrome.storage.sync.set({ always: false });
      await setAuto(false);
      await chrome.permissions.remove(ALL_SITES);
      say('Off. Permission handed back.');
    }
  });
}
init();

// Settings live in chrome.storage.sync. The background worker watches them and keeps live mode's
// content script registered (or not) to match, so this page only reads and writes settings.
const DEFAULTS = {
  era: 'geocities', theme: 'random', splash: true, music: true, sparkles: true, dialup: true, always: false,
  exclude: ['claude.ai', 'mail.google.com', 'calendar.google.com', 'docs.google.com', 'accounts.google.com', 'outlook.office.com', 'outlook.office365.com', 'outlook.live.com']
};
const ALL_SITES = { origins: ['http://*/*', 'https://*/*'] };

// Ids and labels must match the eras in wayback.js
const ERAS = [
  ['bbs', '1985', 'Dial-up BBS'], ['mosaic', '1993', 'First web pages'], ['netscape', '1996', 'Early commercial'], ['geocities', '1999', 'GeoCities'],
  ['portal', '2002', 'Dot-com portal'], ['profile', '2006', 'Social profile'], ['web2', '2009', 'Web 2.0'], ['flat', '2014', 'Flat design'],
  ['now', 'NOW', 'The present'], ['answer', '2030', 'Answer page'], ['agent', '2040', 'Agent web']
];
// Names must match the 1999 themes in wayback.js
const THEMES = [
  { name: 'random', label: 'Surprise me', bg: 'linear-gradient(90deg,#f00,#fa0,#ff0,#0c0,#09f,#60f,#f0f)', fg: '#000' },
  { name: 'Deep Space', bg: '#000022', fg: '#ffff00' }, { name: 'Parchment', bg: '#f4e4b0', fg: '#330000' },
  { name: 'Hot Pink Argyle', bg: '#ff00aa', fg: '#ffffff' }, { name: 'Matrix Green', bg: '#001a00', fg: '#33ff33' },
  { name: 'Sky and Clouds', bg: '#66ccff', fg: '#000066' }, { name: 'Disco Checker', bg: '#220044', fg: '#ffffff' }
];

const $ = (id) => document.getElementById(id);
const say = (t) => { $('status').textContent = t; if (t) setTimeout(() => { if ($('status').textContent === t) $('status').textContent = ''; }, 2600); };
const cleanHost = (h) => String(h || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
const okHost = (h) => /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(h) || h === 'localhost';

function paintEras(current) {
  const box = $('eras'); box.textContent = '';
  ERAS.forEach(([id, year, name]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-pressed', String(id === current));
    const y = document.createElement('b'); y.textContent = year;
    const n = document.createElement('span'); n.textContent = name;
    b.append(y, n);
    b.addEventListener('click', async () => { await chrome.storage.sync.set({ era: id }); paintEras(id); say('Saved. New pages start in ' + year + '.'); });
    box.appendChild(b);
  });
}
function paintThemes(current) {
  const box = $('themes'); box.textContent = '';
  THEMES.forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = t.label || t.name;
    b.style.background = t.bg; b.style.color = t.fg; b.style.fontFamily = '"Comic Sans MS","Chalkboard SE",cursive';
    b.setAttribute('aria-pressed', String(t.name === current));
    b.addEventListener('click', async () => { await chrome.storage.sync.set({ theme: t.name }); paintThemes(t.name); say('Saved.'); });
    box.appendChild(b);
  });
}
function paintSites(list) {
  const ul = $('sites'); ul.textContent = '';
  list.forEach((h) => {
    const li = document.createElement('li');
    const s = document.createElement('span'); s.textContent = h;
    const x = document.createElement('button'); x.type = 'button'; x.textContent = 'Remove'; x.setAttribute('aria-label', 'Remove ' + h);
    x.addEventListener('click', async () => { const next = list.filter((e) => e !== h); await chrome.storage.sync.set({ exclude: next }); paintSites(next); say('Removed ' + h + '.'); });
    li.append(s, x); ul.appendChild(li);
  });
  if (!list.length) { const li = document.createElement('li'); li.textContent = 'No exceptions.'; ul.appendChild(li); }
}

async function init() {
  const s = Object.assign({}, DEFAULTS, await chrome.storage.sync.get(DEFAULTS));
  paintEras(s.era); paintThemes(s.theme); paintSites(s.exclude);
  ['splash', 'music', 'sparkles', 'dialup'].forEach((k) => {
    $(k).checked = s[k];
    $(k).addEventListener('change', async () => { await chrome.storage.sync.set({ [k]: $(k).checked }); say('Saved.'); });
  });

  // Live mode is only really on while Chrome still holds the permission.
  const granted = await chrome.permissions.contains(ALL_SITES);
  $('always').checked = s.always && granted;
  if (s.always && !granted) await chrome.storage.sync.set({ always: false });
  $('always').addEventListener('change', async () => {
    if ($('always').checked) {
      const ok = await chrome.permissions.request(ALL_SITES);     // must run straight from the click
      if (!ok) { $('always').checked = false; say('Left off: permission was not granted.'); return; }
      await chrome.storage.sync.set({ always: true });
      say('On. Every page you open from now on gets the treatment.');
    } else {
      await chrome.storage.sync.set({ always: false });
      await chrome.permissions.remove(ALL_SITES);
      say('Off. Permission handed back.');
    }
  });

  $('addsite').addEventListener('submit', async (e) => {
    e.preventDefault();
    const h = cleanHost($('newsite').value);
    if (!okHost(h)) { say('That doesn\u2019t look like a site address. Try example.com.'); return; }
    const cur = Object.assign({}, DEFAULTS, await chrome.storage.sync.get(DEFAULTS)).exclude;
    const next = cur.indexOf(h) < 0 ? cur.concat([h]) : cur;
    await chrome.storage.sync.set({ exclude: next });
    $('newsite').value = ''; paintSites(next); say('Added ' + h + '.');
  });
  chrome.storage.onChanged.addListener((ch, area) => {
    if (area !== 'sync') return;
    if (ch.exclude) paintSites(ch.exclude.newValue || []);
    if (ch.era) paintEras(ch.era.newValue);
  });
}
init();

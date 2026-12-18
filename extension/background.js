// Delorean: background service worker.
// Click the toolbar button (or Alt+Shift+G) to toggle the filter on the current tab. With live
// live mode on, auto.js asks for it on every page load, except on the sites listed as exceptions.

const DEFAULTS = {
  era: 'geocities', variety: 'match', splash: true, music: true, sparkles: true, dialup: true, always: false,
  // Live mode leaves these alone from the start: mail, calendars, documents, and this assistant.
  exclude: ['claude.ai', 'mail.google.com', 'calendar.google.com', 'docs.google.com', 'accounts.google.com', 'outlook.office.com', 'outlook.office365.com', 'outlook.live.com']
};
const LABEL = { bbs: '1985', mosaic: '1993', netscape: '1996', geocities: '1999', portal: '2002', profile: '2006', web2: '2009', flat: '2014', now: 'NOW', answer: '2030', agent: '2040', after: '2126' };
const AUTO_ID = 'wbf-auto';
let eraTimer = null;
const ALL_SITES = ['http://*/*', 'https://*/*'];

async function settings() {
  return Object.assign({}, DEFAULTS, await chrome.storage.sync.get(DEFAULTS));
}
function cleanHost(h) { return String(h || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, ''); }
function okHost(h) { return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(h) || h === 'localhost'; }
function excluded(host, list) {
  host = cleanHost(host);
  return (list || []).some((e) => host === e || host.endsWith('.' + e));
}

async function isOn(tabId) {
  const [r] = await chrome.scripting.executeScript({ target: { tabId }, func: () => (window.__waybackFilter ? window.__waybackFilter.era() || 'on' : '') });
  return (r && r.result) || '';
}

async function showState(tabId, era) {
  await chrome.action.setBadgeBackgroundColor({ tabId, color: '#ff00aa' });
  await chrome.action.setBadgeText({ tabId, text: era ? (LABEL[era] || 'on') : '' });
  await chrome.action.setTitle({ tabId, title: era ? 'Back to the present (turn the filter off)' : 'Delorean: change this page\u2019s era' });
}

// auto = true when a page load asked for it (live mode): never toggles off, and skips splash screens.
async function run(tabId, auto) {
  try {
    if (auto && await isOn(tabId)) return true;
    const s = await settings();
    const opts = { era: s.era, variety: s.variety, music: s.music, sparkles: s.sparkles, dialup: s.dialup, splash: auto ? false : s.splash, auto: !!auto };
    await chrome.scripting.executeScript({ target: { tabId }, func: (o) => { window.__waybackOptions = o; }, args: [opts] });
    await chrome.scripting.executeScript({ target: { tabId }, files: ['wayback.js'] });
    const on = await isOn(tabId);
    await showState(tabId, on === 'starting' ? s.era : on);       // the style is still being looked up
    return true;
  } catch (e) {
    // Browser pages (chrome://, the Web Store, PDFs) can't be changed.
    if (!auto) {
      await chrome.action.setBadgeBackgroundColor({ tabId, color: '#888888' });
      await chrome.action.setBadgeText({ tabId, text: 'n/a' });
      await chrome.action.setTitle({ tabId, title: 'Delorean can\u2019t run on this page' });
    }
    return false;
  }
}

// Keep the live-mode content script in step with the settings.
async function syncAuto() {
  const s = await settings();
  const granted = await chrome.permissions.contains({ origins: ALL_SITES });
  const have = await chrome.scripting.getRegisteredContentScripts({ ids: [AUTO_ID] });
  if (!s.always || !granted) {
    if (have.length) await chrome.scripting.unregisterContentScripts({ ids: [AUTO_ID] });
    return;
  }
  const exact = (h) => h === 'localhost' || /^\d+(\.\d+){3}$/.test(h);          // no subdomains to cover
  const skip = s.exclude.map(cleanHost).filter(okHost).map((h) => (exact(h) ? '*://' + h + '/*' : '*://*.' + h + '/*'));
  const script = { id: AUTO_ID, matches: ALL_SITES, excludeMatches: skip, js: ['auto.js'], runAt: 'document_start', persistAcrossSessions: true };
  if (!skip.length) delete script.excludeMatches;
  if (have.length) await chrome.scripting.unregisterContentScripts({ ids: [AUTO_ID] });
  try {
    await chrome.scripting.registerContentScripts([script]);
  } catch (e) {
    // A bad exception pattern must not switch live mode off. The exceptions are checked again when
    // each page asks, so registering without them is still safe.
    delete script.excludeMatches;
    await chrome.scripting.registerContentScripts([script]);
  }
}

chrome.action.onClicked.addListener((tab) => { if (tab.id != null) run(tab.id, false); });
chrome.runtime.onInstalled.addListener(() => { syncAuto(); });
chrome.runtime.onStartup.addListener(() => { syncAuto(); });
chrome.storage.onChanged.addListener((changes, area) => { if (area === 'sync' && (changes.always || changes.exclude)) syncAuto(); });

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  const tab = sender.tab;
  if (!msg || !tab || tab.id == null) return;
  if (msg.type === 'wbf-auto') {
    if (sender.frameId !== 0) { reply({ apply: false }); return; }
    settings().then(async (s) => {
      let host = '';
      try { host = new URL(tab.url || sender.url || '').hostname; } catch (e) {}
      const go = s.always && !excluded(host, s.exclude) && await run(tab.id, true);
      reply({ apply: !!go });
    });
    return true;                                   // answer comes later
  }
  if (msg.type === 'wbf-era' && LABEL[msg.era]) {
    // Remember the era for next time. Written once the dial stops turning: synced storage allows
    // only so many writes a minute.
    clearTimeout(eraTimer);
    eraTimer = setTimeout(() => chrome.storage.sync.set({ era: msg.era }), 700);
    showState(tab.id, msg.era);
  } else if (msg.type === 'wbf-shown' && LABEL[msg.era]) {
    showState(tab.id, msg.era);
  } else if (msg.type === 'wbf-off') {
    showState(tab.id, '');
  } else if (msg.type === 'wbf-exclude') {
    const h = cleanHost(msg.host);
    if (okHost(h)) settings().then((s) => { if (s.exclude.indexOf(h) < 0) chrome.storage.sync.set({ exclude: s.exclude.concat([h]) }); });
  }
});

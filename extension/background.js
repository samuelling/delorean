// Wayback Filter — background service worker.
// Click the toolbar button (or Alt+Shift+G) to toggle the filter on the current tab.
// With "always on" enabled in the options, auto.js asks for it on every page load.

const DEFAULTS = { theme: 'random', splash: true, music: true, sparkles: true, always: false };

async function settings() {
  return Object.assign({}, DEFAULTS, await chrome.storage.sync.get(DEFAULTS));
}

async function isOn(tabId) {
  const [r] = await chrome.scripting.executeScript({ target: { tabId }, func: () => !!window.__waybackFilter });
  return !!(r && r.result);
}

async function showState(tabId, on) {
  await chrome.action.setBadgeBackgroundColor({ tabId, color: '#ff00aa' });
  await chrome.action.setBadgeText({ tabId, text: on ? "'98" : '' });
  await chrome.action.setTitle({ tabId, title: on ? 'Back to the future (turn the filter off)' : 'Geocitify this page' });
}

// auto = true when a page load asked for it (always-on mode): never toggles off, and skips the splash screen.
async function run(tabId, auto) {
  try {
    if (auto && await isOn(tabId)) return;
    const s = await settings();
    const opts = { theme: s.theme, music: s.music, sparkles: s.sparkles, splash: auto ? false : s.splash };
    await chrome.scripting.executeScript({ target: { tabId }, func: (o) => { window.__waybackOptions = o; }, args: [opts] });
    await chrome.scripting.executeScript({ target: { tabId }, files: ['wayback.js'] });
    await showState(tabId, await isOn(tabId));
  } catch (e) {
    // Browser pages (chrome://, the Web Store, PDFs) can't be reskinned.
    if (!auto) {
      await chrome.action.setBadgeBackgroundColor({ tabId, color: '#888888' });
      await chrome.action.setBadgeText({ tabId, text: 'n/a' });
      await chrome.action.setTitle({ tabId, title: "Wayback Filter can't run on this page" });
    }
  }
}

chrome.action.onClicked.addListener((tab) => { if (tab.id != null) run(tab.id, false); });

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && msg.type === 'wbf-auto' && sender.tab && sender.tab.id != null && sender.frameId === 0) {
    settings().then((s) => { if (s.always) run(sender.tab.id, true); });
  }
});

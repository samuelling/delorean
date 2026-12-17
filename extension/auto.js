// Registered on every page only while "always on" is enabled in the options.
// Asks the background worker to apply the filter to this tab.
try { chrome.runtime.sendMessage({ type: 'wbf-auto' }); } catch (e) {}

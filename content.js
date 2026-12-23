async function applySettings() {
  const settings = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  for (const [name, enabled] of Object.entries(settings)) {
    document.documentElement.toggleAttribute(`data-${name.toLowerCase()}`, enabled);
  }
}

chrome.storage.onChanged.addListener(applySettings);
applySettings();

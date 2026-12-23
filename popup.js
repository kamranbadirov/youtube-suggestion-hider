async function initializeToggles() {
  const settings = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  for (const [name, enabled] of Object.entries(settings)) {
    const toggle = document.getElementById(name);
    toggle.checked = enabled;
    toggle.addEventListener("change", () => {
      chrome.storage.sync.set({ [name]: toggle.checked });
    });
  }
}

initializeToggles();

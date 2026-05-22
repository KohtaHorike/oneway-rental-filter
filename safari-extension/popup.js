document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("toggle");

  browser.storage.local.get("enabled").then((data) => {
    const enabled = data.enabled !== false;
    toggle.checked = enabled;
  });

  toggle.addEventListener("change", () => {
    const enabled = toggle.checked;
    browser.storage.local.set({ enabled });

    browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
      if (tabs[0]) {
        browser.tabs.sendMessage(tabs[0].id, { enabled });
      }
    });
  });
});

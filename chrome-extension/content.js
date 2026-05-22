const STYLE_ID = "katamichi-filter-style";
const CSS = ".show-entry-end { display: none !important; }";

function applyFilter(enabled) {
  let style = document.getElementById(STYLE_ID);
  if (enabled) {
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = CSS;
      (document.head || document.documentElement).appendChild(style);
    }
  } else {
    if (style) {
      style.remove();
    }
  }
}

chrome.storage.local.get("enabled", (data) => {
  applyFilter(data.enabled !== false);
});

chrome.runtime.onMessage.addListener((message) => {
  applyFilter(message.enabled);
});

/**
 * Isolated-world language bridge.
 * Forwards the user's selected UI language ("es" | "en") from chrome.storage.local
 * to MAIN-world page hooks via dataset and a CustomEvent.
 */
(function () {
  const KEY = "itinLang";
  const EVENT = "__ITIN_LANG_EVENT__";

  function publish(lang) {
    const normalized = lang === "es" ? "es" : "en";
    try {
      if (document.documentElement) {
        document.documentElement.dataset.itinLang = normalized;
      }
    } catch (_) {}
    window.dispatchEvent(new CustomEvent(EVENT, { detail: normalized }));
  }

  function read() {
    try {
      chrome.storage.local.get([KEY], (res) => publish(res && res[KEY]));
    } catch (_) {
      publish("en");
    }
  }

  read();
  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes[KEY]) publish(changes[KEY].newValue);
    });
  } catch (_) {}

  // Privacy-safe diagnostic bridge from MAIN-world page hooks -> background.js
  window.addEventListener("__ITIN_DIAG_LOG__", (e) => {
    try {
      const d = e && e.detail;
      if (!d || typeof d !== "object") return;
      chrome.runtime.sendMessage({
        type: "APPEND_DIAG_LOG",
        level: d.level || "info",
        src: d.src || "hook",
        event: d.event || "HOOK_EVENT",
        detail: d.detail || ""
      }).catch(() => {});
    } catch (_) {}
  });
})();

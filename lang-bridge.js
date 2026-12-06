/**
 * Isolated-world language bridge.
 * Forwards the user's selected UI language ("es" | "en") from chrome.storage.local
 * to MAIN-world page hooks via dataset and a CustomEvent.
 */
(function () {
  const KEY = "itinLang";
  const EVENT = "__ITIN_LANG_EVENT__";

  function publish(lang) {
    const normalized = lang === "en" ? "en" : "es";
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
      publish("es");
    }
  }

  read();
  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes[KEY]) publish(changes[KEY].newValue);
    });
  } catch (_) {}
})();

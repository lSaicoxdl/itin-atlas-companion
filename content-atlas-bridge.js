/**
 * Local bridge between ITIN Atlas (itin-atlas.pages.dev) and the ITIN Atlas Companion extension.
 * Runs 100% locally inside the browser; forwards only allowlisted launch actions.
 */
(() => {
  "use strict";

  const ALLOWED_ACTIONS = new Set([
    "START_CHASE_PRE",
    "START_BOFA_PRE",
    "START_C1_ADDRESS",
    "START_REGISTRATION",
    "START_CHASE_CARDED_ENROLL",
    "START_CREDIT_SIGNUP"
  ]);

  const version =
    (chrome.runtime && chrome.runtime.getManifest && chrome.runtime.getManifest().version) || "1.0.0";

  function announceReady() {
    try {
      if (document.documentElement) {
        document.documentElement.dataset.itinAtlasCompanion = version;
      }
      window.dispatchEvent(new CustomEvent("itin-atlas:ready", { detail: { version } }));
    } catch (_) {}
  }

  announceReady();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", announceReady, { once: true });
  }

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    const msg = event.data;
    if (!msg || (msg.type !== "ITIN_ATLAS_LAUNCH" && msg.type !== "ITIN_TOOLS_LAUNCH")) return;
    if (!ALLOWED_ACTIONS.has(msg.action)) return;

    const payload = { type: msg.action };
    if (msg.action === "START_BOFA_PRE") {
      const idx = Number(msg.cardIndex);
      if (!Number.isInteger(idx) || idx < 1 || idx > 6) return;
      payload.cardIndex = idx;
    } else if (msg.action === "START_C1_ADDRESS") {
      payload.product = msg.product === "business" ? "business" : "personal";
    }

    try {
      chrome.runtime.sendMessage(payload, (response) => {
        const lastErr = chrome.runtime.lastError;
        window.postMessage(
          {
            type: "ITIN_ATLAS_RESULT",
            reqId: msg.reqId || null,
            ok: Boolean(!lastErr && response && response.ok),
            error: lastErr ? lastErr.message : (response && response.error) || ""
          },
          window.location.origin
        );
      });
    } catch (err) {
      window.postMessage(
        {
          type: "ITIN_ATLAS_RESULT",
          reqId: msg.reqId || null,
          ok: false,
          error: err && err.message ? err.message : "Extension bridge error"
        },
        window.location.origin
      );
    }
  });
})();

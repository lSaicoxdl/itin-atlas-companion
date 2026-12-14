/**
 * ITIN Atlas Companion — Background Service Worker (100% Local & Offline).
 * All hooks (Chase cardless/carded netbank, Chase pre-approval, BofA 6 pre-quals,
 * Credit.com ITIN signup, Capital One forced address, and Alliant CU local analyzer)
 * run strictly inside your browser with temporary 5-minute rules and zero remote servers.
 */
const ACTIVE_RULE_IDS = [100, 101];
const LEGACY_REDIRECT_IDS = [1, 2, 3, 4, 5, 6, 7];

const SITE_CONFIG = {
  openUrl:
    "https://secure.chase.com/web/oao/application/retail?cfgCode=502002&sourceCode=WHMDEF&SourceCode=WHMDEF#/origination/gettingStarted/gettingStarted/initiate",
  enrollUrl:
    "https://secure.chase.com/web/auth/enrollment#/enroll/onlineEnrollment/gettingStarted/index?LOB=",
  preUrl:
    "https://secure.chase.com/web/oao/application/card?cfgCode=PREAPPROVEDCONCC&flowVersion=REACT#/origination/preapproved/index/index;cellCode=63D5",
  c1PreUrl: "https://www.capitalone.com/apply/credit-cards/preapprove/",
  c1BusinessUrl: "https://www.capitalone.com/apply/small-business/preapprove/all/",
  creditSignupUrl: "https://app.credit.com/sign-up",
  cspRule: {
    id: 100,
    priority: 10,
    action: {
      type: "modifyHeaders",
      responseHeaders: [
        { header: "content-security-policy", operation: "remove" },
        { header: "content-security-policy-report-only", operation: "remove" }
      ]
    },
    condition: {
      urlFilter: "||chase.com/",
      resourceTypes: ["main_frame", "sub_frame", "script", "xmlhttprequest"]
    }
  },
  bofaCspRule: {
    id: 101,
    priority: 10,
    action: {
      type: "modifyHeaders",
      responseHeaders: [
        { header: "content-security-policy", operation: "remove" },
        { header: "content-security-policy-report-only", operation: "remove" }
      ]
    },
    condition: {
      urlFilter: "||secure.bankofamerica.com/",
      resourceTypes: ["main_frame", "sub_frame", "script", "xmlhttprequest"]
    }
  },
  bofaCards: [
    {
      id: 1,
      name: "Bank of America® Customized Cash Rewards Credit Card",
      desc: "3% de reembolso en categoría elegida · Sin cuota anual",
      descEn: "3% cash back in choice category · No annual fee",
      url:
        "https://secure.bankofamerica.com/apply-now-services/cards-prequal/initialize-prequal?requesttype=CCAPQ&campaignid=4079537&productoffercode=8H&appflow=USA&locale=en_US&lobchannelcode=BPCSPP",
      image: "cards/bofa-1.png"
    },
    {
      id: 2,
      name: "Bank of America® Unlimited Cash Rewards Credit Card",
      desc: "1.5% de reembolso ilimitado · Sin cuota anual",
      descEn: "1.5% unlimited cash back · No annual fee",
      url:
        "https://secure.bankofamerica.com/apply-now-services/cards-prequal/initialize-prequal?requesttype=CCAPQ&campaignid=4082058&productoffercode=6E&appflow=USA&locale=en_US&lobchannelcode=BPCSPP",
      image: "cards/bofa-2.png"
    },
    {
      id: 3,
      name: "BankAmericard® Credit Card",
      desc: "0% APR introductorio hasta 18 meses · Sin cuota anual",
      descEn: "0% Intro APR up to 18 billing cycles · No annual fee",
      url:
        "https://secure.bankofamerica.com/apply-now-services/cards-prequal/initialize-prequal?requesttype=CCAPQ&campaignid=4079405&productoffercode=5F&appflow=USA&locale=en_US&lobchannelcode=BPCSPP",
      image: "cards/bofa-3.png"
    },
    {
      id: 4,
      name: "Bank of America® Travel Rewards Credit Card",
      desc: "1.5x puntos en viajes · Sin cuota anual · 0% FTF",
      descEn: "1.5x travel points · No annual fee · 0% FTF",
      url:
        "https://secure.bankofamerica.com/apply-now-services/cards-prequal/initialize-prequal?requesttype=CCAPQ&campaignid=4079332&productoffercode=92&appflow=USA&locale=en_US&lobchannelcode=BPCSPP",
      image: "cards/bofa-4.png"
    },
    {
      id: 5,
      name: "Bank of America® Premium Rewards® Credit Card",
      desc: "2x viajes/restaurantes · $100 crédito aerolínea",
      descEn: "2x travel/dining · $100 airline incidental credit",
      url:
        "https://secure.bankofamerica.com/apply-now-services/cards-prequal/initialize-prequal?requesttype=CCAPQ&campaignid=4079484&productoffercode=D9&appflow=USA&locale=en_US&lobchannelcode=BPCSPP",
      image: "cards/bofa-5.png"
    },
    {
      id: 6,
      name: "Bank of America® Premium Rewards® Elite Credit Card",
      desc: "Beneficios premium de viaje · $300 crédito · Salas VIP",
      descEn: "Premium travel perks · $300 credit · Airport lounges",
      url:
        "https://secure.bankofamerica.com/apply-now-services/cards-prequal/initialize-prequal?requesttype=CCAPQ&campaignid=4079322&productoffercode=R9&appflow=USA&locale=en_US&lobchannelcode=BPCSPP",
      image: "cards/bofa-6.png"
    }
  ]
};

const HOOK_TTL_MS = 5 * 60 * 1000;
const SCRIPT_IDS = {
  chaseopen: "itin-chase",
  chaseenroll: "itin-chase",
  chasepre: "itin-chase",
  bofapre: "itin-bofa",
  c1address: "itin-c1",
  creditsignup: "itin-credit"
};
const armedTabs = new Set();

async function clearStaleRedirects() {
  const [dynamicRules, sessionRules] = await Promise.all([
    chrome.declarativeNetRequest.getDynamicRules(),
    chrome.declarativeNetRequest.getSessionRules()
  ]);
  const isStale = (rule) => {
    const redirect = rule.action && rule.action.redirect;
    const target = redirect ? redirect.extensionPath || redirect.url || "" : "";
    return LEGACY_REDIRECT_IDS.includes(rule.id) || /chaseopen|chasepre/i.test(String(target));
  };
  const dynamicIds = dynamicRules.filter(isStale).map((rule) => rule.id);
  const sessionIds = sessionRules.filter(isStale).map((rule) => rule.id);
  if (dynamicIds.length) {
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: dynamicIds });
  }
  if (sessionIds.length) {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: sessionIds });
  }
}

async function clearChaseCache() {
  try {
    await chrome.browsingData.removeCache({
      origins: ["https://asset.chase.com", "https://secure.chase.com"]
    });
  } catch (_) {}
}

async function enableSiteRules() {
  await clearStaleRedirects();
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: ACTIVE_RULE_IDS,
    addRules: [SITE_CONFIG.cspRule, SITE_CONFIG.bofaCspRule]
  });
  await chrome.action.setBadgeText({ text: "ON" });
  await chrome.action.setBadgeBackgroundColor({ color: "#047857" });
}

async function disableSiteRules() {
  await clearStaleRedirects();
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: ACTIVE_RULE_IDS,
    addRules: []
  });
  await chrome.action.setBadgeText({ text: "" });
  armedTabs.clear();
}

const DIAG_LOGS_KEY = "atlasDiagLogs";
const MAX_DIAG_LOGS = 80;

function sanitizeLogDetail(raw) {
  let s = String(raw == null ? "" : raw);
  // Privacy sanitizer: never persist TINs/SSNs, card numbers, emails, or bearer tokens
  s = s.replace(/\b\d{3}-\d{2}-\d{4}\b/g, "[REDACTED-TIN]");
  s = s.replace(/\b\d{13,19}\b/g, "[REDACTED-CARD]");
  s = s.replace(/\b9\d{8}\b/g, "[REDACTED-TIN]");
  s = s.replace(/\b\d{9}\b/g, "[REDACTED-9D]");
  s = s.replace(/(Bearer\s+)[A-Za-z0-9._-]+/gi, "$1[REDACTED]");
  s = s.replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, "[REDACTED-EMAIL]");
  return s.slice(0, 260);
}

async function appendDiagLog(level, src, event, detail = "") {
  try {
    const entry = {
      ts: new Date().toISOString(),
      level: level === "error" || level === "warn" ? level : "info",
      src: String(src || "bg").slice(0, 24),
      event: String(event || "EVENT").slice(0, 48),
      detail: sanitizeLogDetail(detail)
    };
    const st = await chrome.storage.local.get([DIAG_LOGS_KEY]);
    const list = Array.isArray(st[DIAG_LOGS_KEY]) ? st[DIAG_LOGS_KEY] : [];
    list.push(entry);
    const trimmed = list.length > MAX_DIAG_LOGS ? list.slice(list.length - MAX_DIAG_LOGS) : list;
    await chrome.storage.local.set({ [DIAG_LOGS_KEY]: trimmed });
  } catch (_) {}
}

async function openFeature(feature, url) {
  await appendDiagLog("info", "bg", "OPEN_FEATURE_START", `feature=${feature}`);
  try {
    await enableSiteRules();
    if (feature === "chaseopen" || feature === "chaseenroll" || feature === "chasepre") {
      await clearChaseCache();
    }
    await armHook(feature);
    const tab = await chrome.tabs.create({ url, active: true });
    if (tab && tab.id) armedTabs.add(tab.id);
    const scripts = await chrome.scripting.getRegisteredContentScripts().catch(() => []);
    const rules = await chrome.declarativeNetRequest.getDynamicRules().catch(() => []);
    await appendDiagLog(
      "info",
      "bg",
      "OPEN_FEATURE_OK",
      `feature=${feature} scripts=${scripts.length} dnrRules=${rules.length}`
    );
    return { ok: true };
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    await appendDiagLog("error", "bg", "OPEN_FEATURE_ERROR", `feature=${feature} err=${msg}`);
    return { ok: false, error: msg };
  }
}

let hookTimer = null;

function hostMatches(feature, url) {
  try {
    const parsed = new URL(url);
    if (feature === "c1address") return parsed.hostname.endsWith("capitalone.com");
    if (feature === "creditsignup") return parsed.hostname === "app.credit.com" || parsed.hostname.endsWith(".credit.com");
    if (feature === "bofapre") return parsed.hostname.endsWith("bankofamerica.com");
    return parsed.hostname.endsWith("chase.com");
  } catch (_) {
    return false;
  }
}

async function currentHookSession() {
  const stored = await chrome.storage.session.get(["hookSession"]);
  const session = stored.hookSession;
  if (!session || !session.expiresAt || session.expiresAt <= Date.now()) return null;
  return session;
}

async function armHook(feature) {
  const session = { feature, expiresAt: Date.now() + HOOK_TTL_MS };
  await chrome.storage.session.set({ hookSession: session });
  await registerHook(feature);
  if (hookTimer) clearTimeout(hookTimer);
  hookTimer = setTimeout(() => {
    appendDiagLog("info", "bg", "HOOK_TTL_EXPIRED", `feature=${feature}`).catch(() => {});
    disarmHook().catch(() => {});
  }, HOOK_TTL_MS);
  return session;
}

async function registerHook(feature) {
  const id = SCRIPT_IDS[feature];
  if (!id) return;
  await clearRegisteredHooks();
  if (feature === "creditsignup") {
    await chrome.scripting.registerContentScripts([
      {
        id,
        matches: ["https://app.credit.com/*"],
        js: ["credit-hook.js"],
        runAt: "document_start",
        world: "MAIN",
        allFrames: false
      },
      {
        id: "itin-lang-bridge",
        matches: ["https://app.credit.com/*"],
        js: ["lang-bridge.js"],
        runAt: "document_start",
        allFrames: false
      }
    ]);
    return;
  }
  if (feature === "c1address") {
    await chrome.scripting.registerContentScripts([
      {
        id,
        matches: ["https://*.capitalone.com/*"],
        js: ["c1-address-hook.js"],
        runAt: "document_start",
        world: "MAIN",
        allFrames: true
      },
      {
        id: id + "-bridge",
        matches: ["https://*.capitalone.com/*"],
        js: ["c1-address-bridge.js"],
        runAt: "document_start",
        allFrames: true
      },
      {
        id: "itin-lang-bridge",
        matches: ["https://*.capitalone.com/*"],
        js: ["lang-bridge.js"],
        runAt: "document_start",
        allFrames: true
      }
    ]);
    return;
  }
  const matches = feature === "bofapre" ? ["https://*.bankofamerica.com/*"] : ["https://*.chase.com/*"];
  await chrome.scripting.registerContentScripts([
    {
      id,
      matches,
      js: ["chase-boa-hook.js"],
      runAt: "document_start",
      world: "MAIN",
      allFrames: true
    },
    {
      id: "itin-lang-bridge",
      matches,
      js: ["lang-bridge.js"],
      runAt: "document_start",
      allFrames: true
    }
  ]);
}

async function clearRegisteredHooks() {
  const ids = ["itin-chase", "itin-bofa", "itin-c1", "itin-c1-bridge", "itin-credit", "itin-lang-bridge"];
  const existing = await chrome.scripting.getRegisteredContentScripts().catch(() => []);
  const remove = existing.map((script) => script.id).filter((id) => ids.includes(id));
  if (remove.length) await chrome.scripting.unregisterContentScripts({ ids: remove });
}

async function disarmHook() {
  if (hookTimer) clearTimeout(hookTimer);
  hookTimer = null;
  await chrome.storage.session.remove("hookSession");
  await clearRegisteredHooks();
  await disableSiteRules();
}

async function injectC1Address(tabId, address) {
  const payload = JSON.stringify(address);
  await chrome.scripting.executeScript({
    target: { tabId },
    world: "MAIN",
    injectImmediately: true,
    func: (json) => {
      try {
        window.__ITIN_C1_ADDRESS__ = JSON.parse(json);
      } catch (_) {}
    },
    args: [payload]
  });
}

chrome.tabs.onRemoved.addListener((tabId) => {
  armedTabs.delete(tabId);
});

chrome.tabs.onUpdated.addListener((tabId, info, tab) => {
  if (!tab || !tab.url || info.status !== "complete") return;
  currentHookSession().then(async (session) => {
    if (!session || !hostMatches(session.feature, tab.url)) return;
    if (session.feature === "c1address") {
      const stored = await chrome.storage.local.get(["c1ForceAddress"]);
      if (stored.c1ForceAddress) await injectC1Address(tabId, stored.c1ForceAddress);
    }
  }).catch(() => {});
});

const KEEP_LOCAL_KEYS = new Set([
  "c1ForceAddress",
  "alliantLoginReady",
  "alliantLastAppId",
  "alliantAccountKey",
  "itinLang",
  "atlasTheme",
  "atlasDiagLogs",
  "atlasUpdateCheckCache"
]);

async function getStoredLang() {
  try {
    const stored = await chrome.storage.local.get(["itinLang"]);
    return stored && stored.itinLang === "es" ? "es" : "en";
  } catch (_) {
    return "en";
  }
}

chrome.runtime.onInstalled.addListener((details) => {
  disarmHook().catch(() => {});
  appendDiagLog("info", "bg", "EXT_INSTALLED", `reason=${details && details.reason ? details.reason : "unknown"} ver=${chrome.runtime.getManifest().version}`).catch(() => {});
  chrome.storage.local.get(null, (all) => {
    const staleKeys = Object.keys(all || {}).filter((key) => !KEEP_LOCAL_KEYS.has(key));
    if (staleKeys.length) {
      chrome.storage.local.remove(staleKeys).catch(() => {});
    }
  });
});

clearStaleRedirects().catch(() => {});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || !message.type) return false;

  if (message.type === "APPEND_DIAG_LOG") {
    (async () => {
      await appendDiagLog(message.level, message.src, message.event, message.detail);
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "GET_DIAG_LOGS") {
    (async () => {
      const [st, session, scripts, rules] = await Promise.all([
        chrome.storage.local.get([DIAG_LOGS_KEY]).catch(() => ({})),
        currentHookSession().catch(() => null),
        chrome.scripting.getRegisteredContentScripts().catch(() => []),
        chrome.declarativeNetRequest.getDynamicRules().catch(() => [])
      ]);
      const ttlSec = session && session.expiresAt ? Math.max(0, Math.round((session.expiresAt - Date.now()) / 1000)) : 0;
      sendResponse({
        ok: true,
        logs: Array.isArray(st[DIAG_LOGS_KEY]) ? st[DIAG_LOGS_KEY] : [],
        meta: {
          version: chrome.runtime.getManifest().version,
          armed: Boolean(session),
          feature: session ? session.feature : "",
          ttlSec,
          scriptsCount: scripts.length,
          dnrRulesCount: rules.length
        }
      });
    })();
    return true;
  }

  if (message.type === "CLEAR_DIAG_LOGS") {
    (async () => {
      await chrome.storage.local.set({ [DIAG_LOGS_KEY]: [] });
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "DISABLE_OVERRIDE") {
    (async () => {
      await disarmHook();
      await appendDiagLog("info", "bg", "DISARM_MANUAL", "User manually disarmed local rules");
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "GET_ARM_STATUS") {
    (async () => {
      const session = await currentHookSession();
      sendResponse({ ok: true, armed: Boolean(session), feature: session ? session.feature : "" });
    })();
    return true;
  }

  if (message.type === "START_REGISTRATION") {
    (async () => {
      sendResponse(await openFeature("chaseopen", SITE_CONFIG.openUrl));
    })();
    return true;
  }

  if (message.type === "START_CHASE_CARDED_ENROLL") {
    (async () => {
      sendResponse(await openFeature("chaseenroll", SITE_CONFIG.enrollUrl));
    })();
    return true;
  }

  if (message.type === "START_CHASE_PRE") {
    (async () => {
      sendResponse(await openFeature("chasepre", SITE_CONFIG.preUrl));
    })();
    return true;
  }

  if (message.type === "GET_BOFA_CARDS") {
    sendResponse({ ok: true, cards: SITE_CONFIG.bofaCards });
    return false;
  }

  if (message.type === "START_C1_ADDRESS") {
    (async () => {
      const stored = await chrome.storage.local.get(["c1ForceAddress"]);
      const address = stored.c1ForceAddress;
      if (!address || !address.line1) {
        const lang = await getStoredLang();
        sendResponse({
          ok: false,
          error: lang === "en"
            ? "Please save a U.S. street address in the ITIN Atlas Companion popup first."
            : "Por favor, guarda primero una dirección en el popup de ITIN Atlas Companion."
        });
        return;
      }
      const target = message.product === "business" ? SITE_CONFIG.c1BusinessUrl : SITE_CONFIG.c1PreUrl;
      sendResponse(await openFeature("c1address", target));
    })();
    return true;
  }

  if (message.type === "START_CREDIT_SIGNUP") {
    (async () => {
      sendResponse(await openFeature("creditsignup", SITE_CONFIG.creditSignupUrl));
    })();
    return true;
  }

  if (message.type === "START_BOFA_PRE") {
    (async () => {
      const cardUrl =
        (typeof message.cardIndex === "number" && SITE_CONFIG.bofaCards[message.cardIndex - 1] && SITE_CONFIG.bofaCards[message.cardIndex - 1].url) ||
        (SITE_CONFIG.bofaCards[0] && SITE_CONFIG.bofaCards[0].url);
      if (!cardUrl) {
        const lang = await getStoredLang();
        sendResponse({
          ok: false,
          error: lang === "en" ? "Invalid card URL." : "URL de tarjeta no válida."
        });
        return;
      }
      sendResponse(await openFeature("bofapre", cardUrl));
    })();
    return true;
  }

  return false;
});

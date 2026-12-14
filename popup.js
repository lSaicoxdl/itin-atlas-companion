import {
  analyzeAlliantLocally,
  cancelAlliantLocally,
  parseApplication
} from "./alliant-local.js";
import { LANG_STORAGE_KEY, THEME_STORAGE_KEY, normalizeLang, t } from "./i18n.js";

const launchView = document.getElementById("launch-view");
const launchTitle = document.getElementById("launch-title");
const launchDesc = document.getElementById("launch-desc");
const launchProgressBar = document.getElementById("launch-progress-bar");
const messageBar = document.getElementById("message-bar");
const mainView = document.getElementById("main-view");
const bofaView = document.getElementById("bofa-view");
const alliantView = document.getElementById("alliant-view");
const c1View = document.getElementById("c1-view");

const bofaCardsList = document.getElementById("bofa-cards-list");
const armStrip = document.getElementById("arm-strip");
const armStatusText = document.getElementById("arm-status-text");
const btnDisarmRules = document.getElementById("btn-disarm-rules");

const btnStartRegister = document.getElementById("btn-start-register");
const btnStartPre = document.getElementById("btn-start-pre");
const btnStartBofa = document.getElementById("btn-start-bofa");
const btnStartCredit = document.getElementById("btn-start-credit");
const btnStartC1 = document.getElementById("btn-start-c1");
const btnStartAlliant = document.getElementById("btn-start-alliant");

const btnBackBofa = document.getElementById("btn-back-bofa");
const btnBackC1 = document.getElementById("btn-back-c1");
const btnC1Personal = document.getElementById("btn-c1-personal");
const btnC1Business = document.getElementById("btn-c1-business");
const c1SavedTip = document.getElementById("c1-saved-tip");

const btnBackAlliant = document.getElementById("btn-back-alliant");
const btnAlliantLogin = document.getElementById("btn-alliant-login");
const btnAlliantUploadCookie = document.getElementById("btn-alliant-upload-cookie");
const alliantCookieStatus = document.getElementById("alliant-cookie-status");
const btnAlliantAnalyze = document.getElementById("btn-alliant-analyze");
const alliantResultBox = document.getElementById("alliant-result-box");
const alliantStatusBadge = document.getElementById("alliant-status-badge");
const alliantAppId = document.getElementById("alliant-app-id");
const alliantAppProduct = document.getElementById("alliant-app-product");
const alliantAppTime = document.getElementById("alliant-app-time");
const alliantAppCanceled = document.getElementById("alliant-app-canceled");
const alliantTagsBox = document.getElementById("alliant-tags-box");
const alliantAdviceBox = document.getElementById("alliant-advice-box");
const btnAlliantCancel = document.getElementById("btn-alliant-cancel");
const alliantCancelStatus = document.getElementById("alliant-cancel-status");

const extVersionEl = document.getElementById("ext-version");
const btnLangToggle = document.getElementById("btn-lang-toggle");
const btnThemeToggle = document.getElementById("btn-theme-toggle");

const chaseRegModal = document.getElementById("chase-reg-modal");
const chaseRegHeader = document.getElementById("chase-reg-header");
const chaseRegModalTitle = document.getElementById("chase-reg-modal-title");
const chaseRegStepSelect = document.getElementById("chase-reg-step-select");
const chaseRegStepCardedAlert = document.getElementById("chase-reg-step-carded-alert");
const btnCloseChaseReg = document.getElementById("btn-close-chase-reg");
const btnChaseEmpty = document.getElementById("btn-chase-empty");
const btnChaseCarded = document.getElementById("btn-chase-carded");
const btnChaseCardedConfirm = document.getElementById("btn-chase-carded-confirm");
const btnChaseCardedBack = document.getElementById("btn-chase-carded-back");

const privacyModal = document.getElementById("privacy-modal");
const btnOpenPrivacy = document.getElementById("btn-open-privacy");
const btnClosePrivacy = document.getElementById("btn-close-privacy");

const guideModal = document.getElementById("guide-modal");
const btnOpenGuide = document.getElementById("btn-open-guide");
const btnCloseGuide = document.getElementById("btn-close-guide");

const logsModal = document.getElementById("logs-modal");
const btnOpenLogs = document.getElementById("btn-open-logs");
const btnCloseLogs = document.getElementById("btn-close-logs");
const logsEnvBox = document.getElementById("logs-env-box");
const logsOutput = document.getElementById("logs-output");
const logsCopyStatus = document.getElementById("logs-copy-status");
const btnLogsCopy = document.getElementById("btn-logs-copy");
const btnLogsDownload = document.getElementById("btn-logs-download");
const btnLogsClear = document.getElementById("btn-logs-clear");
let lastFormattedLogReport = "";

function logPopupEvent(level, event, detail = "") {
  try {
    chrome.runtime.sendMessage({ type: "APPEND_DIAG_LOG", level, src: "popup", event, detail: String(detail || "") }).catch(() => {});
  } catch (_) {}
}

window.addEventListener("error", (e) => {
  logPopupEvent("error", "POPUP_JS_ERROR", e && e.message ? e.message : "unknown");
});
window.addEventListener("unhandledrejection", (e) => {
  const r = e && e.reason;
  logPopupEvent("error", "POPUP_PROMISE_ERR", r && r.message ? r.message : String(r || "rejected"));
});

const btnCheckUpdate = document.getElementById("btn-check-update");
const updateStatusInline = document.getElementById("update-status-inline");
const updateBanner = document.getElementById("update-banner");
const updateBannerTitle = document.getElementById("update-banner-title");
const updateBannerNotes = document.getElementById("update-banner-notes");
const updateBannerLink = document.getElementById("update-banner-link");

const UPDATE_MANIFEST_URL = "https://itin-atlas.pages.dev/downloads/companion-latest.json";
const UPDATE_CACHE_KEY = "atlasUpdateCheckCache";
let cachedUpdateInfo = null;

let currentLang = "en";
let currentTheme = "light";
let currentAlliantApplicationId = "";
let lastAlliantRawApp = null;
let alliantCookieStateKey = "alliantStatusUnchecked";
let lastSavedC1Address = null;
let isArmed = false;

function tr(key) {
  return t(currentLang, key);
}

function dateLocale() {
  return currentLang === "en" ? "en-US" : "es-ES";
}

function applyTheme(theme) {
  currentTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", currentTheme);
  if (btnThemeToggle) {
    btnThemeToggle.textContent = currentTheme === "dark" ? "☀️" : "🌙";
  }
}

function applyLanguage(lang) {
  currentLang = normalizeLang(lang);
  document.documentElement.lang = currentLang;

  if (btnLangToggle) {
    btnLangToggle.querySelectorAll(".lang-opt").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang") === currentLang);
    });
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = tr(key);
  });
  if (cachedUpdateInfo) renderUpdateBanner(cachedUpdateInfo);

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = tr(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", tr(key));
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key) el.setAttribute("title", tr(key));
  });

  if (chaseRegModalTitle) {
    const isAlert = chaseRegStepCardedAlert && !chaseRegStepCardedAlert.classList.contains("hidden");
    chaseRegModalTitle.textContent = isAlert ? tr("chaseModalTitleAlert") : tr("chaseModalTitleSelect");
  }
  if (alliantCookieStatus && alliantCookieStateKey) {
    alliantCookieStatus.textContent = tr(alliantCookieStateKey);
  }
  if (armStatusText) {
    armStatusText.textContent = tr(isArmed ? "armStatusActive" : "armStatusIdle");
  }
  if (bofaView && !bofaView.classList.contains("hidden")) {
    loadBofaCards();
  }
  if (c1SavedTip && lastSavedC1Address && lastSavedC1Address.line1) {
    c1SavedTip.textContent = `${tr("c1SavedPrefix")}${lastSavedC1Address.line1}${lastSavedC1Address.line2 ? ", " + lastSavedC1Address.line2 : ""}, ${lastSavedC1Address.city}, ${lastSavedC1Address.state} ${lastSavedC1Address.zip}`;
  }
  if (lastAlliantRawApp && alliantResultBox && !alliantResultBox.classList.contains("hidden")) {
    const reparsed = parseApplication(lastAlliantRawApp, currentLang);
    if (reparsed) renderAlliantAnalysis(reparsed, { silent: true });
  }
}

async function refreshArmStatus() {
  try {
    const res = await chrome.runtime.sendMessage({ type: "GET_ARM_STATUS" });
    isArmed = Boolean(res && res.armed);
    if (armStrip) armStrip.classList.toggle("is-armed", isArmed);
    if (armStatusText) armStatusText.textContent = tr(isArmed ? "armStatusActive" : "armStatusIdle");
    if (btnDisarmRules) btnDisarmRules.classList.toggle("hidden", !isArmed);
  } catch (_) {}
}

if (btnDisarmRules) {
  btnDisarmRules.addEventListener("click", async () => {
    await chrome.runtime.sendMessage({ type: "DISABLE_OVERRIDE" }).catch(() => {});
    await refreshArmStatus();
    showMessage(tr("msgDisarmed"), "success");
  });
}

if (btnLangToggle) {
  btnLangToggle.addEventListener("click", async () => {
    const next = currentLang === "es" ? "en" : "es";
    applyLanguage(next);
    await chrome.storage.local.set({ [LANG_STORAGE_KEY]: next }).catch(() => {});
  });
}

if (btnThemeToggle) {
  btnThemeToggle.addEventListener("click", async () => {
    const next = currentTheme === "dark" ? "light" : "dark";
    applyTheme(next);
    await chrome.storage.local.set({ [THEME_STORAGE_KEY]: next }).catch(() => {});
  });
}

function showMessage(text, type = "info") {
  if (!text) {
    messageBar.classList.add("hidden");
    messageBar.textContent = "";
    return;
  }
  messageBar.textContent = text;
  messageBar.className = `message-bar ${type}`;
}

function showMainView() {
  launchView.classList.add("hidden");
  bofaView.classList.add("hidden");
  alliantView?.classList.add("hidden");
  c1View?.classList.add("hidden");
  mainView.classList.remove("hidden");
  refreshArmStatus();
}

function showChaseSelectStep() {
  chaseRegHeader?.classList.remove("chase-modal-header-alert");
  if (chaseRegModalTitle) chaseRegModalTitle.textContent = tr("chaseModalTitleSelect");
  chaseRegStepCardedAlert?.classList.add("hidden");
  chaseRegStepSelect?.classList.remove("hidden");
}

function showChaseCardedAlertStep() {
  chaseRegHeader?.classList.add("chase-modal-header-alert");
  if (chaseRegModalTitle) chaseRegModalTitle.textContent = tr("chaseModalTitleAlert");
  chaseRegStepSelect?.classList.add("hidden");
  chaseRegStepCardedAlert?.classList.remove("hidden");
}

function openChaseRegModal() {
  showMessage("");
  showChaseSelectStep();
  chaseRegModal?.classList.remove("hidden");
}

function closeChaseRegModal() {
  chaseRegModal?.classList.add("hidden");
  showChaseSelectStep();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (chaseRegModal && !chaseRegModal.classList.contains("hidden")) closeChaseRegModal();
    if (privacyModal && !privacyModal.classList.contains("hidden")) privacyModal.classList.add("hidden");
  }
});

async function launchChaseFeature(messageType) {
  const isPre = messageType === "START_CHASE_PRE";
  const isCardedEnroll = messageType === "START_CHASE_CARDED_ENROLL";
  btnStartRegister.disabled = true;
  btnStartPre.disabled = true;
  if (btnStartCredit) btnStartCredit.disabled = true;
  showMessage("");

  if (launchTitle && launchDesc) {
    if (messageType === "START_CREDIT_SIGNUP") {
      launchTitle.textContent = tr("launchCreditTitle");
      launchDesc.innerHTML = tr("launchCreditDesc");
    } else if (isCardedEnroll) {
      launchTitle.textContent = tr("launchChaseCardedTitle");
      launchDesc.innerHTML = tr("launchChaseCardedDesc");
    } else if (isPre) {
      launchTitle.textContent = tr("launchChasePreTitle");
      launchDesc.innerHTML = tr("launchChasePreDesc");
    } else {
      launchTitle.textContent = tr("launchChaseEmptyTitle");
      launchDesc.innerHTML = tr("launchChaseEmptyDesc");
    }
  }

  mainView.classList.add("hidden");
  launchView.classList.remove("hidden");
  if (launchProgressBar) {
    launchProgressBar.style.width = "12%";
    requestAnimationFrame(() => { launchProgressBar.style.width = "100%"; });
  }

  try {
    await new Promise((r) => setTimeout(r, 850));
    const res = await chrome.runtime.sendMessage({ type: messageType });
    if (!res || !res.ok) {
      await chrome.runtime.sendMessage({ type: "DISABLE_OVERRIDE" }).catch(() => {});
      showMainView();
      showMessage(tr("errCannotStart") + ((res && (res.error || res.message)) || tr("errRulesLoadFailed")), "error");
      return;
    }
    window.close();
  } catch (err) {
    await chrome.runtime.sendMessage({ type: "DISABLE_OVERRIDE" }).catch(() => {});
    showMainView();
    showMessage(tr("errStartFailed") + (err.message || tr("errUnknown")), "error");
  } finally {
    btnStartRegister.disabled = false;
    btnStartPre.disabled = false;
    if (btnStartCredit) btnStartCredit.disabled = false;
  }
}

async function launchBofaCard(cardIndex) {
  showMessage("");
  if (launchTitle && launchDesc) {
    launchTitle.textContent = tr("launchBofaTitle");
    launchDesc.innerHTML = tr("launchBofaDesc");
  }
  bofaView.classList.add("hidden");
  mainView.classList.add("hidden");
  launchView.classList.remove("hidden");
  if (launchProgressBar) {
    launchProgressBar.style.width = "12%";
    requestAnimationFrame(() => { launchProgressBar.style.width = "100%"; });
  }

  try {
    await new Promise((r) => setTimeout(r, 700));
    const res = await chrome.runtime.sendMessage({ type: "START_BOFA_PRE", cardIndex });
    if (!res || !res.ok) {
      launchView.classList.add("hidden");
      bofaView.classList.remove("hidden");
      showMessage(tr("errCannotStart") + ((res && (res.error || res.message)) || tr("errRulesLoadFailed")), "error");
      return;
    }
    window.close();
  } catch (err) {
    launchView.classList.add("hidden");
    bofaView.classList.remove("hidden");
    showMessage(tr("errStartFailed") + (err.message || tr("errUnknown")), "error");
  }
}

async function loadBofaCards() {
  if (!bofaCardsList) return;
  try {
    const res = await chrome.runtime.sendMessage({ type: "GET_BOFA_CARDS" });
    if (res && res.ok && Array.isArray(res.cards)) {
      bofaCardsList.innerHTML = "";
      for (const c of res.cards) {
        const item = document.createElement("div");
        item.className = "bofa-card-item";
        item.setAttribute("data-card-id", String(c.id));

        const img = document.createElement("img");
        img.src = c.image || `cards/bofa-${c.id}.png`;
        img.className = "bofa-card-img";
        img.alt = c.name || "BOA Card";

        const details = document.createElement("div");
        details.className = "bofa-card-details";
        const title = document.createElement("div");
        title.className = "bofa-card-title";
        title.textContent = c.name || "";
        const desc = document.createElement("div");
        desc.className = "bofa-card-desc";
        desc.textContent = currentLang === "en" ? (c.descEn || c.desc || "") : (c.desc || "");
        details.append(title, desc);

        const btn = document.createElement("button");
        btn.className = "bofa-card-action";
        btn.type = "button";
        btn.textContent = tr("bofaApplyBtn");

        item.append(img, details, btn);
        bofaCardsList.appendChild(item);
      }
    }
  } catch (_) {}
}

btnStartRegister.addEventListener("click", openChaseRegModal);
btnCloseChaseReg?.addEventListener("click", closeChaseRegModal);
chaseRegModal?.addEventListener("click", (e) => { if (e.target === chaseRegModal) closeChaseRegModal(); });
btnChaseEmpty?.addEventListener("click", () => { closeChaseRegModal(); launchChaseFeature("START_REGISTRATION"); });
btnChaseCarded?.addEventListener("click", showChaseCardedAlertStep);
btnChaseCardedBack?.addEventListener("click", showChaseSelectStep);
btnChaseCardedConfirm?.addEventListener("click", () => { closeChaseRegModal(); launchChaseFeature("START_CHASE_CARDED_ENROLL"); });

btnStartPre.addEventListener("click", () => launchChaseFeature("START_CHASE_PRE"));
btnStartCredit.addEventListener("click", () => launchChaseFeature("START_CREDIT_SIGNUP"));
btnStartBofa.addEventListener("click", () => {
  mainView.classList.add("hidden");
  bofaView.classList.remove("hidden");
  showMessage("");
  loadBofaCards();
});
btnBackBofa?.addEventListener("click", showMainView);
bofaCardsList?.addEventListener("click", (e) => {
  const cardItem = e.target.closest(".bofa-card-item");
  if (cardItem) launchBofaCard(parseInt(cardItem.getAttribute("data-card-id"), 10) || 1);
});

const C1_STATES = new Set([
  "AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME",
  "MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI",
  "SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","PR","AA","AE","AP"
]);

function readC1Form() {
  return {
    line1: (document.getElementById("c1-line1").value || "").trim(),
    line2: (document.getElementById("c1-line2").value || "").trim(),
    city: (document.getElementById("c1-city").value || "").trim().replace(/\s+/g, " "),
    state: (document.getElementById("c1-state").value || "").trim().toUpperCase(),
    zip: (document.getElementById("c1-zip").value || "").replace(/\D/g, ""),
    sameMailing: document.getElementById("c1-same-mailing").checked,
    enabled: true
  };
}

function validateC1Address(a) {
  if (!a.line1 || a.line1.length > 40) return tr("c1ErrLine1");
  if (a.line2 && !/^[A-Za-z0-9# -]*$/.test(a.line2)) return tr("c1ErrLine2");
  if (!a.city || a.city.length > 50 || !/^[A-Za-z ]+$/.test(a.city)) return tr("c1ErrCity");
  if (!C1_STATES.has(a.state)) return tr("c1ErrState");
  if (!/^\d{5}$/.test(a.zip) || /^(\d)\1{4}$/.test(a.zip)) return tr("c1ErrZip");
  return "";
}

async function fillC1Form() {
  const stored = await chrome.storage.local.get(["c1ForceAddress"]);
  const saved = stored.c1ForceAddress || {};
  lastSavedC1Address = saved;
  document.getElementById("c1-line1").value = saved.line1 || "";
  document.getElementById("c1-line2").value = saved.line2 || "";
  document.getElementById("c1-city").value = saved.city || "";
  document.getElementById("c1-state").value = saved.state || "";
  document.getElementById("c1-zip").value = saved.zip || "";
  document.getElementById("c1-same-mailing").checked = saved.sameMailing !== false;
  if (c1SavedTip && saved.line1) {
    c1SavedTip.textContent = `${tr("c1SavedPrefix")}${saved.line1}${saved.line2 ? ", " + saved.line2 : ""}, ${saved.city}, ${saved.state} ${saved.zip}`;
    c1SavedTip.classList.remove("hidden");
  }
}

async function handleC1OpenClick(product, button) {
  showMessage("");
  const address = readC1Form();
  const error = validateC1Address(address);
  if (error) { showMessage(error, "error"); return; }
  [btnC1Personal, btnC1Business].filter(Boolean).forEach((b) => { b.disabled = true; });
  button.textContent = tr("c1Opening");
  try {
    await chrome.storage.local.set({ c1ForceAddress: Object.assign({ savedAt: Date.now() }, address) });
    const res = await chrome.runtime.sendMessage({ type: "START_C1_ADDRESS", product });
    if (!res || !res.ok) {
      showMessage(tr("c1OpenFailedPrefix") + ((res && (res.error || res.message)) || tr("errRulesLoadFailed")), "error");
      return;
    }
    window.close();
  } catch (err) {
    showMessage(tr("c1SaveFailedPrefix") + err.message, "error");
  } finally {
    [btnC1Personal, btnC1Business].filter(Boolean).forEach((b) => { b.disabled = false; });
    if (btnC1Personal) btnC1Personal.textContent = tr("c1BtnPersonal");
    if (btnC1Business) btnC1Business.textContent = tr("c1BtnBusiness");
  }
}

btnStartC1?.addEventListener("click", () => {
  mainView.classList.add("hidden");
  c1View.classList.remove("hidden");
  showMessage("");
  fillC1Form();
});
btnBackC1?.addEventListener("click", showMainView);
btnC1Personal?.addEventListener("click", () => handleC1OpenClick("personal", btnC1Personal));
btnC1Business?.addEventListener("click", () => handleC1OpenClick("business", btnC1Business));

// Alliant CU Flow
btnStartAlliant?.addEventListener("click", () => {
  mainView.classList.add("hidden");
  alliantView.classList.remove("hidden");
  showMessage("");
  initAlliantView();
});
btnBackAlliant?.addEventListener("click", showMainView);
btnAlliantLogin?.addEventListener("click", () => {
  chrome.tabs.create({ url: "https://open.alliantcreditunion.com/login" });
  showMessage(tr("alliantMsgLoginOpened"), "info");
});
btnAlliantUploadCookie?.addEventListener("click", checkAlliantLocalLogin);
btnAlliantAnalyze?.addEventListener("click", analyzeAlliantApplication);
btnAlliantCancel?.addEventListener("click", cancelAlliantApplication);

function setAlliantCookieStatus(key, className) {
  alliantCookieStateKey = key;
  if (alliantCookieStatus) {
    alliantCookieStatus.textContent = tr(key);
    alliantCookieStatus.className = className;
  }
}

async function initAlliantView() {
  const stored = await chrome.storage.local.get(["alliantLoginReady", "alliantLastAppId"]);
  setAlliantCookieStatus(stored.alliantLoginReady ? "alliantStatusLoggedIn" : "alliantStatusUnchecked", stored.alliantLoginReady ? "status-pill status-green" : "status-pill status-gray");
  currentAlliantApplicationId = stored.alliantLastAppId || "";
}

async function checkAlliantLocalLogin() {
  showMessage("");
  setAlliantCookieStatus("alliantStatusChecking", "status-pill status-gray");
  const tabs = await chrome.tabs.query({ url: "https://open.alliantcreditunion.com/*" });
  const ready = tabs.some((tab) => tab.id && tab.url && !tab.url.includes("/login"));
  if (!ready) {
    setAlliantCookieStatus("alliantStatusNotLoggedIn", "status-pill status-red");
    showMessage(tr("alliantMsgNoLoginTab"), "error");
    await chrome.storage.local.remove(["alliantLoginReady"]);
    return;
  }
  setAlliantCookieStatus("alliantStatusLoggedIn", "status-pill status-green");
  await chrome.storage.local.set({ alliantLoginReady: true });
  showMessage(tr("alliantMsgLoginConfirmed"), "success");
}

async function analyzeAlliantApplication() {
  showMessage("");
  btnAlliantAnalyze.disabled = true;
  btnAlliantAnalyze.textContent = tr("alliantAnalyzing");
  let analysisResult = null;
  try {
    const local = await analyzeAlliantLocally(currentLang);
    if (!local.ok) {
      if (["UNAUTHENTICATED", "NO_LOGIN_TAB", "CLOUDFLARE_BLOCKED"].includes(local.error)) {
        setAlliantCookieStatus("alliantStatusRelogin", "status-pill status-red");
      }
      showMessage(local.message || tr("alliantMsgAnalyzeFailed"), "error");
      return;
    }
    setAlliantCookieStatus("alliantStatusLoggedIn", "status-pill status-green");
    if (!local.applications.length) {
      showMessage(local.message || tr("alliantMsgNoApps"), "info");
      return;
    }
    await chrome.storage.local.set({ alliantAccountKey: local.accountKey || "", alliantLoginReady: true });
    analysisResult = local.applications[0];
  } catch (err) {
    showMessage(tr("alliantMsgAnalyzeError") + err.message, "error");
  } finally {
    btnAlliantAnalyze.disabled = false;
    btnAlliantAnalyze.textContent = tr("alliantBtnAnalyze");
  }
  if (analysisResult) {
    lastAlliantRawApp = analysisResult._raw || null;
    renderAlliantAnalysis(analysisResult);
  }
}

function renderAlliantAnalysis(app, options = {}) {
  currentAlliantApplicationId = app.id || "";
  chrome.storage.local.set({ alliantLastAppId: app.id });
  alliantResultBox.classList.remove("hidden");
  alliantAppId.textContent = app.id || "-";
  alliantAppProduct.textContent = (app.products || []).map((p) => p.name || p.id).join(", ") || tr("alliantNone");
  alliantAppTime.textContent = app.createdAt ? new Date(app.createdAt).toLocaleString(dateLocale()) : "-";
  if (app.isCanceled) {
    alliantAppCanceled.textContent = `${tr("alliantCanceledAtPrefix")}${new Date(app.canceledAt).toLocaleString(dateLocale())}`;
    alliantAppCanceled.style.color = "var(--danger)";
  } else {
    alliantAppCanceled.textContent = tr("alliantActiveNotCanceled");
    alliantAppCanceled.style.color = "var(--emerald)";
  }
  const st = app.reviewStatus;
  if (st === "rejected") { alliantStatusBadge.textContent = tr("alliantBadgeRejected"); alliantStatusBadge.className = "badge badge-unauth"; }
  else if (st === "incomplete") { alliantStatusBadge.textContent = tr("alliantBadgeIncomplete"); alliantStatusBadge.className = "badge badge-checking"; }
  else if (st === "approved") { alliantStatusBadge.textContent = tr("alliantBadgeApproved"); alliantStatusBadge.className = "badge badge-auth"; }
  else { alliantStatusBadge.textContent = st || tr("alliantStatusUnknown"); alliantStatusBadge.className = "badge"; }

  alliantTagsBox.innerHTML = "";
  if (!(app.tags || []).length) {
    const sp = document.createElement("span");
    sp.style.color = "var(--ink-3)";
    sp.textContent = tr("alliantNoTags");
    alliantTagsBox.appendChild(sp);
  } else {
    for (const item of (app.tagDetails || [])) {
      const sp = document.createElement("span");
      sp.className = "tag-pill";
      sp.textContent = item.label || item.tag;
      sp.title = item.desc || "";
      alliantTagsBox.appendChild(sp);
    }
  }
  alliantAdviceBox.innerHTML = "";
  const p = document.createElement("p");
  const s = document.createElement("strong");
  s.textContent = tr("alliantConclusionLabel");
  p.append(s, document.createTextNode(app.primaryConclusion || tr("alliantReviewDone")));
  alliantAdviceBox.appendChild(p);
  if (!options.silent) showMessage(tr("alliantMsgAnalyzeSuccess"), "success");
}

async function cancelAlliantApplication() {
  showMessage("");
  if (!currentAlliantApplicationId) {
    const stored = await chrome.storage.local.get(["alliantLastAppId"]);
    if (stored.alliantLastAppId) currentAlliantApplicationId = stored.alliantLastAppId;
  }
  if (!currentAlliantApplicationId) { showMessage(tr("alliantMsgNoAppToCancel"), "error"); return; }
  if (!confirm(tr("alliantConfirmCancel"))) return;
  btnAlliantCancel.disabled = true;
  btnAlliantCancel.textContent = tr("alliantCanceling");
  try {
    const local = await cancelAlliantLocally(currentAlliantApplicationId, currentLang);
    if (!local.ok) throw new Error(local.message || tr("alliantCancelFailedDefault"));
    alliantCancelStatus.textContent = "✅ " + (local.message || tr("alliantCancelSuccessDefault"));
    alliantCancelStatus.className = "alliant-cancel-status status-green";
    alliantCancelStatus.classList.remove("hidden");
    alliantAppCanceled.textContent = tr("alliantCanceledJustNow");
    showMessage(tr("alliantMsgCancelSuccess"), "success");
  } catch (err) {
    alliantCancelStatus.textContent = tr("alliantCancelFailedPrefix") + err.message;
    alliantCancelStatus.className = "alliant-cancel-status status-red";
    alliantCancelStatus.classList.remove("hidden");
    showMessage(tr("alliantMsgCancelError") + err.message, "error");
  } finally {
    btnAlliantCancel.disabled = false;
    btnAlliantCancel.textContent = tr("alliantBtnCancel");
  }
}

btnOpenPrivacy?.addEventListener("click", () => privacyModal?.classList.remove("hidden"));
btnClosePrivacy?.addEventListener("click", () => privacyModal?.classList.add("hidden"));
privacyModal?.addEventListener("click", (e) => { if (e.target === privacyModal) privacyModal.classList.add("hidden"); });

btnOpenGuide?.addEventListener("click", () => { guideModal?.classList.remove("hidden"); });
btnCloseGuide?.addEventListener("click", () => { guideModal?.classList.add("hidden"); });
guideModal?.addEventListener("click", (e) => { if (e.target === guideModal) guideModal.classList.add("hidden"); });

async function loadAndRenderDiagLogs() {
  if (logsCopyStatus) logsCopyStatus.classList.add("hidden");
  const curVer = (chrome?.runtime?.getManifest && chrome.runtime.getManifest().version) || "1.1.0";
  const ua = navigator.userAgent || "";
  const browserMatch = ua.match(/(Edg|OPR|Brave|Chrome|Firefox)\/[\d.]+/i);
  const browserStr = browserMatch ? browserMatch[0] : ua.slice(0, 60);
  const osStr = /Windows/i.test(ua) ? "Windows" : /Mac OS X/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : /CrOS/i.test(ua) ? "ChromeOS" : "Other";
  try {
    const res = await chrome.runtime.sendMessage({ type: "GET_DIAG_LOGS" });
    const logs = (res && Array.isArray(res.logs)) ? res.logs : [];
    const m = (res && res.meta) || {};
    const envLines = [
      `ITIN Atlas Companion v${m.version || curVer} (${browserStr} · ${osStr})`,
      `Lang: ${currentLang.toUpperCase()} · Armed: ${m.armed ? `YES (${m.feature}, ${m.ttlSec}s left)` : "NO"} · Scripts: ${m.scriptsCount ?? 0} · DNR Rules: ${m.dnrRulesCount ?? 0}`,
      `Captured: ${new Date().toISOString()} · Entries: ${logs.length}`
    ];
    if (logsEnvBox) logsEnvBox.textContent = envLines.join("\n");
    const logLines = logs.length
      ? logs.map((e) => `[${String(e.ts || "").replace("T", " ").slice(0, 19)}] [${String(e.level || "info").toUpperCase()}] [${e.src || "ext"}] ${e.event || ""}${e.detail ? " — " + e.detail : ""}`)
      : [tr("logsEmptyText")];
    if (logsOutput) logsOutput.textContent = logLines.join("\n");
    lastFormattedLogReport = [
      "=== ITIN Atlas Companion Diagnostic Report (Privacy-Safe / 100% Local) ===",
      ...envLines,
      "--- Events (most recent last) ---",
      ...logLines
    ].join("\n");
  } catch (err) {
    if (logsOutput) logsOutput.textContent = `Error reading logs: ${err && err.message ? err.message : err}`;
  }
}

btnOpenLogs?.addEventListener("click", () => {
  logsModal?.classList.remove("hidden");
  loadAndRenderDiagLogs();
});
btnCloseLogs?.addEventListener("click", () => logsModal?.classList.add("hidden"));
logsModal?.addEventListener("click", (e) => { if (e.target === logsModal) logsModal.classList.add("hidden"); });

btnLogsCopy?.addEventListener("click", async () => {
  if (!lastFormattedLogReport) await loadAndRenderDiagLogs();
  try {
    await navigator.clipboard.writeText(lastFormattedLogReport);
    if (logsCopyStatus) {
      logsCopyStatus.textContent = tr("logsCopiedOk");
      logsCopyStatus.classList.remove("hidden");
    }
  } catch (_) {}
});

btnLogsDownload?.addEventListener("click", async () => {
  if (!lastFormattedLogReport) await loadAndRenderDiagLogs();
  const blob = new Blob([lastFormattedLogReport], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `itin-atlas-companion-logs-${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

btnLogsClear?.addEventListener("click", async () => {
  await chrome.runtime.sendMessage({ type: "CLEAR_DIAG_LOGS" }).catch(() => {});
  await loadAndRenderDiagLogs();
  if (logsCopyStatus) {
    logsCopyStatus.textContent = tr("logsClearedOk");
    logsCopyStatus.classList.remove("hidden");
  }
});

function compareSemver(a, b) {
  const pa = String(a || "0").split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b || "0").split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const da = pa[i] || 0;
    const db = pb[i] || 0;
    if (da > db) return 1;
    if (da < db) return -1;
  }
  return 0;
}

function renderUpdateBanner(info) {
  if (!updateBanner || !info || !info.version) return;
  const curVer = (chrome?.runtime?.getManifest && chrome.runtime.getManifest().version) || "1.1.0";
  if (compareSemver(info.version, curVer) > 0) {
    if (updateBannerTitle) updateBannerTitle.textContent = `${tr("updateAvailableTitle")}${info.version}`;
    if (updateBannerNotes) {
      updateBannerNotes.textContent = currentLang === "en" ? (info.notes_en || info.notes_es || "") : (info.notes_es || info.notes_en || "");
    }
    if (updateBannerLink && info.download_url && String(info.download_url).startsWith("https://")) {
      updateBannerLink.href = info.download_url;
    }
    updateBanner.classList.remove("hidden");
  } else {
    updateBanner.classList.add("hidden");
  }
}

function showInlineUpdateStatus(kind, text, downloadUrl = "") {
  if (!updateStatusInline) return;
  updateStatusInline.className = `update-status-inline is-${kind}`;
  updateStatusInline.textContent = "";
  const span = document.createElement("span");
  span.textContent = text;
  updateStatusInline.appendChild(span);
  if (downloadUrl && String(downloadUrl).startsWith("https://")) {
    const a = document.createElement("a");
    a.className = "update-dl-btn";
    a.href = downloadUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = tr("btnDownloadUpdate");
    updateStatusInline.appendChild(a);
  }
  try {
    updateStatusInline.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (_) {}
}

async function checkForExtensionUpdate(manual = false) {
  const curVer = (chrome?.runtime?.getManifest && chrome.runtime.getManifest().version) || "1.1.0";
  if (!manual) {
    try {
      const st = await chrome.storage.local.get([UPDATE_CACHE_KEY]);
      const c = st && st[UPDATE_CACHE_KEY];
      if (c && c.info && Date.now() - Number(c.checkedAt || 0) < 6 * 3600 * 1000) {
        cachedUpdateInfo = c.info;
        renderUpdateBanner(cachedUpdateInfo);
        return;
      }
    } catch (_) {}
  }
  if (manual) {
    if (btnCheckUpdate) {
      btnCheckUpdate.disabled = true;
      btnCheckUpdate.textContent = tr("btnCheckUpdateLoading");
    }
    showInlineUpdateStatus("checking", tr("updateCheckingText"));
  }
  try {
    const res = await fetch(`${UPDATE_MANIFEST_URL}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const info = await res.json();
    if (!info || !info.version) throw new Error("invalid_manifest");
    cachedUpdateInfo = info;
    await chrome.storage.local.set({ [UPDATE_CACHE_KEY]: { checkedAt: Date.now(), info } }).catch(() => {});
    renderUpdateBanner(info);
    if (manual) {
      if (compareSemver(info.version, curVer) > 0) {
        const dl = info.download_url || "https://itin-atlas.pages.dev/downloads/itin-atlas-companion-latest.zip";
        showInlineUpdateStatus("ok", `${tr("updateAvailableTitle")}${info.version}`, dl);
        showMessage(`${tr("updateAvailableTitle")}${info.version}`, "success");
      } else {
        showInlineUpdateStatus("ok", `${tr("updateUpToDate")}${curVer})`);
      }
    }
  } catch (err) {
    const detail = err && err.message ? ` (${err.message})` : "";
    logPopupEvent("error", "UPDATE_CHECK_FAIL", err && err.message ? err.message : "unknown");
    if (manual) {
      showInlineUpdateStatus("err", `${tr("updateCheckError")}${detail}`);
    }
  } finally {
    if (manual && btnCheckUpdate) {
      btnCheckUpdate.disabled = false;
      btnCheckUpdate.textContent = tr("btnCheckUpdate");
    }
  }
}

btnCheckUpdate?.addEventListener("click", () => { checkForExtensionUpdate(true); });

async function bootstrap() {
  if (extVersionEl && chrome?.runtime?.getManifest) {
    extVersionEl.textContent = `v${chrome.runtime.getManifest().version || "1.1.0"}`;
  }
  const stored = await chrome.storage.local.get([LANG_STORAGE_KEY, THEME_STORAGE_KEY]).catch(() => ({}));
  applyTheme(stored[THEME_STORAGE_KEY] || "light");
  applyLanguage(stored[LANG_STORAGE_KEY] || "en");
  await refreshArmStatus();
  checkForExtensionUpdate(false);
}

bootstrap();

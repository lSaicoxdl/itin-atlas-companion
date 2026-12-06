(function () {
  if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) return;

  chrome.storage.session.get(["hookSession"], (res) => {
    const session = res && res.hookSession;
    if (
      !session ||
      (session.feature !== "chaseopen" &&
        session.feature !== "chasepre" &&
        session.feature !== "chaseenroll")
    ) {
      return;
    }
    if (!session.expiresAt || session.expiresAt <= Date.now()) return;
    chrome.storage.local.get(["itinLang"], (stored) => {
      const lang = stored && stored.itinLang === "en" ? "en" : "es";
      showLoadingOverlay(session.feature, lang);
    });
  });

  function showLoadingOverlay(feature, lang) {
    if (document.getElementById("chase-reg-helper-loader-host")) return;

    const isEn = lang === "en";
    const isCardedEnroll =
      feature === "chaseenroll" || window.location.pathname.includes("/web/auth/enrollment");
    const isPreCard =
      !isCardedEnroll &&
      (feature === "chasepre" || window.location.pathname.includes("/application/card"));

    const titleText = isEn
      ? isCardedEnroll
        ? "Loading Chase Carded Online Banking Enrollment"
        : isPreCard
          ? "Loading Chase Credit Card Pre-Approval"
          : "Loading Chase Cardless Online Banking Enrollment"
      : isCardedEnroll
        ? "Cargando registro de banca Chase con tarjeta"
        : isPreCard
          ? "Cargando preaprobación de tarjeta Chase"
          : "Cargando registro de banca Chase sin tarjeta";

    const descHtml = isEn
      ? isCardedEnroll
        ? "Local <strong>MITM interceptor</strong> is ready (will replace <code>ssn</code> with <code>tin</code> on <code>form/list</code>). Have your approved Chase card ready and enter your 9-digit ITIN in the SSN field..."
        : isPreCard
          ? "Initializing ITIN credit card pre-approval resources. Estimated time <strong>6~8 seconds</strong>, please wait..."
          : "Initializing enrollment environment and resources. Estimated time <strong>7~8 seconds</strong>, please wait..."
      : isCardedEnroll
        ? "El <strong>interceptor MITM local</strong> está listo (reemplazará <code>ssn</code> por <code>tin</code> al enviar <code>form/list</code>). Ten a mano tu tarjeta Chase aprobada e ingresa tu ITIN de 9 dígitos en el campo SSN..."
        : isPreCard
          ? "Inicializando los componentes de preaprobación con ITIN. Se estima que tardará <strong>6~8 segundos</strong>, por favor espera..."
          : "Inicializando el entorno de registro y recursos. Se estima que tardará <strong>7~8 segundos</strong>, por favor espera...";

    const stepInitText = isEn
      ? isCardedEnroll
        ? "Loading carded enrollment module..."
        : isPreCard
          ? "Loading ITIN pre-approval module..."
          : "Loading core enrollment module..."
      : isCardedEnroll
        ? "Cargando módulo de activación con tarjeta..."
        : isPreCard
          ? "Cargando módulo de preaprobación con ITIN..."
          : "Cargando módulo principal de registro...";

    const stepMidText = isEn
      ? isCardedEnroll
        ? "Rendering verification form (enter your ITIN in the SSN field)..."
        : isPreCard
          ? "Rendering credit card pre-approval form..."
          : "Rendering online banking enrollment form..."
      : isCardedEnroll
        ? "Renderizando formulario de verificación (ingresa tu ITIN en el campo SSN)..."
        : isPreCard
          ? "Renderizando formulario de preaprobación..."
          : "Renderizando formulario de banca en línea...";

    const stepAlmostDoneText = isEn
      ? "Almost done, please wait..."
      : "Casi listo, espera un momento...";

    const host = document.createElement("div");
    host.id = "chase-reg-helper-loader-host";
    const shadow = host.attachShadow({ mode: "closed" });

    shadow.innerHTML = `
      <style>
        .overlay {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          background: rgba(15, 23, 42, 0.55);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
          transition: opacity 0.35s ease;
        }
        .overlay.fade-out {
          opacity: 0;
          pointer-events: none;
        }
        .card {
          background: #ffffff;
          width: 390px;
          max-width: 90vw;
          border-radius: 14px;
          padding: 26px 24px 22px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.22);
          text-align: center;
          color: #0f172a;
        }
        .spinner-wrap {
          position: relative;
          width: 54px;
          height: 54px;
          margin: 0 auto 14px;
        }
        .spinner {
          width: 54px;
          height: 54px;
          border: 4px solid #e2e8f0;
          border-top-color: #117aca;
          border-right-color: #117aca;
          border-radius: 50%;
          animation: spin 0.9s linear infinite;
          box-sizing: border-box;
        }
        .countdown {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          color: #117aca;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .title {
          font-size: 16px;
          font-weight: 700;
          margin: 0 0 8px;
          color: #0f172a;
        }
        .desc {
          font-size: 13px;
          color: #475569;
          line-height: 1.55;
          margin: 0 0 16px;
        }
        .desc strong {
          color: #117aca;
        }
        .desc code {
          background: #eff6ff;
          color: #1d4ed8;
          padding: 1px 5px;
          border-radius: 4px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 12px;
        }
        .progress-track {
          width: 100%;
          height: 7px;
          background: #e2e8f0;
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 12px;
        }
        .progress-bar {
          height: 100%;
          width: 4%;
          background: linear-gradient(90deg, #117aca 0%, #059669 100%);
          border-radius: 999px;
          transition: width 0.25s linear;
        }
        .sub-hint {
          font-size: 11.5px;
          color: #94a3b8;
        }
      </style>
      <div class="overlay" id="loader-overlay">
        <div class="card">
          <div class="spinner-wrap">
            <div class="spinner"></div>
            <div class="countdown" id="loader-sec">${isCardedEnroll ? "5s" : "8s"}</div>
          </div>
          <h3 class="title">${titleText}</h3>
          <p class="desc">
            ${descHtml}
          </p>
          <div class="progress-track">
            <div class="progress-bar" id="loader-bar"></div>
          </div>
          <div class="sub-hint" id="loader-step">${stepInitText}</div>
        </div>
      </div>
    `;

    const mount = () => {
      if (document.documentElement) {
        document.documentElement.appendChild(host);
      }
    };
    mount();

    const overlayEl = shadow.getElementById("loader-overlay");
    const secEl = shadow.getElementById("loader-sec");
    const barEl = shadow.getElementById("loader-bar");
    const stepEl = shadow.getElementById("loader-step");

    const totalMs = isCardedEnroll ? 5000 : 8000;
    const minFormMs = isCardedEnroll ? 1800 : 4500;
    const startTime = Date.now();
    let closed = false;

    function dismiss() {
      if (closed) return;
      closed = true;
      clearInterval(timer);
      if (overlayEl) {
        overlayEl.classList.add("fade-out");
      }
      setTimeout(() => {
        host.remove();
      }, 400);
    }

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      const remainSec = Math.max(1, Math.ceil((totalMs - elapsed) / 1000));

      if (barEl) barEl.style.width = `${pct}%`;
      if (secEl) secEl.textContent = `${remainSec}s`;

      if (elapsed > totalMs * 0.65 && stepEl) {
        stepEl.textContent = stepAlmostDoneText;
      } else if (elapsed > totalMs * 0.3 && stepEl) {
        stepEl.textContent = stepMidText;
      }

      const hasRenderedForm =
        elapsed > minFormMs &&
        document.body &&
        document.querySelector(
          "input, button[type='submit'], form, mds-text-input, mds-text-input-secure, mds-button"
        ) !== null;

      if (elapsed >= totalMs || hasRenderedForm) {
        if (barEl) barEl.style.width = "100%";
        if (secEl) secEl.textContent = "✓";
        dismiss();
      }
    }, 200);
  }
})();

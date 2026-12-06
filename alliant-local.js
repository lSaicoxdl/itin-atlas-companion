/**
 * Alliant Credit Union local client.
 * The logged-in page makes the GraphQL calls. Cookies never leave the browser.
 */
const ALLIANT_ORIGIN = "https://open.alliantcreditunion.com";
const ALLIANT_APPLICATIONS_QUERY = `query GetApplications {
  applications {
    id
    reviewStatus
    executionStatus
    createdAt
    updatedAt
    canceledAt
    failedEligibilityCheck
    personKycEvaluationTags
    personKycSnapshot {
      tags
    }
    products {
      id
      name
      type
    }
  }
  user {
    id
    firstName
    lastName
  }
}`;

const ALLIANT_CANCEL_MUTATION = `mutation CancelApplication($applicationId: ID!) {
  cancelApplication(applicationId: $applicationId) {
    applicationId
  }
}`;

const TAG_DEFINITIONS = {
  "Denied Fraud": {
    severity: "danger",
    es: {
      label: "Rechazo por fraude (Denied Fraud)",
      desc: "Se activó el modelo antifraude de alto riesgo de la entidad y el sistema rechazó la solicitud automáticamente.",
      advice: "Este registro fue marcado por el control de fraude. Se recomienda cancelar la solicitud actual y revisar la IP, dirección o entorno del dispositivo antes de volver a intentarlo."
    },
    en: {
      label: "Fraud Hard Denial (Denied Fraud)",
      desc: "Triggered the institution's high-risk fraud model and the system automatically rejected the application.",
      advice: "This application was flagged by fraud controls. Cancel the current application and review your IP, address, or device environment before trying again."
    }
  },
  "SSN Warning": {
    severity: "danger",
    es: {
      label: "Alerta de SSN/ITIN (SSN Warning)",
      desc: "Anomalía al verificar el SSN / ITIN; el perfil en las agencias de crédito no coincide o tiene historial insuficiente.",
      advice: "Al solicitar con ITIN, algunas agencias de crédito pueden mostrar una alerta por historial limitado. Verifica que tu nombre y fecha de nacimiento coincidan exactamente con tus registros."
    },
    en: {
      label: "SSN / ITIN Warning (SSN Warning)",
      desc: "SSN / ITIN verification mismatch; credit bureau file did not match or has a thin credit history.",
      advice: "When applying with an ITIN, some credit bureau databases emit a warning due to limited credit history. Ensure your name and date of birth match your records exactly."
    }
  },
  "Address Warning": {
    severity: "warning",
    es: {
      label: "Alerta de dirección (Address Warning)",
      desc: "La dirección residencial ingresada fue detectada como comercial, casillero CMRA, dirección virtual o no coincide con registros públicos.",
      advice: "Se recomienda usar una dirección residencial real en EE. UU. (evitando direcciones comerciales o servicios comunes de reenvío postal)."
    },
    en: {
      label: "Address Warning (Address Warning)",
      desc: "The submitted residential address was flagged as commercial, a CMRA/mail forwarder, virtual mailbox, or does not match public records.",
      advice: "Use a real U.S. residential address (avoid commercial addresses or well-known mail-forwarding services)."
    }
  },
  "Fraud Warning": {
    severity: "danger",
    es: {
      label: "Alerta general de fraude (Fraud Warning)",
      desc: "El comportamiento de la solicitud, el proxy/IP o los datos enviados se desvían del perfil habitual.",
      advice: "Comprueba si durante la solicitud estabas usando un proxy de centro de datos, VPN o una conexión no residencial."
    },
    en: {
      label: "General Fraud Warning (Fraud Warning)",
      desc: "Application behavior, IP/proxy, or submitted data deviated from the normal user baseline.",
      advice: "Check whether a datacenter proxy, VPN, or non-residential network was active during the application."
    }
  },
  "Email Warning": {
    severity: "warning",
    es: {
      label: "Alerta de correo electrónico (Email Warning)",
      desc: "El dominio del correo tiene baja reputación, es una cuenta nueva/temporal o presenta una calificación antifraude desfavorable.",
      advice: "Se recomienda utilizar un correo principal con antigüedad de un proveedor reconocido (como Gmail u Outlook) y evitar dominios poco comunes."
    },
    en: {
      label: "Email Risk Warning (Email Warning)",
      desc: "The email domain has an unusual risk score, appears newly created/disposable, or has a poor anti-fraud reputation.",
      advice: "Use an established primary email from a major provider (such as Gmail or Outlook) and avoid niche domains."
    }
  },
  "Fraud Review": {
    severity: "info",
    es: {
      label: "Revisión manual de fraude (Fraud Review)",
      desc: "El sistema automatizado no aprobó la solicitud directamente y la derivó a revisión manual de riesgo.",
      advice: "Si no se aportan los documentos solicitados o la revisión manual no es favorable, el estado pasará a rejected."
    },
    en: {
      label: "Manual Fraud Review (Fraud Review)",
      desc: "Automated risk screening did not auto-approve the application and routed it for manual fraud review.",
      advice: "If requested documents are not provided or manual review fails, the status will transition to rejected."
    }
  },
  "KYC Address Match": {
    severity: "success",
    es: {
      label: "Dirección KYC verificada (KYC Address Match)",
      desc: "La dirección fue verificada correctamente en fuentes de datos públicas.",
      advice: "Esta verificación individual se completó con éxito."
    },
    en: {
      label: "KYC Address Match (KYC Address Match)",
      desc: "The address was successfully verified against public data sources.",
      advice: "This individual verification check passed."
    }
  },
  "Phone Warning": {
    severity: "warning",
    es: {
      label: "Alerta de teléfono (Phone Warning)",
      desc: "El número telefónico fue identificado como VoIP virtual (p. ej., Google Voice), prepago temporal o el titular no coincide con el solicitante.",
      advice: "Se recomienda utilizar una línea móvil pospago de un operador principal de EE. UU. (como T-Mobile, AT&T o Verizon)."
    },
    en: {
      label: "Phone Number Warning (Phone Warning)",
      desc: "The phone number was identified as a virtual VoIP line (e.g. Google Voice), disposable prepaid, or subscriber name does not match.",
      advice: "Use a postpaid mobile number from a major U.S. carrier (such as T-Mobile, AT&T, or Verizon)."
    }
  },
  "DOB Warning": {
    severity: "danger",
    es: {
      label: "Alerta de fecha de nacimiento (DOB Warning)",
      desc: "La fecha de nacimiento ingresada no coincide con las agencias de crédito ni con los registros oficiales de identidad.",
      advice: "Verifica que el formato y los datos de tu fecha de nacimiento (mes/día/año) sean exactos."
    },
    en: {
      label: "Date of Birth Warning (DOB Warning)",
      desc: "The submitted date of birth does not match credit bureau or official identity records.",
      advice: "Double-check that your date of birth (month/day/year) was entered accurately."
    }
  },
  "Name Warning": {
    severity: "warning",
    es: {
      label: "Alerta de nombre (Name Warning)",
      desc: "La ortografía o el formato del nombre difiere de los registros públicos o del archivo crediticio existente.",
      advice: "Asegúrate de no invertir el nombre (First Name) y el apellido (Last Name) y de que coincidan con tu pasaporte o documentos fiscales."
    },
    en: {
      label: "Name Spelling Warning (Name Warning)",
      desc: "Name spelling or format differs from existing public records or credit bureau files.",
      advice: "Verify First Name and Last Name are not swapped and match your passport or tax documents."
    }
  },
  "Device Warning": {
    severity: "warning",
    es: {
      label: "Alerta de dispositivo (Device Warning)",
      desc: "La huella del dispositivo durante la solicitud difiere de un entorno habitual.",
      advice: "Se recomienda realizar la solicitud desde un navegador Google Chrome oficial en un entorno estándar."
    },
    en: {
      label: "Device Environment Warning (Device Warning)",
      desc: "The browser/device fingerprint during application deviated from typical user characteristics.",
      advice: "Apply using a standard official Google Chrome browser in a clean native environment."
    }
  },
  "IP Warning": {
    severity: "danger",
    es: {
      label: "Alerta de IP / red (IP Warning)",
      desc: "La dirección IP figura en listas de alto riesgo, pertenece a un centro de datos o tiene historial de abuso.",
      advice: "Cambia a una dirección IP residencial limpia y nativa de EE. UU. antes de volver a intentarlo."
    },
    en: {
      label: "IP / Network Warning (IP Warning)",
      desc: "The IP address appears on high-risk blocklists, belongs to a datacenter, or has a history of abuse.",
      advice: "Switch to a clean native U.S. residential IP address before trying again."
    }
  },
  "ChexSystems Warning": {
    severity: "danger",
    es: {
      label: "Alerta de ChexSystems (ChexSystems Warning)",
      desc: "Se encontraron registros de riesgo o demasiadas consultas recientes de apertura de cuenta en ChexSystems.",
      advice: "Se recomienda solicitar tu informe personal de ChexSystems para revisar posibles disputas pendientes o exceso de consultas."
    },
    en: {
      label: "ChexSystems Warning (ChexSystems Warning)",
      desc: "Adverse banking records or too many recent account-opening inquiries were found in ChexSystems.",
      advice: "Request your personal ChexSystems consumer report to check for disputes or excessive inquiries."
    }
  },
  "EWS Warning": {
    severity: "danger",
    es: {
      label: "Alerta de Early Warning (EWS Warning)",
      desc: "Existen registros adversos de otras instituciones financieras en el informe de Early Warning Services.",
      advice: "Verifica en tu informe personal de Early Warning si figura algún historial de cierre de cuentas bancarias."
    },
    en: {
      label: "Early Warning Services Alert (EWS Warning)",
      desc: "Adverse records from other financial institutions appear on your Early Warning Services report.",
      advice: "Review your personal Early Warning report for any prior involuntary bank account closures."
    }
  }
};

const MESSAGES = {
  es: {
    unknownTagDesc: "Etiqueta de alerta generada por el sistema",
    unknownTagAdvice: "Verifica la exactitud de esta información.",
    statusDefault: (s) => `El estado actual de la solicitud es: ${s}.`,
    statusCanceled: (d) => `La solicitud fue cancelada el ${d}.`,
    statusDeniedFraud: "La solicitud fue rechazada por alto riesgo de fraude (Denied Fraud). Se recomienda cancelarla y volver a intentar desde un entorno adecuado.",
    statusSsnWarning: "La solicitud no superó la verificación de identidad (SSN Warning). Revisa que tu nombre, fecha de nacimiento y datos fiscales coincidan.",
    statusAddressWarning: "La solicitud no superó la verificación de dirección (Address Warning). Se recomienda usar una dirección residencial real.",
    statusRejected: "La solicitud fue rechazada (Rejected). Revisa cada etiqueta a continuación para diagnosticar el motivo.",
    statusIncomplete: "La solicitud aún está incompleta y todavía no tiene una decisión final.",
    statusApproved: "La solicitud de apertura de cuenta fue aprobada (Approved).",
    invalidJson: "La página de Alliant devolvió una respuesta que no se pudo analizar.",
    unauthenticated: "La sesión en Alliant CU ha expirado. Vuelve al sitio oficial, inicia sesión nuevamente y repite el análisis.",
    graphqlPrefix: "Mensaje de la API de Alliant: ",
    noLoginTab: "Por favor, abre e inicia sesión en open.alliantcreditunion.com antes de usar esta función.",
    injectFailed: "No se pudo ejecutar la petición en la página de Alliant: ",
    emptyResult: "La página de Alliant no devolvió ningún resultado.",
    cloudflare: "La página activó una verificación antirobots (Cloudflare). Completa la verificación en la pestaña oficial e inténtalo de nuevo.",
    nonJson: "La página de Alliant devolvió una respuesta que no es JSON.",
    alreadyCanceled: "Esta solicitud ya había sido cancelada previamente.",
    cancelNoConfirm: "Alliant CU no devolvió confirmación de cancelación.",
    cancelSuccess: "¡Solicitud cancelada y cerrada con éxito!",
    noApps: "No se encontró ninguna solicitud de apertura en esta cuenta.",
    missingAppId: "Falta el ID de la solicitud. Ejecuta primero el análisis."
  },
  en: {
    unknownTagDesc: "System risk evaluation tag",
    unknownTagAdvice: "Verify the accuracy of this information.",
    statusDefault: (s) => `Current application status: ${s}.`,
    statusCanceled: (d) => `Application was canceled on ${d}.`,
    statusDeniedFraud: "Application was rejected due to high fraud risk (Denied Fraud). Cancel it and try again from a clean environment.",
    statusSsnWarning: "Application failed identity verification (SSN Warning). Check that your name, date of birth, and tax records match.",
    statusAddressWarning: "Application failed address verification (Address Warning). Use a real residential address.",
    statusRejected: "Application was rejected (Rejected). Review the risk tags below to diagnose the cause.",
    statusIncomplete: "Application is still incomplete and has no final decision yet.",
    statusApproved: "Account application has been approved (Approved).",
    invalidJson: "The Alliant page returned an unparseable response.",
    unauthenticated: "Your Alliant CU session has expired. Return to the official site, sign in again, and re-run analysis.",
    graphqlPrefix: "Alliant API message: ",
    noLoginTab: "Please open and sign in at open.alliantcreditunion.com before using this tool.",
    injectFailed: "Failed to execute request inside the Alliant page: ",
    emptyResult: "The Alliant page returned no result.",
    cloudflare: "Bot protection (Cloudflare) was triggered. Complete the verification on the official tab and try again.",
    nonJson: "The Alliant page returned a non-JSON response.",
    alreadyCanceled: "This application was already canceled previously.",
    cancelNoConfirm: "Alliant CU did not return a cancellation confirmation.",
    cancelSuccess: "Application successfully canceled and closed!",
    noApps: "No account applications were found under this account.",
    missingAppId: "Missing application ID. Please run analysis first."
  }
};

function normLang(lang) {
  return lang === "en" ? "en" : "es";
}

function getTagInfo(tag, lang) {
  const l = normLang(lang);
  const def = TAG_DEFINITIONS[tag];
  if (def) {
    const localized = def[l] || def.es;
    return {
      label: localized.label,
      desc: localized.desc,
      severity: def.severity,
      advice: localized.advice
    };
  }
  const msg = MESSAGES[l];
  return {
    label: tag,
    desc: msg.unknownTagDesc,
    severity: "warning",
    advice: msg.unknownTagAdvice
  };
}

export function parseApplication(app, lang = "es") {
  if (!app) return null;
  const l = normLang(lang);
  const msg = MESSAGES[l];
  const tags = [];
  if (Array.isArray(app.personKycEvaluationTags)) {
    for (const tag of app.personKycEvaluationTags) {
      if (tag && !tags.includes(tag)) tags.push(tag);
    }
  }
  const snapshots = Array.isArray(app.personKycSnapshot) ? app.personKycSnapshot : [];
  for (const snap of snapshots) {
    for (const tag of (snap && snap.tags) || []) {
      if (tag && !tags.includes(tag)) tags.push(tag);
    }
  }
  const tagDetails = tags.map((tag) => ({
    tag,
    ...getTagInfo(tag, l)
  }));
  const reviewStatus = app.reviewStatus || "unknown";
  const canceledAt = app.canceledAt || null;
  const isCanceled = !!canceledAt;
  let primaryConclusion = msg.statusDefault(reviewStatus);
  if (isCanceled) primaryConclusion = msg.statusCanceled(canceledAt);
  else if (reviewStatus === "rejected" && tags.includes("Denied Fraud")) {
    primaryConclusion = msg.statusDeniedFraud;
  } else if (reviewStatus === "rejected" && tags.includes("SSN Warning")) {
    primaryConclusion = msg.statusSsnWarning;
  } else if (reviewStatus === "rejected" && tags.includes("Address Warning")) {
    primaryConclusion = msg.statusAddressWarning;
  } else if (reviewStatus === "rejected") {
    primaryConclusion = msg.statusRejected;
  } else if (reviewStatus === "incomplete") {
    primaryConclusion = msg.statusIncomplete;
  } else if (reviewStatus === "approved") {
    primaryConclusion = msg.statusApproved;
  }
  return {
    id: app.id || "",
    reviewStatus,
    executionStatus: app.executionStatus || "",
    createdAt: app.createdAt || "",
    updatedAt: app.updatedAt || "",
    canceledAt,
    isCanceled,
    products: (app.products || []).map((p) => ({
      id: p.id,
      name: p.name || p.id,
      type: p.type || "checking"
    })),
    tags,
    tagDetails,
    primaryConclusion,
    failedEligibilityCheck: !!app.failedEligibilityCheck,
    _raw: app
  };
}

function interpretGraphql(json, lang) {
  const msg = MESSAGES[normLang(lang)];
  if (!json || typeof json !== "object") {
    return { ok: false, status: 502, error: "INVALID_JSON", message: msg.invalidJson };
  }
  if (Array.isArray(json.errors)) {
    const unauth = json.errors.some((e) =>
      (e.extensions && e.extensions.code === "UNAUTHENTICATED") ||
      (e.message && /not logged in/i.test(e.message))
    );
    if (unauth) {
      return {
        ok: false,
        status: 401,
        error: "UNAUTHENTICATED",
        message: msg.unauthenticated
      };
    }
    return {
      ok: false,
      status: 400,
      error: "GRAPHQL_ERROR",
      message: msg.graphqlPrefix + json.errors.map((e) => e.message).filter(Boolean).join("; ")
    };
  }
  return { ok: true, data: json.data || {} };
}

async function findAlliantTab() {
  const tabs = await chrome.tabs.query({ url: `${ALLIANT_ORIGIN}/*` });
  return tabs.find((tab) => tab.id && tab.url && !tab.url.includes("/login")) || tabs.find((tab) => tab.id) || null;
}

async function runInAlliantPage(operation, lang = "es") {
  const l = normLang(lang);
  const msg = MESSAGES[l];
  const tab = await findAlliantTab();
  if (!tab) {
    return {
      ok: false,
      status: 400,
      error: "NO_LOGIN_TAB",
      message: msg.noLoginTab
    };
  }
  const query = operation.action === "cancel"
    ? ALLIANT_CANCEL_MUTATION
    : ALLIANT_APPLICATIONS_QUERY;
  let injected;
  try {
    injected = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      injectImmediately: true,
      args: [operation, query],
      func: async (op, documentText) => {
        const body = op.action === "cancel"
          ? {
              operationName: "CancelApplication",
              variables: { applicationId: op.applicationId },
              query: documentText
            }
          : {
              operationName: "GetApplications",
              query: documentText
            };
        const response = await fetch("/graphql", {
          method: "POST",
          credentials: "include",
          headers: {
            "content-type": "application/json",
            accept: "application/json",
            "apollo-require-preflight": "true"
          },
          body: JSON.stringify(body)
        });
        const text = await response.text();
        let json = null;
        try { json = JSON.parse(text); } catch (_) {}
        return {
          httpStatus: response.status,
          json,
          preview: json ? "" : text.slice(0, 180)
        };
      }
    });
  } catch (err) {
    return { ok: false, status: 500, error: "PAGE_INJECT_FAILED", message: msg.injectFailed + err.message };
  }
  const result = injected && injected[0] && injected[0].result;
  if (!result) return { ok: false, status: 502, error: "EMPTY_PAGE_RESULT", message: msg.emptyResult };
  if (!result.json) {
    if (/just a moment|cf-mitigated/i.test(result.preview || "")) {
      return { ok: false, status: 403, error: "CLOUDFLARE_BLOCKED", message: msg.cloudflare };
    }
    return { ok: false, status: 502, error: "INVALID_JSON", message: msg.nonJson };
  }
  const parsed = interpretGraphql(result.json, l);
  if (!parsed.ok) return parsed;
  if (operation.action === "cancel") {
    const message = JSON.stringify(result.json.errors || result.json);
    if (/canceled application/i.test(message)) {
      return {
        ok: true,
        alreadyCanceled: true,
        applicationId: operation.applicationId,
        message: msg.alreadyCanceled
      };
    }
    const applicationId = parsed.data.cancelApplication && parsed.data.cancelApplication.applicationId;
    if (!applicationId) {
      return { ok: false, status: 400, error: "CANCEL_FAILED", message: msg.cancelNoConfirm };
    }
    return { ok: true, applicationId, message: msg.cancelSuccess };
  }
  const apps = (parsed.data.applications || []).map((a) => parseApplication(a, l)).filter(Boolean);
  const user = parsed.data.user || null;
  return {
    ok: true,
    applications: apps,
    accountKey: user && user.id ? `user:${user.id}` : (apps[0] && apps[0].id ? `app:${apps[0].id}` : ""),
    user: user ? { id: user.id, name: `${user.firstName || ""} ${user.lastName || ""}`.trim() } : null,
    message: apps.length ? "" : msg.noApps
  };
}

export async function analyzeAlliantLocally(lang = "es") {
  return runInAlliantPage({ action: "query" }, lang);
}

export async function cancelAlliantLocally(applicationId, lang = "es") {
  const l = normLang(lang);
  if (!applicationId) return { ok: false, status: 400, error: "MISSING_APP_ID", message: MESSAGES[l].missingAppId };
  return runInAlliantPage({ action: "cancel", applicationId }, l);
}

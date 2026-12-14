export const LANG_STORAGE_KEY = "itinLang";
export const THEME_STORAGE_KEY = "atlasTheme";

export const TRANSLATIONS = {
  es: {
    brandSubtitle: "ITIN Atlas · 100% Local & Offline",
    statusBadge: "100% Offline",
    langToggleTitle: "Cambiar idioma (ES / EN)",
    themeToggleTitle: "Cambiar tema Claro / Oscuro",
    openWebTitle: "Abrir sitio web ITIN Atlas",

    launchTitleDefault: "Armando reglas locales…",
    launchDescDefault:
      "Preparando componentes locales en tu navegador (<strong>6~8 segundos</strong>). Puedes desactivar las reglas en cualquier momento.",

    localBannerTitle: "🛡️ Transparencia y Seguridad 100% Local",
    localBannerDesc:
      "Sin servidores remotos, telemetría ni licencias. Las adaptaciones de formularios se activan solo por 5 minutos y únicamente en sitios oficiales.",

    armStatusIdle: "Estado: En reposo (0 reglas activas)",
    armStatusActive: "Estado: Reglas temporales activas · 5 min TTL",
    btnDisarmRules: "Desactivar reglas",
    msgDisarmed: "✅ Reglas locales desactivadas correctamente.",

    btnChaseRegister: "🚀 Banca en línea Chase (ITIN)",
    btnChasePre: "💳 Preaprobación Chase (ITIN · Soft Pull)",
    btnBofaPre: "🏦 Preaprobación Bank of America (6 tarjetas)",
    btnCreditSignup: "📊 Registro en Credit.com con ITIN",
    btnC1Address: "📮 Dirección forzada Capital One",
    btnAlliant: "🛡️ Analizador y cancelación Alliant CU",
    actionHint: "Todas las acciones abren directamente el portal oficial del banco",

    btnBack: "← Volver",
    bofaHeaderTitle: "Bank of America · Preaprobación",
    bofaIntroTip:
      "Selecciona una tarjeta para abrir su flujo oficial de precalificación con soporte local de ITIN:",
    bofaApplyBtn: "Abrir →",
    bofaCard1Desc: "3% en categoría elegida · $0 cuota anual",
    bofaCard2Desc: "1.5% ilimitado · $0 cuota anual",
    bofaCard3Desc: "0% APR introductorio hasta 18 ciclos · $0 AF",
    bofaCard4Desc: "1.5x en viajes · $0 cuota anual · 0% FTF",
    bofaCard5Desc: "2x viajes/restaurantes · $100 crédito aerolínea",
    bofaCard6Desc: "Beneficios premium · $300 crédito · Salas VIP",

    alliantHeaderTitle: "Alliant CU · Análisis Local",
    alliantIntroTip:
      "Inspecciona el motivo real y etiquetas de riesgo directamente desde tu pestaña oficial con sesión iniciada. Tus cookies jamás salen del navegador.",
    alliantQuotaLabel: "✨ Ejecución 100% en tu navegador",
    alliantQuotaBadge: "Local",
    alliantQuotaSubtext:
      "Las consultas y cancelaciones ocurren directamente en open.alliantcreditunion.com sin intermediarios.",
    alliantStep1Title: "1. Iniciar sesión",
    alliantStep1Desc: "Abre el portal oficial de Alliant CU e inicia sesión.",
    alliantBtnLogin: "🔗 Abrir portal oficial Alliant ↗",
    alliantStep2Title: "2. Confirmar pestaña activa",
    alliantStep2Desc: "Comprueba si el navegador detecta tu sesión local en Alliant.",
    alliantBtnCheckLogin: "Verificar sesión local",
    alliantStep3Title: "3. Analizar solicitud",
    alliantStep3Desc: "Extrae estado, etiquetas de riesgo y recomendaciones localmente.",
    alliantBtnAnalyze: "🔍 Analizar motivo de rechazo",
    alliantAnalyzing: "Consultando en tu pestaña oficial…",
    alliantResultTitle: "📋 Resultado del análisis",
    alliantLabelAppId: "ID solicitud:",
    alliantLabelProduct: "Producto:",
    alliantLabelTime: "Fecha:",
    alliantLabelCanceled: "Cancelación:",
    alliantLabelTags: "🚨 Etiquetas de evaluación:",
    alliantLabelAdvice: "💡 Diagnóstico:",
    alliantStep4Title: "4. Cancelar solicitud",
    alliantStep4Desc: "⚠️ Acción irreversible: cierra definitivamente la solicitud en curso.",
    alliantBtnCancel: "Cancelar solicitud actual",
    alliantCanceling: "Cancelando en portal oficial…",

    alliantStatusUnknown: "Desconocido",
    alliantStatusUnchecked: "Sin verificar",
    alliantStatusChecking: "Verificando…",
    alliantStatusLoggedIn: "Sesión activa",
    alliantStatusNotLoggedIn: "Sin sesión",
    alliantStatusRelogin: "Inicia sesión de nuevo",
    alliantMsgLoginOpened:
      "Se abrió Alliant CU. Inicia sesión y vuelve a este panel para analizar.",
    alliantMsgNoLoginTab:
      "No se detectó pestaña de Alliant con sesión iniciada.",
    alliantMsgLoginConfirmed:
      "Sesión local confirmada. Todo listo para analizar localmente.",
    alliantMsgAnalyzeFailed: "Error en el análisis local",
    alliantMsgNoApps: "No se encontraron solicitudes en esta cuenta.",
    alliantMsgAnalyzeError: "Error en el análisis local: ",
    alliantNone: "Ninguno",
    alliantCanceledAtPrefix: "Cancelada el ",
    alliantActiveNotCanceled: "Activa (no cancelada)",
    alliantBadgeRejected: "Rechazada (Rejected)",
    alliantBadgeIncomplete: "Incompleta (Incomplete)",
    alliantBadgeApproved: "Aprobada (Approved)",
    alliantNoTags: "Sin etiquetas de riesgo detectadas",
    alliantConclusionLabel: "Conclusión: ",
    alliantReviewDone: "Revisión completada",
    alliantAdvicePrefix: "💡 Recomendación: ",
    alliantMsgAnalyzeSuccess: "✅ Análisis local completado.",
    alliantMsgNoAppToCancel: "Ejecuta primero el análisis para detectar el ID.",
    alliantCanceledShort: "Cancelada",
    alliantCanceledJustNow: "Cancelada (recién)",
    alliantMsgAlreadyCanceled: "Esta solicitud ya estaba cancelada.",
    alliantConfirmCancel:
      "¿Confirmas cancelar definitivamente esta solicitud desde tu pestaña de Alliant?",
    alliantCancelFailedDefault: "Error al cancelar",
    alliantCancelSuccessDefault: "Solicitud cancelada",
    alliantMsgCancelSuccess: "La solicitud fue cancelada en el portal oficial.",
    alliantCancelFailedPrefix: "❌ Error: ",
    alliantMsgCancelError: "Error al cancelar: ",

    c1HeaderTitle: "Capital One · Dirección USPS",
    c1IntroTip:
      "Evita que el autocompletado modifique tu dirección residencial USPS: guárdala aquí localmente y se reemplazará al enviar el formulario.",
    c1LabelLine1: 'Calle (Street) <span class="required">*</span>',
    c1LabelLine2: "Depto. / Suite (Apt / Suite)",
    c1PlaceholderLine2: "Apt 4B o #12",
    c1LabelCity: 'Ciudad (City) <span class="required">*</span>',
    c1LabelState: 'Estado (State) <span class="required">*</span>',
    c1LabelZip: 'Código ZIP <span class="required">*</span>',
    c1SameMailing: "Usar también como dirección postal si está en blanco",
    c1Rule1: "Calle máx. 40 caracteres (abreviaturas USPS); ciudad solo letras en inglés.",
    c1Rule2: "Depto./Suite sin puntos ni comas (ej. Apt 4B o #12).",
    c1Rule3: "Las reglas expiran automáticamente a los 5 minutos.",
    c1BtnPersonal: "Preaprobación personal",
    c1BtnBusiness: "Preaprobación comercial",
    c1ErrLine1: "La calle es obligatoria (máx. 40 caracteres).",
    c1ErrLine2: "Depto./Suite solo admite letras, números, espacios, - y #.",
    c1ErrCity: "La ciudad solo admite letras en inglés y espacios.",
    c1ErrState: "Estado inválido: usa código de 2 letras (ej. FL, NY, TX).",
    c1ErrZip: "ZIP inválido: debe tener 5 dígitos reales.",
    c1SavedPrefix: "Guardada localmente: ",
    c1Opening: "Abriendo…",
    c1OpenFailedPrefix: "Dirección guardada, pero falló la apertura: ",
    c1SaveFailedPrefix: "Error al guardar: ",

    btnOpenAtlasWeb: "🌐 Abrir ITIN Atlas",
    btnOpenPrivacy: "🔒 Seguridad (100% Local)",
    btnOpenLogs: "📋 Logs de diagnóstico",
    logsModalTitle: "📋 Logs de Diagnóstico (100% Local)",
    logsPrivacyNote: "🔒 100% local y privado: nunca se envía a ningún servidor. Cualquier ITIN/SSN de 9 dígitos, tarjeta, correo o token se oculta automáticamente.",
    btnLogsCopy: "📋 Copiar reporte",
    btnLogsDownload: "⬇ Descargar .txt",
    btnLogsClear: "🧹 Limpiar",
    logsCopiedOk: "✅ Reporte copiado — pégalo en el foro o envíalo al admin.",
    logsClearedOk: "🧹 Logs locales borrados.",
    logsEmptyText: "(Sin eventos registrados todavía. Abre un flujo desde el popup para registrar actividad técnica.)",
    footerMode: "Modo: <code>Offline · Sin Telemetría · TTL 5m</code>",

    chaseModalTitleSelect: "Elegir flujo de Chase",
    chaseModalTitleAlert: "⚠️ Chase con tarjeta · Advertencia",
    btnCloseTitle: "Cerrar",
    chaseRemindBox:
      "💡 <strong>Aviso técnico:</strong> El modo con tarjeta activa temporalmente un interceptor local (<code>ssn → tin</code>) solo en <code>form/list</code> durante 5 minutos.",
    chaseEmptyTitle: "🆓 Banca Chase sin tarjeta",
    chaseEmptyTag: "Estándar · 0 HP",
    chaseEmptyDesc:
      "Recomendado si aún no tienes tarjeta Chase: apertura/perfil en línea para perfiles ITIN.",
    chaseCardedTitle: "💳 Banca Chase con tarjeta",
    chaseCardedTag: "Ya eres cliente · Precaución",
    chaseCardedDesc:
      "Solo si ya tienes una tarjeta Chase aprobada y necesitas inscribir banca en línea con ITIN.",
    chaseCardedAlertTitle: "⚠️ Lee estas advertencias antes de continuar",
    chaseCardedAlertList: `
      <li><strong>Requisito estricto:</strong> Debes tener ya una tarjeta Chase aprobada. Si no la tienes, vuelve y usa «Banca sin tarjeta».</li>
      <li><strong>Campo SSN:</strong> En el portal oficial ingresa directamente tu <strong>ITIN de 9 dígitos (9XX)</strong> en el campo SSN.</li>
      <li><strong>Modificación local:</strong> Al enviar <code>enrollment/form/list</code>, se sustituye localmente <code>"ssn"</code> por <code>"tin"</code>.</li>
      <li><strong>Auto-apagado (5 min):</strong> La regla se desactiva sola a los 5 minutos o al pulsar «Desactivar reglas».</li>
    `,
    chaseUrlPreviewLabel: "Destino oficial: https://secure.chase.com/web/auth/enrollment",
    btnChaseCardedConfirm: "✅ Entendido, continuar →",
    btnChaseCardedBack: "← Volver",

    privacyModalTitle: "🔒 Seguridad, Privacidad y Advertencias",
    privacySec1Title: "1. Política 100% Local y Cero Telemetría",
    privacySec1Intro:
      "ITIN Atlas Companion funciona completamente en tu dispositivo. Nunca enviamos tus datos ni usamos servidores externos:",
    privacySec1List: `
      <li><strong>Sin servidores ni licencias</strong>: Cero pings externos, cero analíticas y cero restricciones.</li>
      <li><strong>Almacenamiento local exclusivo</strong>: Tu dirección C1, idioma y tema se guardan solo en <code>chrome.storage.local</code>.</li>
      <li><strong>Reglas temporales con auto-cierre</strong>: Los permisos de adaptación expirarán automáticamente a los 5 minutos.</li>
    `,
    privacySec2Title: "2. Advertencias de Uso Bancario Responsable",
    privacySec2List: `
      <li><strong>Veracidad y revisión</strong>: Verifica siempre tus datos antes de enviar cualquier formulario bancario oficial. La decisión final depende exclusivamente del banco.</li>
      <li><strong>Soft Pull vs. Hard Pull</strong>: La precalificación suele usar consulta suave, pero aceptar o enviar la solicitud completa genera un Hard Pull.</li>
      <li><strong>Código abierto auditable</strong>: Todo el código fuente es legible sin ofuscación.</li>
    `,

    launchCreditTitle: "Abriendo Credit.com",
    launchCreditDesc: "Habilitando entrada ITIN (9XX) en <strong>app.credit.com/sign-up</strong>…",
    launchChaseCardedTitle: "Abriendo Chase (Con tarjeta)",
    launchChaseCardedDesc: "Armando regla temporal <code>ssn → tin</code> (5 min)…",
    launchChasePreTitle: "Abriendo Preaprobación Chase",
    launchChasePreDesc: "Preparando soporte local de ITIN en <strong>secure.chase.com</strong> (6~8s)…",
    launchChaseEmptyTitle: "Abriendo Banca Chase",
    launchChaseEmptyDesc: "Preparando flujo local de banca en línea Chase (7~8s)…",
    launchBofaTitle: "Abriendo Preaprobación BofA",
    launchBofaDesc: "Preparando validador ITIN en <strong>secure.bankofamerica.com</strong> (4~6s)…",

    errRulesLoadFailed: "Error al cargar reglas locales",
    errCannotStart: "No se pudo iniciar: ",
    errStartFailed: "Error al iniciar: ",
    errUnknown: "Error desconocido",

    quickHowNote: "💡 <strong>Importante:</strong> la página del banco <u>no cambia visualmente</u> y el campo seguirá diciendo <strong>SSN</strong>. Escribe tu <strong>ITIN de 9 dígitos</strong> ahí y verifica el aviso verde arriba a la derecha (5 min).",
    btnOpenGuide: "📖 Ver guía detallada de cada botón →",
    btnCheckUpdate: "🔄 Buscar actualización",
    btnCheckUpdateLoading: "⏳ Revisando…",
    updateCheckingText: "⏳ Consultando última versión en itin-atlas.pages.dev…",
    btnDownloadUpdate: "⬇ Descargar última (.zip)",
    updateAvailableTitle: "⬆️ Nueva versión disponible: v",
    updateHowTo: "Descomprime reemplazando tu carpeta actual y pulsa ↻ Recargar en chrome://extensions.",
    updateUpToDate: "✅ Ya tienes la última versión instalada (v",
    updateCheckError: "No se pudo consultar actualizaciones ahora. Intenta de nuevo.",
    guideModalTitle: "📖 Guía detallada: qué hace cada botón",
    guideTopRule: "<strong>⚡ Regla de oro (por qué la página se ve igual):</strong> esta extensión trabaja <em>en segundo plano</em>. <strong>Siempre abre el banco desde este popup</strong> (no manualmente), busca el <strong>badge verde oscuro arriba a la derecha</strong> (dura 5 min) y escribe tu <strong>ITIN de 9 dígitos directo en el campo SSN</strong>.",
    guide1Title: "1. 🚀 Banca en línea Chase (ITIN)",
    guide1Body: "<strong>No abre cuenta checking online con ITIN</strong> (las checking Chase con ITIN son en sucursal). Sirve para crear tu acceso/perfil online en 2 casos: <strong>(a) Sin tarjeta (Cardless)</strong> para crear perfil previo, o <strong>(b) Con tarjeta aprobada (Carded)</strong> para registrar tu usuario online cuando Chase bloquea ITIN. Escribe tu ITIN de 9 dígitos en el campo SSN; la extensión reescribe <code>SSN → ITIN</code> o <code>ssn → tin</code> al enviar.",
    guide2Title: "2. 💳 Preaprobación Chase (Soft Pull)",
    guide2Body: "Abre el portal oficial de preaprobación de tarjetas Chase. El campo seguirá diciendo <strong>SSN</strong>: ingresa tu <strong>ITIN de 9 dígitos</strong> y envía; la extensión adapta la petición a ITIN en segundo plano.",
    guide3Title: "3. 🏦 Preaprobación Bank of America (6 tarjetas)",
    guide3Body: "Elige una de las 6 tarjetas BofA. Normalmente BofA bloquea al instante cualquier número que empieza por <code>9</code> en el campo SSN. Con el helper activo, ese bloqueo visual se salta para que tu ITIN real pase al Soft Pull.",
    guide4Title: "4. 📊 Registro en Credit.com con ITIN",
    guide4Body: "Adapta el formulario de registro en <code>app.credit.com/sign-up</code> para aceptar ITIN (<code>9XX</code>) en el campo SSN.",
    guide5Title: "5. 📮 Dirección forzada Capital One",
    guide5Body: "Primero guarda aquí tu dirección residencial USPS exacta y luego abre Capital One (Personal o Business) desde el botón: evita que el validador de Capital One modifique o rechace tu dirección.",
    guide6Title: "6. 🛡️ Analizador y cancelación Alliant CU",
    guide6Body: "Lee localmente el estado de tu solicitud abierta en Alliant Credit Union (motivos de revisión/rechazo) y te permite cancelarla directo desde tu navegador sin servidores externos."
  },

  en: {
    brandSubtitle: "ITIN Atlas · 100% Local & Offline",
    statusBadge: "100% Offline",
    langToggleTitle: "Switch language (ES / EN)",
    themeToggleTitle: "Switch Light / Dark theme",
    openWebTitle: "Open ITIN Atlas website",

    launchTitleDefault: "Arming local rules…",
    launchDescDefault:
      "Preparing local browser hooks (<strong>6~8 seconds</strong>). You can disarm active rules at any time.",

    localBannerTitle: "🛡️ 100% Local Transparency & Safety",
    localBannerDesc:
      "Zero remote servers, zero telemetry, zero license checks. Form adaptations arm only for 5 minutes on official bank portals.",

    armStatusIdle: "Status: Idle (0 active rules)",
    armStatusActive: "Status: Temporary rules armed · 5m TTL",
    btnDisarmRules: "Disarm Rules",
    msgDisarmed: "✅ All temporary browser rules disarmed.",

    btnChaseRegister: "🚀 Chase Online Banking (ITIN)",
    btnChasePre: "💳 Chase Pre-Approval (ITIN · Soft Pull)",
    btnBofaPre: "🏦 Bank of America Pre-Qual (6 Cards)",
    btnCreditSignup: "📊 Credit.com ITIN Sign-Up",
    btnC1Address: "📮 Capital One Forced Address",
    btnAlliant: "🛡️ Alliant CU Rejection Analyzer",
    actionHint: "Every tool opens the official bank portal directly",

    btnBack: "← Back",
    bofaHeaderTitle: "Bank of America · Pre-Qual",
    bofaIntroTip:
      "Choose a card to launch its official pre-qualification flow with local ITIN input support:",
    bofaApplyBtn: "Open →",
    bofaCard1Desc: "3% choice category · $0 annual fee",
    bofaCard2Desc: "1.5% unlimited cash back · $0 annual fee",
    bofaCard3Desc: "0% Intro APR up to 18 cycles · $0 AF",
    bofaCard4Desc: "1.5x travel · $0 annual fee · 0% FTF",
    bofaCard5Desc: "2x travel/dining · $100 airline credit",
    bofaCard6Desc: "Premium travel perks · $300 credit · Lounges",

    alliantHeaderTitle: "Alliant CU · Local Analyzer",
    alliantIntroTip:
      "Inspect your application status and risk tags directly inside your logged-in Alliant tab. Cookies never leave your browser.",
    alliantQuotaLabel: "✨ 100% in-browser execution",
    alliantQuotaBadge: "Local",
    alliantQuotaSubtext:
      "Queries and cancellations execute directly against open.alliantcreditunion.com with zero external servers.",
    alliantStep1Title: "1. Sign In",
    alliantStep1Desc: "Open the official Alliant CU portal and sign in.",
    alliantBtnLogin: "🔗 Open Official Alliant Portal ↗",
    alliantStep2Title: "2. Verify Tab Session",
    alliantStep2Desc: "Confirm your browser holds an active Alliant session.",
    alliantBtnCheckLogin: "Check Local Session",
    alliantStep3Title: "3. Analyze Application",
    alliantStep3Desc: "Read status, risk evaluation tags, and advice locally.",
    alliantBtnAnalyze: "🔍 Analyze Rejection Reason",
    alliantAnalyzing: "Reading official tab…",
    alliantResultTitle: "📋 Analysis Details",
    alliantLabelAppId: "Application ID:",
    alliantLabelProduct: "Product:",
    alliantLabelTime: "Submitted:",
    alliantLabelCanceled: "Canceled:",
    alliantLabelTags: "🚨 Risk Evaluation Tags:",
    alliantLabelAdvice: "💡 Breakdown & Advice:",
    alliantStep4Title: "4. Cancel Application",
    alliantStep4Desc: "⚠️ Permanent action: closes the active application.",
    alliantBtnCancel: "Cancel Current Application",
    alliantCanceling: "Canceling on official portal…",

    alliantStatusUnknown: "Unknown",
    alliantStatusUnchecked: "Not checked",
    alliantStatusChecking: "Checking…",
    alliantStatusLoggedIn: "Logged in",
    alliantStatusNotLoggedIn: "Not logged in",
    alliantStatusRelogin: "Re-login required",
    alliantMsgLoginOpened: "Alliant CU opened. Sign in and return here to analyze.",
    alliantMsgNoLoginTab: "No logged-in Alliant tab detected.",
    alliantMsgLoginConfirmed: "Local session confirmed. Ready to analyze.",
    alliantMsgAnalyzeFailed: "Local analysis failed",
    alliantMsgNoApps: "No applications found for this account.",
    alliantMsgAnalyzeError: "Local analysis error: ",
    alliantNone: "None",
    alliantCanceledAtPrefix: "Canceled on ",
    alliantActiveNotCanceled: "Active (not canceled)",
    alliantBadgeRejected: "Rejected",
    alliantBadgeIncomplete: "Incomplete",
    alliantBadgeApproved: "Approved",
    alliantNoTags: "No risk evaluation tags present",
    alliantConclusionLabel: "Summary: ",
    alliantReviewDone: "Review completed",
    alliantAdvicePrefix: "💡 Advice: ",
    alliantMsgAnalyzeSuccess: "✅ Local analysis completed.",
    alliantMsgNoAppToCancel: "Run analysis first to detect an Application ID.",
    alliantCanceledShort: "Canceled",
    alliantCanceledJustNow: "Canceled (just now)",
    alliantMsgAlreadyCanceled: "Application is already canceled.",
    alliantConfirmCancel: "Confirm permanently canceling this application from your Alliant tab?",
    alliantCancelFailedDefault: "Cancellation failed",
    alliantCancelSuccessDefault: "Application canceled",
    alliantMsgCancelSuccess: "Application canceled on official portal.",
    alliantCancelFailedPrefix: "❌ Failed: ",
    alliantMsgCancelError: "Cancellation error: ",

    c1HeaderTitle: "Capital One · USPS Address",
    c1IntroTip:
      "Prevent Google/USPS autocomplete from altering your street address: store it locally here to override form submission.",
    c1LabelLine1: 'Street Line 1 <span class="required">*</span>',
    c1LabelLine2: "Apt / Suite",
    c1PlaceholderLine2: "Apt 4B or #12",
    c1LabelCity: 'City <span class="required">*</span>',
    c1LabelState: 'State <span class="required">*</span>',
    c1LabelZip: 'ZIP Code <span class="required">*</span>',
    c1SameMailing: "Use as mailing address as well if left blank",
    c1Rule1: "Street max 40 chars (USPS format); city English letters/spaces only.",
    c1Rule2: "Apt/Suite: no dots or commas (e.g., Apt 4B or #12).",
    c1Rule3: "Armed rules auto-disable after 5 minutes.",
    c1BtnPersonal: "Personal Pre-Approval",
    c1BtnBusiness: "Business Pre-Approval",
    c1ErrLine1: "Street line is required (max 40 chars).",
    c1ErrLine2: "Apt/Suite accepts letters, numbers, spaces, - and #.",
    c1ErrCity: "City must contain English letters and spaces only.",
    c1ErrState: "State must be a 2-letter US code (e.g., FL, NY, TX).",
    c1ErrZip: "ZIP must be 5 valid digits.",
    c1SavedPrefix: "Saved locally: ",
    c1Opening: "Opening…",
    c1OpenFailedPrefix: "Saved, but failed to open page: ",
    c1SaveFailedPrefix: "Save failed: ",

    btnOpenAtlasWeb: "🌐 Open ITIN Atlas",
    btnOpenPrivacy: "🔒 Safety & Local",
    btnOpenLogs: "📋 Diagnostic Logs",
    logsModalTitle: "📋 Diagnostic Logs (100% Local)",
    logsPrivacyNote: "🔒 100% local & privacy-safe: never sent anywhere. Any 9-digit ITIN/SSN, card number, email, or token is automatically redacted.",
    btnLogsCopy: "📋 Copy Report",
    btnLogsDownload: "⬇ Download .txt",
    btnLogsClear: "🧹 Clear",
    logsCopiedOk: "✅ Report copied — paste it to the admin to troubleshoot quickly.",
    logsClearedOk: "🧹 Local diagnostic logs cleared.",
    logsEmptyText: "(No diagnostic events recorded yet. Launch a flow from this popup to record technical activity.)",
    footerMode: "Mode: <code>Offline · Zero Telemetry · 5m TTL</code>",

    chaseModalTitleSelect: "Choose Chase Flow",
    chaseModalTitleAlert: "⚠️ Chase Carded Flow · Warning",
    btnCloseTitle: "Close",
    chaseRemindBox:
      "💡 <strong>Technical Notice:</strong> Carded mode temporarily arms a local <code>ssn → tin</code> rewrite on <code>form/list</code> for 5 minutes.",
    chaseEmptyTitle: "🆓 Chase Cardless Banking",
    chaseEmptyTag: "Standard · 0 HP",
    chaseEmptyDesc:
      "Recommended if you do not hold a Chase card yet: retail/online profile setup with ITIN.",
    chaseCardedTitle: "💳 Chase Carded Banking",
    chaseCardedTag: "Cardholder · Caution",
    chaseCardedDesc:
      "Only if you already hold an approved Chase card and need online enrollment with an ITIN.",
    chaseCardedAlertTitle: "⚠️ Read Warnings Before Proceeding",
    chaseCardedAlertList: `
      <li><strong>Strict requirement:</strong> You must already have an approved Chase card; otherwise go back and use Cardless Banking.</li>
      <li><strong>SSN input:</strong> Enter your <strong>9-digit ITIN (9XX)</strong> directly in the SSN field on the official page.</li>
      <li><strong>Local rewrite:</strong> On <code>enrollment/form/list</code> submission, <code>"ssn"</code> is locally rewritten to <code>"tin"</code>.</li>
      <li><strong>5-minute auto-disarm:</strong> Rules turn off automatically after 5 minutes or when you click "Disarm Rules".</li>
    `,
    chaseUrlPreviewLabel: "Official URL: https://secure.chase.com/web/auth/enrollment",
    btnChaseCardedConfirm: "✅ Understood, Proceed →",
    btnChaseCardedBack: "← Back",

    privacyModalTitle: "🔒 Safety, Privacy & Disclosures",
    privacySec1Title: "1. 100% Local & Zero Telemetry Policy",
    privacySec1Intro:
      "ITIN Atlas Companion runs entirely on your device with zero external servers:",
    privacySec1List: `
      <li><strong>Zero servers or licenses</strong>: Zero remote pings, zero analytics, zero limits.</li>
      <li><strong>Local-only storage</strong>: Saved C1 address, language, and theme remain inside <code>chrome.storage.local</code>.</li>
      <li><strong>Auto-expiring hooks</strong>: Temporary rules expire automatically after 5 minutes.</li>
    `,
    privacySec2Title: "2. Responsible Banking Warnings",
    privacySec2List: `
      <li><strong>Accuracy</strong>: Always verify all fields before submitting official bank forms. Final underwriting decisions rest solely with the bank.</li>
      <li><strong>Soft vs. Hard Pull</strong>: Pre-qualification typically uses a soft pull; submitting a full application creates a hard inquiry.</li>
      <li><strong>Auditable source</strong>: Unobfuscated source code ready for inspection.</li>
    `,

    launchCreditTitle: "Opening Credit.com",
    launchCreditDesc: "Enabling ITIN (9XX) input on <strong>app.credit.com/sign-up</strong>…",
    launchChaseCardedTitle: "Opening Chase (Carded)",
    launchChaseCardedDesc: "Arming temporary <code>ssn → tin</code> rule (5 min)…",
    launchChasePreTitle: "Opening Chase Pre-Approval",
    launchChasePreDesc: "Arming local ITIN support on <strong>secure.chase.com</strong> (6~8s)…",
    launchChaseEmptyTitle: "Opening Chase Banking",
    launchChaseEmptyDesc: "Preparing local Chase online banking flow (7~8s)…",
    launchBofaTitle: "Opening BofA Pre-Qual",
    launchBofaDesc: "Arming ITIN validator on <strong>secure.bankofamerica.com</strong> (4~6s)…",

    errRulesLoadFailed: "Failed to load local rules",
    errCannotStart: "Unable to start: ",
    errStartFailed: "Launch failed: ",
    errUnknown: "Unknown error",

    quickHowNote: "💡 <strong>Important:</strong> the bank's page <u>won't look different</u> and the box will still say <strong>SSN</strong>. Type your <strong>9-digit ITIN</strong> into the SSN field and check for the green top-right badge (active 5 min).",
    btnOpenGuide: "📖 Read step-by-step guide for every button →",
    btnCheckUpdate: "🔄 Check Updates",
    btnCheckUpdateLoading: "⏳ Checking…",
    updateCheckingText: "⏳ Checking latest release on itin-atlas.pages.dev…",
    btnDownloadUpdate: "⬇ Download Latest (.zip)",
    updateAvailableTitle: "⬆️ New version available: v",
    updateHowTo: "Unzip replacing your existing folder and click ↻ Reload in chrome://extensions.",
    updateUpToDate: "✅ You're already on the latest version (v",
    updateCheckError: "Could not check for updates right now. Please try again.",
    guideModalTitle: "📖 Detailed Guide: What Each Button Does",
    guideTopRule: "<strong>⚡ Golden Rule (why the page looks unchanged):</strong> this extension works <em>under the hood</em>. <strong>Always launch the bank from this popup</strong> (not manually), look for the <strong>dark green badge in the top-right corner</strong> (active 5 min), and type your <strong>9-digit ITIN directly into the SSN field</strong>.",
    guide1Title: "1. 🚀 Chase Online Banking (ITIN)",
    guide1Body: "<strong>Does NOT open a Chase checking account online with an ITIN</strong> (checking requires a branch visit). It covers two online-banking login flows: <strong>(a) Cardless</strong> to create a profile with no prior Chase relationship, or <strong>(b) Carded Enrollment</strong> after you're approved for a Chase card (where standard enrollment blocks ITINs). Type your 9-digit ITIN in the SSN box; it rewrites <code>SSN → ITIN</code> or <code>ssn → tin</code> on submit.",
    guide2Title: "2. 💳 Chase Pre-Approval (Soft Pull)",
    guide2Body: "Opens Chase's official card pre-approval portal. The form still says <strong>SSN</strong>—enter your <strong>9-digit ITIN</strong> and submit; the helper rewrites <code>SSN → ITIN</code> in the background.",
    guide3Title: "3. 🏦 Bank of America Pre-Qualification (6 cards)",
    guide3Body: "Pick one of the 6 BofA cards. Normally BofA's frontend immediately rejects any number starting with <code>9</code> in the SSN box. With the helper active, that frontend block is bypassed so your real ITIN goes through for soft-pull pre-qual.",
    guide4Title: "4. 📊 Credit.com ITIN Sign-Up",
    guide4Body: "Adapts the sign-up form on <code>app.credit.com/sign-up</code> so ITINs starting with <code>9XX</code> are accepted in the SSN box.",
    guide5Title: "5. 📮 Capital One Forced USPS Address",
    guide5Body: "Save your exact residential USPS address here first, then launch Capital One (Personal or Business) so their address validator doesn't alter or reject your address.",
    guide6Title: "6. 🛡️ Alliant CU Local Analyzer & Cancellation",
    guide6Body: "Inspects your open Alliant Credit Union application locally in your browser (status/denial reasons) and lets you cancel it cleanly with zero external servers."
  }
};

export function normalizeLang(lang) {
  return lang === "es" ? "es" : "en";
}

export function t(lang, key) {
  const dict = TRANSLATIONS[normalizeLang(lang)] || TRANSLATIONS.en;
  return dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key] || "";
}

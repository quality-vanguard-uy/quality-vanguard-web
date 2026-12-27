const SAMPLES = {
  analisis: `<span class="tok-dim">$ hv analizar @requerimiento.md</span>

# Visualización del valor de cada cuota antes de confirmar

## Criterios de aceptación
- CA1: El cliente visualiza 1, 3 y 6 cuotas sin interés en <span class="tok-warn">[PENDIENTE: P1]</span>.
- CA2: El valor se calcula sobre el monto base <span class="tok-warn">[PENDIENTE: P2]</span> con regla de redondeo <span class="tok-warn">[PENDIENTE: P3]</span>.
- CA3: Si no cumple elegibilidad, aplica comportamiento por defecto <span class="tok-warn">[PENDIENTE: P4]</span>.

## Preguntas para cliente / negocio
- P1 <span class="tok-err">[BLOQUEANTE]</span>: ¿En qué pantalla se muestra y con qué formato?
- P2 <span class="tok-err">[BLOQUEANTE]</span>: ¿Se calcula sobre subtotal o total final?

## Preguntas para equipo técnico
- P5 <span class="tok-ok">[no bloqueante]</span>: ¿Qué módulos y cobertura de tests aplican?`,

  reviewer: `<span class="tok-dim">$ hv materializar --checkpoint CP1</span>
=== Checkpoint CP1: Backend de cuotas y API tests ===
  ✓ T1 [back] implementada y verificada (node --test: PASS)
  ✓ T3 [qa]   implementada — pendiente de auditores solo lectura

Despachando auditores (solo lectura · nivel Opus)...
  <span class="tok-err">✗ auditor-tests RECHAZÓ CP1</span>
    - <span class="tok-err">[CRITICAL][test-mock]</span> qa/tests/api/cuotas.spec.js:
      El test mockea la respuesta HTTP sin ejercitar GET /cuotas.
    - <span class="tok-warn">[HIGH][caso-negativo]</span> Falta caso negativo HTTP 400 (n=4).

  <span class="tok-ok">✓ revisor-seguridad APROBÓ CP1</span> (sin secretos ni XSS/PII)

<span class="tok-warn">→ Checkpoint bloqueado (sin commit). Detalle en .hilvanor/PROGRESS.md</span>`,

  evidencia: `<span class="tok-dim">$ hv aprobar checkpoint CP1 &amp;&amp; hv pr</span>
  <span class="tok-ok">✓ back: commiteado 8f3a1c2 en hilvanor/9c41a0e2</span>
  <span class="tok-ok">✓ qa:   commiteado 4d19b7a en hilvanor/9c41a0e2</span>

## Evidencia de pruebas (Esperado vs Observado)
| CA  | Criticidad | Esperado                     | Observado            | Estado     |
| CA1 | critico/si | 1, 3 o 6 cuotas suma = total | T1/back: PASS        | <span class="tok-ok">Verificado</span> |
| CA2 | critico/si | Rechaza 4 cuotas (HTTP 400)  | T3/qa:   PASS        | <span class="tok-ok">Verificado</span> |

## Plan de rollback
- CP1 / back: <span class="tok-warn">git revert 8f3a1c29e1b04a7d...</span>
- CP1 / qa:   <span class="tok-warn">git revert 4d19b7a8c2e51f30...</span>`
};

const outputEl = document.getElementById('terminal-output');
const tabs = document.querySelectorAll('.t-tab');
let demoTimers = [];

function clearDemoTimers() {
  demoTimers.forEach((id) => clearTimeout(id));
  demoTimers = [];
}

function getLiveDemoSteps() {
  const isEn = window.__hvLang === 'en';
  if (isEn) {
    return [
      `<span class="tok-dim">$ hv_pr_check --base origin/main</span>\nInspecting <span class="tok-ok">feat/checkout-installments</span> (14 files · auto-filtered <code>package-lock.json</code>)...`,
      `\n\n<span class="tok-err">✗ [DETERMINISTIC SECRET GUARD]</span> src/payments.ts:18\n  Hardcoded Stripe credential detected (<code>sk_live_***</code>) — non-overridable block.`,
      `\n\nDispatching 3 read-only auditors in parallel ($0 extra AI API key):\n  <span class="tok-err">✗ auditor-tests</span>       [CRITICAL] tests/payments.spec.ts mocks charge()\n  <span class="tok-ok">✓ revisor-checkpoint</span>  Diff aligned with contract &amp; schema\n  <span class="tok-err">✗ revisor-seguridad</span>   [CRITICAL] Exposed live key in git diff`,
      `\n\n<span class="tok-err">→ PR BLOCKED</span> · SARIF 2.1.0 uploaded to GitHub Code Scanning.\n<span class="tok-ok">0 secrets leaked to main · 0 false greens merged.</span>`,
    ];
  }
  return [
    `<span class="tok-dim">$ hv_pr_check --base origin/main</span>\nAnalizando <span class="tok-ok">feat/checkout-installments</span> (14 archivos · <code>package-lock.json</code> auto-filtrado)...`,
    `\n\n<span class="tok-err">✗ [GUARDIA DETERMINÍSTICA DE SECRETOS]</span> src/payments.ts:18\n  Credencial Stripe hardcodeada detectada (<code>sk_live_***</code>) — bloqueo no anulable.`,
    `\n\nEjecutando 3 auditores en paralelo (modo solo lectura · $0 API key extra):\n  <span class="tok-err">✗ auditor-tests</span>       [CRITICAL] tests/payments.spec.ts solo mockea charge()\n  <span class="tok-ok">✓ revisor-checkpoint</span>  Diff alineado con contrato y esquema\n  <span class="tok-err">✗ revisor-seguridad</span>   [CRITICAL] Clave live expuesta en el diff`,
    `\n\n<span class="tok-err">→ PR BLOQUEADO</span> · SARIF 2.1.0 listo para GitHub Code Scanning.\n<span class="tok-ok">0 secretos filtrados a main · 0 falsos verdes mergeados.</span>`,
  ];
}

function runLiveDemo() {
  clearDemoTimers();
  tabs.forEach((t) => {
    const active = t.dataset.tab === 'live';
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  const steps = getLiveDemoSteps();
  outputEl.innerHTML = steps[0];
  const delays = [700, 1550, 2550];
  delays.forEach((ms, idx) => {
    demoTimers.push(setTimeout(() => {
      outputEl.innerHTML += steps[idx + 1];
    }, ms));
  });
}

function selectTab(key) {
  clearDemoTimers();
  if (key === 'live') {
    runLiveDemo();
    return;
  }
  outputEl.innerHTML = SAMPLES[key] || '';
  tabs.forEach((t) => {
    const active = t.dataset.tab === key;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
}

tabs.forEach((btn) => btn.addEventListener('click', () => selectTab(btn.dataset.tab)));
document.getElementById('btn-run-demo')?.addEventListener('click', runLiveDemo);
selectTab('analisis');

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const target = document.querySelector(btn.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      const prev = btn.textContent;
      btn.textContent = 'Copiado ✓';
      setTimeout(() => { btn.textContent = prev; }, 1600);
    } catch {
      btn.textContent = 'Error';
    }
  });
});

// --- Billing banners (?billing=success | ?billing=cancel) para Stripe Checkout ---
function mostrarBannerBilling(tipo, mensaje) {
  const banner = document.getElementById('billing-banner');
  const text = document.getElementById('billing-banner-text');
  if (!banner || !text) return;
  banner.classList.remove('is-success', 'is-cancel');
  banner.classList.add(tipo === 'success' ? 'is-success' : 'is-cancel');
  text.textContent = mensaje;
  banner.hidden = false;
}

function limpiarQueryBilling() {
  const url = new URL(window.location.href);
  if (url.searchParams.has('billing')) {
    url.searchParams.delete('billing');
    window.history.replaceState({}, '', url.pathname + (url.search || '') + url.hash);
  }
}

(function initBilling() {
  const closeBtn = document.getElementById('billing-banner-close');
  const banner = document.getElementById('billing-banner');
  if (closeBtn && banner) {
    closeBtn.addEventListener('click', () => { banner.hidden = true; });
  }

  const params = new URLSearchParams(window.location.search);
  const billingState = params.get('billing');
  if (billingState === 'success') {
    mostrarBannerBilling('success', '¡Felicidades! Ya sos parte de Hilvanor — tu suscripción quedó activa.');
    limpiarQueryBilling();
    setTimeout(() => {
      if (typeof window.__hvCelebrateSuccess === 'function') window.__hvCelebrateSuccess();
    }, 120);
  } else if (billingState === 'cancel') {
    mostrarBannerBilling('cancel', 'El proceso de pago fue cancelado. Tu QV_LICENSE_KEY conserva su estado actual; podés reintentarlo cuando quieras.');
    limpiarQueryBilling();
  }
})();


// --- Autoservicio Trial & Checkout (conectado al Worker MCP) ---
const MCP_API_BASE = 'https://mcp.qualityvanguard.dev';

(function initSelfService() {
  const modal = document.getElementById('self-service-modal');
  const form = document.getElementById('ss-form');
  const resultBox = document.getElementById('ss-result');
  const planInput = document.getElementById('ss-plan');
  const titleEl = document.getElementById('ss-title');
  const subEl = document.getElementById('ss-subtitle');
  const keyWrap = document.getElementById('ss-key-wrap');
  const nameWrap = document.getElementById('ss-name-wrap');
  const langWrap = document.getElementById('ss-lang-wrap');
  const nameInput = document.getElementById('ss-name');
  const recoverOkBox = document.getElementById('ss-recover-ok');
  const recoverMsg = document.getElementById('ss-recover-msg');
  const submitBtn = document.getElementById('ss-submit');
  const errEl = document.getElementById('ss-error');
  const keyOut = document.getElementById('ss-key-out');
  const snippetOut = document.getElementById('ss-snippet');
  if (!modal || !form) return;

  const PLAN_META = {
    trial: { title: 'Empezá tu Trial Gratis (3 días)', sub: 'Generá tu QV_LICENSE_KEY al instante sin tarjeta (10 req/día · 25 totales).', btn: 'Generar Trial ahora →', isPaid: false, isRecover: false },
    solo: { title: 'Suscripción Plan Solo (USD 10 / mes)', sub: '35 ejecuciones/día · 500/mes (sin API key en el IDE o BYOK en CI/CD).', btn: 'Continuar al pago seguro →', isPaid: true, isRecover: false },
    team: { title: 'Suscripción Plan Team (USD 39 / mes)', sub: '120 ejecuciones/día · 2.000/mes · usuarios y repos ilimitados.', btn: 'Continuar al pago seguro →', isPaid: true, isRecover: false },
    agency: { title: 'Suscripción Plan Agency (USD 129 / mes)', sub: '350 ejecuciones/día · 6.000/mes · multi-cliente sin límite de asientos.', btn: 'Continuar al pago seguro →', isPaid: true, isRecover: false },
    recover: { title: 'Recuperar tu QV_LICENSE_KEY', sub: 'Ingresá el email con el que te registraste (plan pago o trial) y te reenviamos tu licencia.', btn: 'Enviar mi licencia por email →', isPaid: false, isRecover: true },
  };

  const PLAN_META_EN = {
    trial: { title: 'Start Your Free Trial (3 days)', sub: 'Get your QV_LICENSE_KEY instantly with no credit card (10 req/day · 25 total).', btn: 'Generate Free Trial →', isPaid: false, isRecover: false },
    solo: { title: 'Solo Plan Subscription (USD 10 / mo)', sub: '35 executions/day · 500/mo (IDE-native $0 API or optional BYOK).', btn: 'Continue to secure checkout →', isPaid: true, isRecover: false },
    team: { title: 'Team Plan Subscription (USD 39 / mo)', sub: '120 executions/day · 2,000/mo · unlimited users & repositories.', btn: 'Continue to secure checkout →', isPaid: true, isRecover: false },
    agency: { title: 'Agency Plan Subscription (USD 129 / mo)', sub: '350 executions/day · 6,000/mo · unlimited clients & seats.', btn: 'Continue to secure checkout →', isPaid: true, isRecover: false },
    recover: { title: 'Recover Your QV_LICENSE_KEY', sub: 'Enter the email you registered with (paid or trial) and we will resend your key.', btn: 'Email my license key →', isPaid: false, isRecover: true },
  };

  function actualizarLinksInstalacion(licenseKey, mcpUrl, lang) {
    const vsLink = document.getElementById('ss-install-vscode');
    const curLink = document.getElementById('ss-install-cursor');
    if (vsLink) {
      const vsCfg = {
        name: 'hilvanor',
        type: 'http',
        url: mcpUrl,
        headers: { 'X-QV-License-Key': licenseKey, 'X-HV-Lang': lang },
      };
      vsLink.href = `vscode:mcp/install?${encodeURIComponent(JSON.stringify(vsCfg))}`;
    }
    if (curLink) {
      const curCfg = {
        url: mcpUrl,
        headers: { 'X-QV-License-Key': licenseKey, 'X-HV-Lang': lang },
      };
      const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(curCfg))));
      curLink.href = `cursor://anysphere.cursor-deeplink/mcp/install?name=hilvanor&config=${encodeURIComponent(b64)}`;
    }
  }

  function openModal(plan) {
    const dict = window.__hvLang === 'en' ? PLAN_META_EN : PLAN_META;
    const meta = dict[plan] || dict.trial;
    planInput.value = plan;
    titleEl.textContent = meta.title;
    subEl.textContent = meta.sub;
    submitBtn.textContent = meta.btn;
    keyWrap.hidden = !meta.isPaid;
    if (nameWrap) nameWrap.hidden = Boolean(meta.isRecover);
    if (langWrap) langWrap.hidden = Boolean(meta.isRecover);
    if (nameInput) nameInput.required = !meta.isRecover;
    errEl.hidden = true;
    resultBox.hidden = true;
    if (recoverOkBox) recoverOkBox.hidden = true;
    form.hidden = false;
    modal.hidden = false;
  }
  window.__hvOpenModal = openModal;

  function closeModal() { modal.hidden = true; }

  document.querySelectorAll('.js-plan-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.plan || 'trial'));
  });
  modal.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.hidden = true;
    const plan = planInput.value;
    const cliente = document.getElementById('ss-name').value.trim();
    const email = document.getElementById('ss-email').value.trim();
    const lang = document.getElementById('ss-lang').value;
    const existingKey = document.getElementById('ss-existing-key').value.trim();
    const prevBtn = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando...';

    try {
      const endpoint = plan === 'trial' ? '/public/trial' : plan === 'recover' ? '/public/recover' : '/public/checkout';
      const payload = plan === 'trial'
        ? { cliente, email, lang }
        : plan === 'recover'
          ? { email, lang }
          : { plan, cliente, email, lang, ...(existingKey ? { licenseKey: existingKey } : {}) };
      const r = await fetch(`${MCP_API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || `Error HTTP ${r.status}`);

      if (plan === 'recover') {
        if (recoverMsg && data.mensaje) recoverMsg.textContent = data.mensaje;
        form.hidden = true;
        if (recoverOkBox) recoverOkBox.hidden = false;
      } else if (plan === 'trial') {
        const mcpUrl = data.mcpUrl || `${MCP_API_BASE}/mcp`;
        keyOut.textContent = data.licenseKey;
        actualizarLinksInstalacion(data.licenseKey, mcpUrl, lang);
        const snippet = JSON.stringify({
          servers: {
            hilvanor: {
              type: 'http',
              url: mcpUrl,
              headers: {
                'X-QV-License-Key': data.licenseKey,
                'X-HV-Lang': lang,
              },
            },
          },
        }, null, 2);
        snippetOut.textContent = snippet;
        form.hidden = true;
        resultBox.hidden = false;
      } else if (data.checkoutUrl) {
        if (data.licenseKey) {
          try {
            localStorage.setItem('qv_pending_license_key', data.licenseKey);
            localStorage.setItem('qv_pending_lang', lang || 'es');
            localStorage.setItem('qv_pending_plan', plan || 'solo');
          } catch { /* ignore */ }
        }
        window.location.href = data.checkoutUrl;
      }
    } catch (err) {
      const rawMsg = String(err?.message || '');
      errEl.textContent = /transaction_checkout_not_enabled/i.test(rawMsg)
        ? 'El checkout online está en activación final. Mientras tanto podés empezar tu Trial Gratis de 3 días o escribirnos a soporte@qualityvanguard.dev.'
        : rawMsg || 'No se pudo completar la solicitud. Escribinos a soporte@qualityvanguard.dev.';
      errEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = prevBtn;
    }
  });

  const copyText = async (txt, btn) => {
    try {
      await navigator.clipboard.writeText(txt);
      const prev = btn.textContent;
      btn.textContent = 'Copiado ✓';
      setTimeout(() => { btn.textContent = prev; }, 1600);
    } catch { /* ignore */ }
  };
  document.getElementById('ss-copy-key')?.addEventListener('click', (e) => copyText(keyOut.textContent, e.currentTarget));
  document.getElementById('ss-copy-snippet')?.addEventListener('click', (e) => copyText(snippetOut.textContent, e.currentTarget));

  function lanzarConfeti() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colores = ['#f59e0b', '#10b981', '#fbbf24', '#f3f1ec', '#34d399'];
    const particulas = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 4.5,
      vy: 2.5 + Math.random() * 4.5,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colores[Math.floor(Math.random() * colores.length)],
    }));
    const inicio = performance.now();
    function frame(t) {
      const elapsed = t - inicio;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alpha = Math.max(0, 1 - elapsed / 3200);
      ctx.globalAlpha = alpha;
      for (const p of particulas) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      if (elapsed < 3200) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  window.__hvCelebrateSuccess = function celebrateSuccess() {
    lanzarConfeti();
    let savedKey = '';
    let savedLang = 'es';
    let savedPlan = '';
    try {
      savedKey = localStorage.getItem('qv_pending_license_key') || '';
      savedLang = localStorage.getItem('qv_pending_lang') || 'es';
      savedPlan = localStorage.getItem('qv_pending_plan') || '';
    } catch { /* ignore */ }

    const kickerEl = document.getElementById('ss-kicker');
    if (kickerEl) kickerEl.textContent = '🎉 ¡Bienvenido a Hilvanor!';
    titleEl.textContent = '¡Felicidades! Ya sos parte de Hilvanor';
    subEl.textContent = savedPlan
      ? `Tu plan ${savedPlan.toUpperCase()} está activo. Guardá tu QV_LICENSE_KEY y conectá tu IDE en 30 segundos.`
      : 'Tu suscripción está activa. Guardá tu QV_LICENSE_KEY y conectá tu IDE en 30 segundos.';
    errEl.hidden = true;
    form.hidden = true;

    const keyFinal = savedKey || '<TU_QV_LICENSE_KEY>';
    const mcpUrl = `${MCP_API_BASE}/mcp`;
    keyOut.textContent = keyFinal;
    actualizarLinksInstalacion(keyFinal, mcpUrl, savedLang);
    snippetOut.textContent = JSON.stringify({
      servers: {
        hilvanor: {
          type: 'http',
          url: mcpUrl,
          headers: {
            'X-QV-License-Key': keyFinal,
            'X-HV-Lang': savedLang,
          },
        },
      },
    }, null, 2);
    resultBox.hidden = false;
    modal.hidden = false;
  };

  // Menú mobile responsive (hamburger drawer)
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    const setMenuOpen = (open) => {
      primaryNav.classList.toggle('is-open', open);
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    navToggle.addEventListener('click', () => setMenuOpen(!primaryNav.classList.contains('is-open')));
    primaryNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenuOpen(false); });
  }
})();

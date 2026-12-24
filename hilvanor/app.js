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

function selectTab(key) {
  outputEl.innerHTML = SAMPLES[key] || '';
  tabs.forEach((t) => {
    const active = t.dataset.tab === key;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
}

tabs.forEach((btn) => btn.addEventListener('click', () => selectTab(btn.dataset.tab)));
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

// --- Billing banners (?billing=success | ?billing=cancel) y Paddle.js v2 (?_ptxn=txn_...) ---
// Pegá acá tu Client-side Token de Paddle (test_... para Sandbox o live_... para Producción).
const PADDLE_CLIENT_TOKEN = 'live_7a850c6b781533eba4ab619048c';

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
  let cambio = false;
  for (const param of ['billing', '_ptxn']) {
    if (url.searchParams.has(param)) {
      url.searchParams.delete(param);
      cambio = true;
    }
  }
  if (cambio) window.history.replaceState({}, '', url.pathname + (url.search || '') + url.hash);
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

  const initPaddle = () => {
    if (!PADDLE_CLIENT_TOKEN || typeof window.Paddle === 'undefined') return;
    if (PADDLE_CLIENT_TOKEN.startsWith('test_')) {
      window.Paddle.Environment.set('sandbox');
    }
    window.Paddle.Initialize({
      token: PADDLE_CLIENT_TOKEN,
      eventCallback(ev) {
        if (ev?.name === 'checkout.completed') {
          mostrarBannerBilling('success', 'Pago confirmado: tu QV_LICENSE_KEY ya quedó activa con el nuevo plan, sin cambiar tu configuración MCP.');
          limpiarQueryBilling();
        } else if (ev?.name === 'checkout.closed' && params.has('_ptxn')) {
          limpiarQueryBilling();
        }
      },
    });
  };

  if (document.readyState === 'complete') initPaddle();
  else window.addEventListener('load', initPaddle, { once: true });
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
  const submitBtn = document.getElementById('ss-submit');
  const errEl = document.getElementById('ss-error');
  const keyOut = document.getElementById('ss-key-out');
  const snippetOut = document.getElementById('ss-snippet');
  if (!modal || !form) return;

  const PLAN_META = {
    trial: { title: 'Empezá tu Trial Gratis (3 días)', sub: 'Generá tu QV_LICENSE_KEY al instante sin tarjeta (10 req/día · 25 totales).', btn: 'Generar Trial ahora →', isPaid: false },
    solo: { title: 'Suscripción Plan Solo (USD 10 / mes)', sub: '35 ejecuciones/día · 500/mes con tu propia API key (BYOK).', btn: 'Continuar al pago seguro →', isPaid: true },
    team: { title: 'Suscripción Plan Team (USD 39 / mes)', sub: '120 ejecuciones/día · 2.000/mes · usuarios y repos ilimitados.', btn: 'Continuar al pago seguro →', isPaid: true },
    agency: { title: 'Suscripción Plan Agency (USD 129 / mes)', sub: '350 ejecuciones/día · 6.000/mes · multi-cliente sin límite de asientos.', btn: 'Continuar al pago seguro →', isPaid: true },
  };

  function openModal(plan) {
    const meta = PLAN_META[plan] || PLAN_META.trial;
    planInput.value = plan;
    titleEl.textContent = meta.title;
    subEl.textContent = meta.sub;
    submitBtn.textContent = meta.btn;
    keyWrap.hidden = !meta.isPaid;
    errEl.hidden = true;
    resultBox.hidden = true;
    form.hidden = false;
    modal.hidden = false;
  }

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
      const endpoint = plan === 'trial' ? '/public/trial' : '/public/checkout';
      const payload = plan === 'trial'
        ? { cliente, email, lang }
        : { plan, cliente, email, lang, ...(existingKey ? { licenseKey: existingKey } : {}) };
      const r = await fetch(`${MCP_API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || `Error HTTP ${r.status}`);

      if (plan === 'trial') {
        keyOut.textContent = data.licenseKey;
        const snippet = JSON.stringify({
          servers: {
            hilvanor: {
              type: 'http',
              url: data.mcpUrl || `${MCP_API_BASE}/mcp`,
              headers: {
                'X-QV-License-Key': data.licenseKey,
                'X-LLM-Provider': 'gemini',
                'X-LLM-Key': '<TU_API_KEY_GEMINI_CLAUDE_O_OPENAI>',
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
        if (PADDLE_CLIENT_TOKEN && typeof window.Paddle !== 'undefined' && data.transactionId) {
          closeModal();
          window.Paddle.Checkout.open({ transactionId: data.transactionId });
        } else {
          window.location.href = data.checkoutUrl;
        }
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
    keyOut.textContent = keyFinal;
    snippetOut.textContent = JSON.stringify({
      servers: {
        hilvanor: {
          type: 'http',
          url: `${MCP_API_BASE}/mcp`,
          headers: {
            'X-QV-License-Key': keyFinal,
            'X-LLM-Provider': 'gemini',
            'X-LLM-Key': '<TU_API_KEY_GEMINI_CLAUDE_O_OPENAI>',
            'X-HV-Lang': savedLang,
          },
        },
      },
    }, null, 2);
    resultBox.hidden = false;
    modal.hidden = false;
  };
})();

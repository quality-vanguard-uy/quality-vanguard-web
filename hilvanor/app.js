document.documentElement.classList.add('js');

// Tema oscuro / claro
const root = document.documentElement;
const savedTheme = localStorage.getItem('qv-theme');
if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
document.getElementById('theme')?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('qv-theme', root.dataset.theme);
});

// Revelado al hacer scroll
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Resplandor que sigue al cursor en tarjetas
document.querySelectorAll('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', `${e.clientX - r.left}px`);
  c.style.setProperty('--my', `${e.clientY - r.top}px`);
}));

// Pestañas del ciclo
const steps = [...document.querySelectorAll('.step')];
const panels = [...document.querySelectorAll('.panel')];
if (steps.length) {
  const go = (i) => {
    steps.forEach((s, k) => s.setAttribute('aria-selected', String(k === i)));
    panels.forEach((p, k) => p.classList.toggle('on', k === i));
  };
  let cur = 0;
  const auto = setInterval(() => { cur = (cur + 1) % steps.length; go(cur); }, 5200);
  steps.forEach((s, i) => s.addEventListener('click', () => { clearInterval(auto); go(i); }));
}

// Terminal animada del hero
const term = document.getElementById('term');
const TERM_LINES = [
  '<span class="m">$</span> <span class="p">hv</span> conectado vía MCP · 15 tools · lane <span class="i">full</span>',
  '<span class="i">→</span> hv_analizar     <span class="ok">✔</span> 12 req · 2 [PENDIENTE]',
  '<span class="i">→</span> hv_planificar   <span class="ok">✔</span> PLAN.md · 4 checkpoints',
  '<span class="i">→</span> hv_materializar <span class="ok">✔</span> CP1 · 48 pruebas',
  '<span class="i">→</span> hv_entrega_pr   <span class="w">…</span> lanzando 3 auditores<span class="cursor"></span>',
];
if (term) {
  TERM_LINES.forEach((l, i) => {
    const d = document.createElement('div');
    d.className = 'ln';
    d.style.animationDelay = `${0.2 + i * 0.45}s`;
    d.innerHTML = l;
    term.appendChild(d);
  });
}

// Menú móvil responsive
(function initMobileNav() {
  const burger = document.getElementById('burger');
  const mnav = document.getElementById('mnav');
  if (!burger || !mnav) return;

  const closeMenu = () => {
    mnav.classList.remove('open');
    burger.textContent = '☰';
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menú');
  };

  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    const o = mnav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(o));
    burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú');
    burger.textContent = o ? '✕' : '☰';
  });
  mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if (mnav.classList.contains('open') && !mnav.contains(e.target) && e.target !== burger) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mnav.classList.contains('open')) { closeMenu(); burger.focus(); }
  });
})();

// Botones copiar código
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const target = document.querySelector(btn.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      const prev = btn.textContent;
      btn.textContent = window.__hvLang === 'en' ? 'Copied ✓' : 'Copiado ✓';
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

// --- Autoservicio Trial, Checkout Stripe & Recuperación de Licencia ---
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
    trial: { title: 'Empezá tu Trial Gratis (3 días)', sub: 'Generá tu QV_LICENSE_KEY al instante sin tarjeta (20 req/día · 40 totales).', btn: 'Generar Trial ahora →', isPaid: false, isRecover: false },
    solo: { title: 'Suscripción Plan Solo (USD 10 / mes)', sub: '50 ejecuciones/día · 750/mes (sin API key en el IDE o BYOK en CI/CD).', btn: 'Continuar al pago seguro →', isPaid: true, isRecover: false },
    team: { title: 'Suscripción Plan Team (USD 39 / mes)', sub: '300 ejecuciones/día · 5.000/mes · usuarios y repos ilimitados.', btn: 'Continuar al pago seguro →', isPaid: true, isRecover: false },
    agency: { title: 'Suscripción Plan Agency (USD 129 / mes)', sub: '1.000 ejecuciones/día · 18.000/mes · multi-cliente sin límite de asientos.', btn: 'Continuar al pago seguro →', isPaid: true, isRecover: false },
    recover: { title: 'Recuperar tu QV_LICENSE_KEY', sub: 'Ingresá el email con el que te registraste (plan pago o trial) y te reenviamos tu licencia.', btn: 'Enviar mi licencia por email →', isPaid: false, isRecover: true },
  };

  const PLAN_META_EN = {
    trial: { title: 'Start Your Free Trial (3 days)', sub: 'Get your QV_LICENSE_KEY instantly with no credit card (20 req/day · 40 total).', btn: 'Generate Free Trial →', isPaid: false, isRecover: false },
    solo: { title: 'Solo Plan Subscription (USD 10 / mo)', sub: '50 executions/day · 750/mo (IDE-native $0 API or optional BYOK).', btn: 'Continue to secure checkout →', isPaid: true, isRecover: false },
    team: { title: 'Team Plan Subscription (USD 39 / mo)', sub: '300 executions/day · 5,000/mo · unlimited users & repositories.', btn: 'Continue to secure checkout →', isPaid: true, isRecover: false },
    agency: { title: 'Agency Plan Subscription (USD 129 / mo)', sub: '1,000 executions/day · 18,000/mo · unlimited clients & seats.', btn: 'Continue to secure checkout →', isPaid: true, isRecover: false },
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
    btn.addEventListener('click', (e) => {
      if (btn.tagName === 'A') e.preventDefault();
      openModal(btn.dataset.plan || 'trial');
    });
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
    submitBtn.textContent = window.__hvLang === 'en' ? 'Processing...' : 'Procesando...';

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
        snippetOut.textContent = JSON.stringify({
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
      btn.textContent = window.__hvLang === 'en' ? 'Copied ✓' : 'Copiado ✓';
      setTimeout(() => { btn.textContent = prev; }, 1600);
    } catch { /* ignore */ }
  };
  document.getElementById('ss-copy-key')?.addEventListener('click', (e) => copyText(keyOut.textContent, e.currentTarget));
  document.getElementById('ss-copy-snippet')?.addEventListener('click', (e) => copyText(snippetOut.textContent, e.currentTarget));

  function lanzarConfeti() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:120;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colores = ['#f59e0b', '#5dff9b', '#fbbf24', '#f6f0e6', '#6fd3ff'];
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
      ctx.globalAlpha = Math.max(0, 1 - elapsed / 3200);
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
})();

// Beacon anónimo de visitas
(function trackVisit() {
  const h = location.hostname;
  if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1') return;
  const payload = JSON.stringify({ site: 'hilvanor', path: location.pathname });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon('https://mcp.qualityvanguard.dev/public/visit', payload);
    else fetch('https://mcp.qualityvanguard.dev/public/visit', { method: 'POST', body: payload, keepalive: true }).catch(() => {});
  } catch {}
})();

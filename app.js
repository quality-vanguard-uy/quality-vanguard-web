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

// Selector bilingüe ES / EN
const I18N = {
  en: {
    navServices: 'Services',
    navMethod: 'Methodology',
    navStack: 'Stack',
    navContact: 'Contact',
    navServicesM: 'Services',
    navMethodM: 'Methodology',
    navStackM: 'Stack',
    navContactM: 'Contact',
    heroEyebrow: 'Automation & Quality Engineering',
    heroTitle: 'Software quality that is <em>measurable</em>, without false greens.',
    heroLead: 'We architect <strong>E2E, API, and CI/CD</strong> test suites with Playwright, Cypress, and POM/DRY standards for teams shipping fast <strong>without breaking production</strong>.',
    heroBtnConsult: 'Request an audit',
    heroBtnProduct: 'Explore Hilvanor MCP',
    gateAud: '3/3 read-only approved',
    gateFoot: 'Ready for human release ✓',
    m1: 'Balanced test pyramid with real ROI',
    m2: 'Automated quality gates on every PR',
    m3: '16 agents & 15 tools in VS Code & Cursor',
    srvKicker: '01 · Professional services',
    srvTitle: 'Quality engineering that scales with your product.',
    srvSub: 'We partner with startups, product teams, and software factories from initial strategy to reliable suites running on every Pull Request.',
    s1Title: 'Test Automation',
    s1Desc: 'Maintainable frameworks from scratch or suite refactoring with Playwright, Cypress, and Selenium using Page Object Model, fixtures, and DRY.',
    s2Title: 'E2E & API Contract Testing',
    s2Desc: 'End-to-end coverage of critical journeys and strict HTTP/JSON contract validation with Supertest, Vitest, PactumJS, and Zod/OpenAPI schemas.',
    s2Tag1: 'Critical E2E',
    s3Title: 'CI/CD Quality Gates',
    s3Desc: 'Automated tests, HTML/JUnit reports, and SARIF 2.1.0 security alerts in GitHub Actions, GitLab CI, and Azure DevOps with parallel execution.',
    s4Title: 'QA Consulting & AI Governance',
    s4Desc: 'Quality audits, flakiness elimination, business criticality matrices, and safe AI agent adoption with read-only review gates.',
    s4Tag1: 'QA Audit',
    s4Tag2: 'Zero flakiness',
    s4Tag4: 'Mentoring',
    hilKicker: '02 · Flagship product',
    hilTitle: 'Meet Hilvanor.',
    hilDesc: 'Our Remote MCP server bringing Quality Vanguard discipline into <strong>VS Code, Cursor, Claude, and Antigravity</strong>: zero-assumption analysis, checkpoint planning, and 3 read-only PR auditors.',
    hilBtnDocs: 'Explore Hilvanor',
    hilBtnTrial: 'Free 3-day trial',
    hilSpec2: 'Read-only auditors',
    hilSpec3: 'Security layer',
    metKicker: '03 · How we work',
    metTitle: 'Less bureaucracy, real evidence on every release.',
    mStep1T: 'Risk & criticality audit',
    mStep1D: 'We map your architecture and critical journeys so automation protects revenue and stability first.',
    mStep2T: 'Clean architecture',
    mStep2D: '3 technical options tailored to your team’s stack and a modular POM + DRY foundation.',
    mStep3T: 'CI/CD integration',
    mStep3D: 'Wired into your PR pipeline with parallel execution, automated evidence, and clear merge gates.',
    mStep4T: 'Handover & autonomy',
    mStep4D: 'Living documentation, custom Agent Skills, and team training so you own quality independently.',
    stkKicker: '04 · Tech ecosystem',
    stkTitle: 'Technologies we run in production.',
    ctaKicker: 'Let’s talk',
    ctaTitle: 'Ready to raise your release quality?',
    ctaDesc: 'Book a 20-minute technical demo on a real workflow from your product. No strings attached.',
    ctaBtn: 'LinkedIn ↗',
    cfName: 'Name',
    cfNamePh: 'e.g. Alex Taylor',
    cfEmail: 'Email',
    cfEmailPh: 'you@company.com',
    cfReason: 'Topic',
    cfOpt1: 'QA Consulting / Automation',
    cfOpt2: 'Hilvanor Demo (Team / Agency)',
    cfOpt3: 'Technical Questions / Support',
    cfOpt4: 'Other',
    cfMsg: 'Message',
    cfMsgPh: 'Tell us briefly about your project, stack, or question…',
    cfSubmit: 'Send message →',
    cfSending: 'Sending...',
    cfOk: 'Message sent! We will reply shortly to your email.',
    cfErr: 'Could not send message. Please check your details or email soporte@qualityvanguard.dev.',
  },
};

const esCache = {};
const esPhCache = {};
document.querySelectorAll('[data-i18n]').forEach((el) => { esCache[el.dataset.i18n] = el.textContent; });
document.querySelectorAll('[data-i18n-html]').forEach((el) => { esCache[el.dataset.i18nHtml] = el.innerHTML; });
document.querySelectorAll('[data-i18n-ph]').forEach((el) => { esPhCache[el.dataset.i18nPh] = el.getAttribute('placeholder') || ''; });

const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = (urlLang === 'en' || urlLang === 'es')
  ? urlLang
  : (localStorage.getItem('qv_lang') || 'es');
const toggleBtn = document.getElementById('lang-toggle');

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('qv_lang', lang);
  document.documentElement.lang = lang;
  if (toggleBtn) toggleBtn.textContent = lang === 'en' ? 'ES' : 'EN';
  const dict = lang === 'en' ? I18N.en : esCache;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (dict[k]) el.innerHTML = dict[k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const k = el.dataset.i18nPh;
    const val = lang === 'en' ? I18N.en[k] : esPhCache[k];
    if (val) el.setAttribute('placeholder', val);
  });
}

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => applyLang(currentLang === 'en' ? 'es' : 'en'));
}
if (currentLang === 'en') applyLang('en');

// Formulario de contacto -> Worker /public/contact (Resend)
(function initContactForm() {
  const form = document.getElementById('qv-contact-form');
  const submitBtn = document.getElementById('qv-contact-submit');
  const statusEl = document.getElementById('qv-contact-status');
  if (!form || !submitBtn || !statusEl) return;

  const showStatus = (msg, ok) => {
    statusEl.textContent = msg;
    statusEl.className = `form-status ${ok ? 'ok' : 'err'}`;
    statusEl.hidden = false;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const isEn = currentLang === 'en';
    const fd = new FormData(form);
    const payload = {
      nombre: String(fd.get('nombre') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      motivo: String(fd.get('motivo') || '').trim(),
      mensaje: String(fd.get('mensaje') || '').trim(),
      website: String(fd.get('website') || '').trim(),
      lang: currentLang,
    };

    if (payload.nombre.length < 2 || !payload.email.includes('@') || payload.mensaje.length < 10) {
      showStatus(isEn ? I18N.en.cfErr : 'Revisá tu nombre, email y que el mensaje tenga al menos 10 caracteres.', false);
      return;
    }

    const origLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = isEn ? I18N.en.cfSending : 'Enviando...';
    statusEl.hidden = true;

    try {
      const r = await fetch('https://mcp.qualityvanguard.dev/public/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) {
        showStatus(data.error || (isEn ? I18N.en.cfErr : 'No pudimos enviar el mensaje. Escribinos a soporte@qualityvanguard.dev.'), false);
        return;
      }
      form.reset();
      showStatus(isEn ? I18N.en.cfOk : '¡Mensaje enviado! Te respondemos a la brevedad en tu correo.', true);
    } catch {
      showStatus(isEn ? I18N.en.cfErr : 'Error de conexión. Escribinos a soporte@qualityvanguard.dev.', false);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origLabel;
    }
  });
})();

// Beacon anónimo de visitas
(function trackVisit() {
  const h = location.hostname;
  if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1') return;
  const payload = JSON.stringify({ site: 'qualityvanguard', path: location.pathname });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon('https://mcp.qualityvanguard.dev/public/visit', payload);
    else fetch('https://mcp.qualityvanguard.dev/public/visit', { method: 'POST', body: payload, keepalive: true }).catch(() => {});
  } catch {}
})();

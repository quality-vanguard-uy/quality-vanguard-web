const I18N = {
  en: {
    brandSub: 'QA Engineering',
    navServices: 'Services',
    navMethod: 'Methodology',
    navStack: 'Stack',
    navContact: 'Contact',
    navCta: 'Try Hilvanor →',
    heroEyebrow: 'Uruguay → Global · QA Automation & Quality Engineering',
    heroTitle: 'Software quality that is <em>measurable</em>, automated, and free of false greens.',
    heroLead: 'We architect E2E, API, and CI/CD test suites with Playwright, Cypress, and POM/DRY standards for engineering teams shipping fast without breaking production.',
    heroBtnProduct: 'Explore Hilvanor MCP →',
    heroBtnConsult: 'QA Consulting',
    m1: 'Balanced test pyramid with real ROI',
    m2: 'Automated Quality Gates on every PR',
    m3: '16 agents & 15 MCP tools in VS Code / Cursor',
    srvKicker: '01 · Professional Services',
    srvTitle: 'Quality engineering built to scale with your product',
    srvSub: 'We partner with startups, product teams, and software factories from test strategy to reliable automated suites running on every Pull Request.',
    s1Title: 'Test Automation',
    s1Desc: 'Maintainable frameworks from scratch or suite refactoring with Playwright, Cypress, and Selenium using Page Object Model (POM), fixtures, and DRY principles.',
    s2Title: 'E2E & API Contract Testing',
    s2Desc: 'End-to-end coverage of critical web/mobile flows and strict HTTP/JSON contract validation with Supertest, Vitest, PactumJS, and Zod/OpenAPI schemas.',
    s3Title: 'CI/CD Quality Gates',
    s3Desc: 'Automated tests, HTML/JUnit reports, and SARIF 2.1.0 security alerts wired into GitHub Actions, GitLab CI, and Azure DevOps with parallel execution.',
    s4Title: 'QA Consulting & AI Governance',
    s4Desc: 'Quality audits, flakiness elimination, business criticality matrices, and safe AI-assisted engineering with read-only review gates.',
    hilKicker: '02 · Flagship Product',
    hilTitle: 'Meet <em>Hilvanor</em>: checkpoint-driven engineering & QA governance',
    hilDesc: 'Our Remote MCP Server and CLI bringing Quality Vanguard discipline directly into VS Code, Cursor, Claude, and Antigravity. Zero invented assumptions, criticality-driven test plans, 3 read-only auditors in parallel, and a deterministic secret scanner.',
    hilLi1: '16 specialized agents and 15 MCP tools (EN / ES + multi-language).',
    hilLi2: 'Native IDE mode ($0 extra AI API key) or optional BYOK (Gemini, Claude, OpenAI) with zero per-seat markup.',
    hilLi3: 'Free 3-day trial with no credit card, plus Solo ($10), Team ($39), and Agency ($129) plans.',
    hilBtnDocs: 'Explore Hilvanor →',
    hilBtnTrial: 'Start Free Trial',
    metKicker: '03 · How We Work',
    metTitle: 'Less bureaucracy, real evidence on every release',
    mStep1T: 'Risk & Criticality Audit',
    mStep1D: 'We map your architecture and critical business journeys so automation protects revenue and stability first.',
    mStep2T: 'Clean Architecture',
    mStep2D: 'We propose 3 ranked technical options tailored to your stack and build a modular POM + DRY foundation.',
    mStep3T: 'CI/CD Integration',
    mStep3D: 'We wire the suite into your PR pipeline with parallel execution, crisp evidence, and clear merge gates.',
    mStep4T: 'Handover & Autonomy',
    mStep4D: 'We deliver living documentation, custom Agent Skills, and team enablement so you own your quality stack.',
    stkKicker: '04 · Tech Ecosystem',
    stkTitle: 'Technologies we run in production',
    ctaKicker: 'Let’s talk',
    ctaTitle: 'Ready to raise your release quality or adopt Hilvanor across your repos?',
    ctaDesc: 'Book a 20-minute technical demo on a real workflow from your product — no strings attached.',
    ctaBtn: 'Message on LinkedIn ↗',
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
    cfMsgPh: 'Tell us briefly about your project, stack, or question...',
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

let currentLang = localStorage.getItem('qv_lang') || (navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es');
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

// Menú mobile responsive (hamburger drawer)
(function initMobileNav() {
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!navToggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  navToggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();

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

(function trackVisit() {
  const h = location.hostname;
  if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1') return;
  const payload = JSON.stringify({ site: 'qualityvanguard', path: location.pathname });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon('https://mcp.qualityvanguard.dev/public/visit', payload);
    else fetch('https://mcp.qualityvanguard.dev/public/visit', { method: 'POST', body: payload, keepalive: true }).catch(() => {});
  } catch {}
})();

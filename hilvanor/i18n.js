// Bilingual ES / EN switcher for Hilvanor landing (auto-detects ?lang=, localStorage, or browser language)
(function initI18n() {
  const EN_NAV = {
    '#problema': 'Why it matters',
    '#flujo': 'Workflow',
    '#matriz': 'QA Matrix',
    '#auditores': 'Auditors',
    '#impacto': 'Impact',
    '#planes': 'Pricing',
    '#uso': 'Quick Start',
  };

  const EN_SELECTORS = [
    ['.eyebrow', '<span class="dot"></span> End-to-End AI SDLC · Analysis · Architecture · Jira · Dev · QA · Deploy'],
    ['.hero-copy h1', '<em>"Tests are green"</em> is a claim.<br>Hilvanor governs <span>your entire SDLC.</span>'],
    ['.hero-copy .lead', 'End-to-end engineering orchestration with <strong>human checkpoints</strong>: zero-assumption business analysis, architecture, <strong>Jira/Linear/GitHub/Azure</strong> planning, <strong>backend &amp; frontend</strong> development, automated QA, and <strong>deploy</strong> strategy. Before every commit, 3 <strong>read-only</strong> auditors inspect the real diff to block hallucinations, fake mocks, and security risks.'],
    ['.hero-actions .btn-primary', 'Connect in 60 seconds'],
    ['.hero-actions .btn-ghost', 'Explore QA criticality matrix'],
    ['.hero-meta > div:nth-child(1) span', 'commits without human approval'],
    ['.hero-meta > div:nth-child(2) span', 'read-only specialist auditors'],
    ['.hero-meta > div:nth-child(3) span', 'provider-agnostic (IDE native, Claude, Gemini, OpenAI)'],
    ['.t-tab[data-tab="analisis"]', '1. Analysis'],
    ['.t-tab[data-tab="reviewer"]', '2. Reviewer Gate'],
    ['.t-tab[data-tab="evidencia"]', '3. Evidence & Revert'],
    ['#btn-live-demo', '▶ PR Check Demo (5s)'],
    ['#btn-run-demo', '▶ Simulate real audit in 5s'],
    ['#btn-demo-trial', 'Try on your repo (Trial $0) →'],
    ['#ss-install-vscode', '⚡ Install in VS Code'],
    ['#ss-install-cursor', '⚡ Install in Cursor'],
    ['#ss-manual-hint', 'Or paste this manually into <code>.vscode/mcp.json</code>, Cursor, Claude Code, or Antigravity (no extra API key):'],

    ['#problema .kicker', '01 · The real problem'],
    ['#problema .section-head h2', 'AI does not break production by coding slowly.<br>It breaks production by coding fast without engineering gates.'],
    ['#problema .card:nth-child(1) h3', 'Hidden assumptions'],
    ['#problema .card:nth-child(1) p', 'When a ticket is ambiguous, standard coding assistants silently fill gaps by inventing business rules or dropping scope on their own.'],
    ['#problema .card:nth-child(2) h3', 'Diff hallucinations'],
    ['#problema .card:nth-child(2) p', 'Non-existent endpoints, mismatched JSON fields between Back and Front, invented SQL columns, or undeclared environment variables.'],
    ['#problema .card:nth-child(3) h3', 'Illusion of coverage'],
    ['#problema .card:nth-child(3) p', 'Green test suites that only assert mocks without exercising real logic, flaky E2E tests with hardcoded sleeps, or over-automated trivial flows.'],
    ['#problema .card:nth-child(4) h3', 'Zero traceability'],
    ['#problema .card:nth-child(4) p', 'Stakeholders left without visibility between what was requested, what was verified (Expected vs Observed), and how to safely roll back.'],

    ['#flujo .kicker', '02 · Workflow architecture'],
    ['#flujo .section-head h2', 'From an ambiguous requirement to an auditable PR with real evidence'],
    ['#flujo .section-sub', 'Supports 4 execution lanes (<code>full</code>, <code>quick</code>, <code>hotfix</code>, and <code>bug</code>), adapting rigor to each change’s risk.'],
    ['#flujo .pipe-step:nth-child(1) .pipe-tag', 'Triage · Optional / Bug lane'],
    ['#flujo .pipe-step:nth-child(1) h3', 'Read-only diagnosis'],
    ['#flujo .pipe-step:nth-child(1) p', 'Classifies failures into <code>bug_producto</code>, <code>test_fragil</code>, <code>ambiente_datos</code>, or <code>regresion_contrato</code> and defines the regression test before touching code.'],
    ['#flujo .pipe-step:nth-child(2) .pipe-tag', 'Human Gate 1 · Product / Business'],
    ['#flujo .pipe-step:nth-child(2) h3', 'Zero-assumption analysis'],
    ['#flujo .pipe-step:nth-child(2) p', 'Flags every missing rule as <code>[PENDIENTE: P#]</code>, separates <strong>Business</strong> vs <strong>Engineering</strong> questions, marks blockers, and enforces explicit fallback behavior.'],
    ['#flujo .pipe-step:nth-child(3) .pipe-tag', 'Human Gate 2 · Architecture & QA'],
    ['#flujo .pipe-step:nth-child(3) h3', 'Checkpoint Plan + QA Matrix'],
    ['#flujo .pipe-step:nth-child(3) p', 'Generates <code>PLAN.md</code> and <code>PROGRESS.md</code> with explicit API/JSON contracts and a Criticality Matrix deciding <code>unit</code>, <code>api-test</code>, <code>e2e</code>, or <code>manual</code>.'],
    ['#flujo .pipe-step:nth-child(4) .pipe-tag', 'Controlled execution'],
    ['#flujo .pipe-step:nth-child(4) h3', 'Materialize per Checkpoint'],
    ['#flujo .pipe-step:nth-child(4) p', 'Implements one checkpoint at a time, runs real verification suites per repo, and logs every attempt, failure, fix, and raw output in <code>EVIDENCIA.md</code>.'],
    ['#flujo .pipe-step:nth-child(5) .pipe-tag', 'Quality Gate · Read-Only Mode'],
    ['#flujo .pipe-step:nth-child(5) h3', '3 Auditors before commit'],
    ['#flujo .pipe-step:nth-child(5) p', '<code>auditor-tests</code>, <code>revisor-checkpoint</code>, and <code>revisor-seguridad</code> audit the real diff plus a deterministic secret scanner. Any <code>critical</code>/<code>high</code> finding blocks automatically.'],
    ['#flujo .pipe-step:nth-child(6) .pipe-tag', 'Human Gate 3 · Commit & Delivery'],
    ['#flujo .pipe-step:nth-child(6) h3', 'Approval, Rollback & PR'],
    ['#flujo .pipe-step:nth-child(6) p', 'Human approves the checkpoint, commits with clean Conventional Commits, records full SHA for <code>git revert</code>, and generates <code>PR.md</code> + executive report.'],
    ['#fullstack-sdlc .kicker', 'Full-Stack SDLC Coverage'],
    ['#fullstack-sdlc .section-head h3', 'Far more than QA: architecture, Back/Front dev, databases, Docker &amp; Deploy'],
    ['#fullstack-sdlc .card:nth-child(1) h3', 'Backend &amp; APIs'],
    ['#fullstack-sdlc .card:nth-child(1) p', 'Proposes layered architecture and DRY patterns (<code>hv_proponer_arquitectura</code>), builds typed endpoints, and enforces real HTTP/JSON contracts across services.'],
    ['#fullstack-sdlc .card:nth-child(2) h3', 'Frontend &amp; UI Contracts'],
    ['#fullstack-sdlc .card:nth-child(2) p', 'Keeps UI views aligned with real backend contracts, prevents duplicated business logic, and orchestrates cross-repo <code>back</code> + <code>front</code> healthcheck verification.'],
    ['#fullstack-sdlc .card:nth-child(3) h3', 'Databases &amp; Schemas'],
    ['#fullstack-sdlc .card:nth-child(3) p', 'Designs engines, data models, and migrations (PostgreSQL, MySQL, SQLite, Prisma/ORM) while blocking hallucinated SQL columns or undeclared env vars.'],
    ['#fullstack-sdlc .card:nth-child(4) h3', 'Docker, Jira &amp; Deploy'],
    ['#fullstack-sdlc .card:nth-child(4) p', 'Publishes tasks to <strong>Jira, Linear, GitHub, or Azure DevOps</strong>, audits <code>Dockerfile</code>/skills, and plans CI/CD, env vars, runnable smoke checks, and code/data rollback with human gates (<code>hv_proponer_deploy</code>).'],

    ['#matriz .kicker', '03 · Senior QA criteria'],
    ['#matriz .section-head h2', 'Not everything should be automated. Critical flows are non-negotiable.'],
    ['#matriz .section-sub', 'Hilvanor classifies every acceptance criterion on two objective axes before choosing which automated test suite to build.'],
    ['#matriz .matrix-signals h3', '4 objective signals of a CRITICAL flow'],
    ['#matriz .matrix-signals li:nth-child(1)', '<strong>Financial / transactional impact:</strong> payments, installments, pricing, discounts, billing, or balances.'],
    ['#matriz .matrix-signals li:nth-child(2)', '<strong>Security, access &amp; compliance:</strong> authentication, roles/permissions, PII, or regulatory rules.'],
    ['#matriz .matrix-signals li:nth-child(3)', '<strong>Data &amp; contract integrity:</strong> irreversible state transitions or shared APIs across services.'],
    ['#matriz .matrix-signals li:nth-child(4)', '<strong>Core Journey:</strong> the primary workflow without which users cannot operate the product.'],
    ['#matriz .callout', '<strong>Cross-check:</strong> the read-only plan reviewer rejects both downgrading critical flows to skip tests and building brittle UI E2E tests for cosmetic tweaks or external gates (CAPTCHA, SMS, biometrics).'],
    ['#matriz .matrix-table thead th:nth-child(1)', 'Criticality'],
    ['#matriz .matrix-table thead th:nth-child(2)', 'Automatable'],
    ['#matriz .matrix-table thead th:nth-child(3)', 'Required Hilvanor Suite'],

    ['#auditores .kicker', '04 · Separation of duties'],
    ['#auditores .section-head h2', 'Read-only auditors: they never patch, never implement, never commit'],
    ['#auditores .section-sub', 'Configured for maximum reasoning depth to audit code and tests without author bias.'],

    ['#impacto .kicker', '05 · Engineering impact'],
    ['#impacto .section-head h2', 'What changes for product teams, QA leads, and software factories'],
    ['#impacto .impact-item:nth-child(1) h3', 'Less rework before writing code'],
    ['#impacto .impact-item:nth-child(1) p', 'Ambiguities surface at Gate 1 (split between Business and Engineering) instead of blowing up in staging or during a client demo.'],
    ['#impacto .impact-item:nth-child(2) h3', 'Automated suites with real ROI'],
    ['#impacto .impact-item:nth-child(2) p', 'Instead of bloating CI with slow, flaky tests, <code>api-test</code> and <code>e2e</code> coverage is invested strictly where business risk justifies it.'],
    ['#impacto .impact-item:nth-child(3) h3', 'Cross-repo verification &amp; SARIF 2.1.0 CI'],
    ['#impacto .impact-item:nth-child(3) p', 'Boots <code>back</code> + <code>front</code> with HTTP healthchecks before E2E and tears down cleanly. In GitHub Actions, <code>hv pr-check</code> audits PRs and exports <strong>SARIF 2.1.0</strong> to Code Scanning.'],
    ['#impacto .impact-item:nth-child(4) h3', 'Executive transparency &amp; cost control'],
    ['#impacto .impact-item:nth-child(4) p', 'Integrates with <strong>Jira, Linear, GitHub Issues, and Azure DevOps</strong>. Delivers full traceability (<em>Criterion -&gt; Evidence -&gt; Rollback</em>) and real token/USD tracking.'],

    ['#uso .kicker', '06 · Quick Start'],
    ['#uso .section-head h2', 'Connect Hilvanor in 60 seconds — no external AI API key needed'],
    ['#uso .section-sub', '<strong>Zero extra AI API key required:</strong> with just your <code>X-QV-License-Key</code>, Hilvanor runs directly on the IDE subscription you already use in <strong>Antigravity (agy), Claude Code, Cursor, or VS Code</strong>. Optional BYOK (<code>X-LLM-Key</code>) is available for CI/CD.'],
    ['#uso .scan-copy .pill', 'No AI API Key · Uses your IDE subscription'],
    ['#uso .scan-copy h3', 'See it in action: smart repo scanning with <code>hv_contexto</code>'],
    ['#uso .scan-lead', 'When you call <code>hv_contexto</code> in your IDE, Hilvanor asks 2 quick questions before spending quota and automatically scales to your codebase size:'],
    ['#uso .tools-ref-title', '3 · Catalog of all 15 MCP tools: what each does &amp; real examples'],
    ['#uso .tools-ref-sub', 'Once connected in VS Code, Cursor, Claude Code, or <code>agy</code>, ask your assistant to run any of these tools in English or Spanish:'],
    ['#uso .tools-table thead th:nth-child(1)', 'Tool / Command'],
    ['#uso .tools-table thead th:nth-child(2)', 'What it does'],
    ['#uso .tools-table thead th:nth-child(3)', 'Example prompt'],

    ['#planes .kicker', '07 · Simple Pricing (unlimited seats)'],
    ['#planes .section-head h2', 'Start free for 3 days — scale with unlimited developers'],
    ['#planes .section-sub', 'Works directly inside your IDE chat with <strong>$0 extra AI API cost</strong>, or with optional <strong>BYOK</strong> (Gemini, Claude, OpenAI) for CI/CD. Your keys are never stored and there are zero per-seat fees.'],
    ['#planes .price-card:nth-child(1) .price-badge', '3 days free'],
    ['#planes .price-card:nth-child(1) .price-amount span', '/ 3 days'],
    ['#planes .price-card:nth-child(1) .price-desc', 'Test the full checkpoint &amp; auditor workflow on a real repo — no credit card required.'],
    ['#planes .price-card:nth-child(1) .price-list li:nth-child(1)', '10 executions / day'],
    ['#planes .price-card:nth-child(1) .price-list li:nth-child(2)', 'Up to 25 total executions'],
    ['#planes .price-card:nth-child(1) .price-list li:nth-child(3)', 'All 15 MCP tools + 16 agents (EN / ES / PT)'],
    ['#planes .price-card:nth-child(1) .price-list li:nth-child(4)', 'Upgrade anytime keeping the same <code>QV_LICENSE_KEY</code>'],
    ['#planes .price-card:nth-child(1) .price-btn', 'Start Free Trial →'],

    ['#planes .price-card:nth-child(2) .price-badge', 'Individual'],
    ['#planes .price-card:nth-child(2) .price-amount span', '/ mo'],
    ['#planes .price-card:nth-child(2) .price-desc', 'Ideal for QA Leads, freelancers, and independent software engineers.'],
    ['#planes .price-card:nth-child(2) .price-list li:nth-child(1)', '<strong>35</strong> executions / day · 500 / mo'],
    ['#planes .price-card:nth-child(2) .price-list li:nth-child(2)', 'IDE-native ($0 API) or optional BYOK'],
    ['#planes .price-card:nth-child(2) .price-list li:nth-child(3)', '3 read-only auditors + deterministic secret guard'],
    ['#planes .price-card:nth-child(2) .price-list li:nth-child(4)', '5-day grace period on payment retries'],
    ['#planes .price-card:nth-child(2) .price-btn', 'Choose Solo →'],

    ['#planes .price-card:nth-child(3) .price-badge', 'Most popular · 2–5 people'],
    ['#planes .price-card:nth-child(3) .price-amount span', '/ mo'],
    ['#planes .price-card:nth-child(3) .price-desc', 'Ideal for 2–5 person product, dev, and QA teams with zero per-seat fees.'],
    ['#planes .price-card:nth-child(3) .price-list li:nth-child(1)', '<strong>120</strong> executions / day · 2,000 / mo'],
    ['#planes .price-card:nth-child(3) .price-list li:nth-child(2)', '<strong>No per-seat fees</strong> · unlimited repos'],
    ['#planes .price-card:nth-child(3) .price-list li:nth-child(3)', 'Automated PR Check + SARIF 2.1.0 in GitHub'],
    ['#planes .price-card:nth-child(3) .price-list li:nth-child(4)', '5-day grace period &amp; 1-click portal'],
    ['#planes .price-card:nth-child(3) .price-btn', 'Choose Team →'],

    ['#planes .price-card:nth-child(4) .price-badge', '6–15 people · Multi-client'],
    ['#planes .price-card:nth-child(4) .price-amount span', '/ mo'],
    ['#planes .price-card:nth-child(4) .price-desc', 'Ideal for 6–15 person teams or software factories running multiple clients in parallel.'],
    ['#planes .price-card:nth-child(4) .price-list li:nth-child(1)', '<strong>350</strong> executions / day · 6,000 / mo'],
    ['#planes .price-card:nth-child(4) .price-list li:nth-child(2)', '<strong>Ideal for 6–15 people</strong> (20+ → custom Enterprise)'],
    ['#planes .price-card:nth-child(4) .price-list li:nth-child(3)', 'Trackers: Jira, Linear, GitHub &amp; Azure DevOps'],
    ['#planes .price-card:nth-child(4) .price-list li:nth-child(4)', 'Priority support &amp; custom QA governance rules'],
    ['#planes .price-card:nth-child(4) .price-btn', 'Activate Agency →'],

    ['#ss-kicker', 'Hilvanor Self-Service'],
    ['#ss-name-wrap span', 'Name or team'],
    ['#ss-email', null],
    ['#ss-lang-wrap span', 'Preferred MCP language'],
    ['#ss-key-wrap span', 'Existing QV_LICENSE_KEY (optional, for upgrade)'],
    ['#ss-copy-key', 'Copy key'],
    ['#ss-copy-snippet', 'Copy MCP config'],
  ];

  const originals = new Map();
  let currentLang = 'es';

  function remember(el) {
    if (el && !originals.has(el)) originals.set(el, el.innerHTML);
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    window.__hvLang = currentLang;
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('hv_site_lang', currentLang); } catch { /* ignore */ }

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === 'en' ? 'ES' : 'EN';
      toggleBtn.title = currentLang === 'en' ? 'Cambiar a Español' : 'Switch to English';
    }

    document.title = currentLang === 'en'
      ? 'Hilvanor — End-to-End AI SDLC MCP (Analysis, Architecture, Jira, Dev, QA & Deploy) | Quality Vanguard'
      : 'Hilvanor — Orquestador End-to-End de Ingeniería con IA (Análisis, Arquitectura, Jira, Dev, QA y Deploy) | Quality Vanguard';

    document.querySelectorAll('.nav a').forEach((a) => {
      remember(a);
      if (a.dataset.plan === 'recover') {
        a.innerHTML = currentLang === 'en' ? 'Recover key' : originals.get(a);
      } else {
        const href = a.getAttribute('href');
        if (href && EN_NAV[href]) {
          a.innerHTML = currentLang === 'en' ? EN_NAV[href] : originals.get(a);
        }
      }
    });

    const recoverP = document.querySelector('#planes p:last-of-type');
    if (recoverP && recoverP.querySelector('[data-plan="recover"]')) {
      remember(recoverP);
      if (currentLang === 'en') {
        recoverP.innerHTML = 'Already have a plan or trial and lost your <code>QV_LICENSE_KEY</code>? <button type="button" class="js-plan-trigger" data-plan="recover" style="background:none;border:none;color:var(--amber,#f59e0b);font-weight:600;cursor:pointer;text-decoration:underline;padding:0;margin-left:0.25rem;">Recover by email →</button>';
        const btn = recoverP.querySelector('[data-plan="recover"]');
        if (btn && typeof window.__hvOpenModal === 'function') {
          btn.addEventListener('click', () => window.__hvOpenModal('recover'));
        }
      } else {
        recoverP.innerHTML = originals.get(recoverP);
        const btn = recoverP.querySelector('[data-plan="recover"]');
        if (btn && typeof window.__hvOpenModal === 'function') {
          btn.addEventListener('click', () => window.__hvOpenModal('recover'));
        }
      }
    }

    EN_SELECTORS.forEach(([sel, enHtml]) => {
      if (enHtml === null) return;
      const el = document.querySelector(sel);
      if (!el) return;
      remember(el);
      el.innerHTML = currentLang === 'en' ? enHtml : originals.get(el);
    });

    const ssLang = document.getElementById('ss-lang');
    if (ssLang && (ssLang.value === 'es' || ssLang.value === 'en')) {
      ssLang.value = currentLang;
    }

    const emailLabelSpan = document.querySelector('#ss-email')?.previousElementSibling;
    if (emailLabelSpan) {
      remember(emailLabelSpan);
      emailLabelSpan.innerHTML = currentLang === 'en' ? 'Work or personal email' : originals.get(emailLabelSpan);
    }
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'es') return q;
    try {
      const saved = localStorage.getItem('hv_site_lang');
      if (saved === 'en' || saved === 'es') return saved;
    } catch { /* ignore */ }
    const navLang = (navigator.language || 'es').toLowerCase();
    return navLang.startsWith('es') ? 'es' : 'en';
  }

  const toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => applyLang(currentLang === 'en' ? 'es' : 'en'));
  }

  const initial = detectInitialLang();
  if (initial === 'en') applyLang('en');
  else {
    window.__hvLang = 'es';
    if (toggleBtn) toggleBtn.textContent = 'EN';
  }
})();

// Selector bilingüe ES / EN para Hilvanor
(function initI18n() {
  const EN = {
    navFlow: 'Workflow',
    navMatrix: 'QA Matrix',
    navAuditors: 'Auditors',
    navUsage: 'Quick Start',
    navPlans: 'Pricing',
    navRecover: 'Recover key',
    navFlowM: 'Workflow',
    navMatrixM: 'QA Matrix',
    navAuditorsM: 'Auditors',
    navUsageM: 'Quick Start',
    navPlansM: 'Pricing',
    navRecoverM: 'Recover license',
    heroEyebrow: 'End-to-end AI SDLC · 15 tools · 16 agents',
    heroTitle: '<em>“Tests are green”</em> is a claim.',
    heroSub: 'Hilvanor governs <strong style="color:var(--primary)">your entire SDLC</strong>.',
    heroLead: 'End-to-end orchestration with <strong>human checkpoints</strong>: zero-assumption analysis, architecture, Jira/Linear/GitHub/Azure tasks, back &amp; front development, QA, and deploy. Before every commit, <strong>3 read-only auditors</strong> inspect the real diff.',
    heroCta1: 'Start 3-day free trial',
    heroCta2: 'See workflow',
    heroFine: 'No credit card · Works in VS Code, Cursor, Claude & Antigravity',
    audTitle: 'Auditors · read-only',
    aud1Sub: 'no tautological mocks or sleeps',
    aud2Sub: 'diff vs. PLAN.md & real repo',
    aud3Sub: 'secrets, injection, PII',
    audOk1: 'APPROVED',
    audWarn: '1 WARNING',
    audOk2: 'APPROVED',
    m1: 'commits without human approval',
    m2: 'read-only specialist auditors',
    m3: 'provider-agnostic: Claude, Gemini, OpenAI, CLI',
    probKicker: '01 · The real problem',
    probTitle: 'AI does not break production by coding slowly.',
    probSub: 'It breaks production by coding fast without engineering controls.',
    p1T: 'Hidden assumptions',
    p1D: 'Faced with an ambiguous ticket, it fills gaps by inventing business rules.',
    p2T: 'Diff hallucinations',
    p2D: 'Non-existent endpoints, mismatched JSON, invented SQL columns.',
    p3T: 'Illusion of coverage',
    p3D: 'Green suites asserting only mocks, or brittle E2E tests with sleeps.',
    p4T: 'Zero traceability',
    p4D: 'No clear evidence of what was asked, what was tested, and how to revert.',
    flowKicker: '02 · Workflow architecture',
    flowTitle: 'From an ambiguous requirement to an auditable PR with real evidence.',
    flowSub: '4 execution lanes — <code>full</code>, <code>quick</code>, <code>hotfix</code>, and <code>bug</code> — adapt rigor to each change’s risk.',
    st1: 'Diagnosis',
    st2: 'Analysis',
    st3: 'Plan + QA Matrix',
    st4: 'Execution',
    st5: '3 Auditors',
    st6: 'Commit & PR',
    pn1T: 'Read-only diagnosis.',
    pn1D: 'Classifies failures into <code>bug_producto</code>, <code>test_fragil</code>, <code>ambiente_datos</code>, or <code>regresion_contrato</code> and defines the regression test before touching code.',
    pn2T: 'Zero-assumption analysis.',
    pn2D: 'Flags every missing rule as <code>[PENDIENTE: P#]</code>, separates Business vs. Engineering questions, marks blockers, and requires default branches.',
    pn3T: 'Checkpoint planning.',
    pn3D: 'Generates <code>PLAN.md</code> and <code>PROGRESS.md</code> with explicit API/JSON contracts and a criticality matrix deciding unit, api-test, e2e, or manual.',
    pn4T: 'One checkpoint at a time.',
    pn4D: 'Implements reading real repo files, runs verification suites per service, and logs raw output in <code>PROGRESS.md</code> and <code>EVIDENCIA.md</code>.',
    pn5T: 'Three auditors before commit.',
    pn5D: '<code>auditor-tests</code>, <code>revisor-checkpoint</code>, and <code>revisor-seguridad</code> audit the real diff plus deterministic secret guard. Critical/high findings block automatically.',
    pn6T: 'Approval, rollback & PR.',
    pn6D: 'Human approves, commits cleanly with Conventional Commits, stores full SHA for <code>git revert</code>, and generates <code>PR.md</code> + <code>reporte.md</code>.',
    covKicker: 'Full-stack SDLC coverage',
    covTitle: 'Far more than QA.',
    cov1T: 'Backend & APIs',
    cov1D: 'Layered DRY architecture, typed endpoints, and verified HTTP/JSON contracts across services.',
    cov2T: 'Frontend & UI contracts',
    cov2D: 'Views aligned with backend contracts, zero duplicated business logic, and cross-repo healthchecks.',
    cov3T: 'Data & schemas',
    cov3D: 'Engines, modeling, and migrations (Postgres, MySQL, SQLite, Prisma). Blocks invented columns and env vars.',
    cov4T: 'Docker, Jira & deploy',
    cov4D: 'Tasks in Jira, Linear, GitHub, or Azure; CI/CD plan, smoke checks, and rollback with human gate.',
    matKicker: '03 · Senior QA criteria',
    matTitle: 'Not everything is automatable. Critical flows are non-negotiable.',
    matSub: 'Hilvanor classifies every acceptance criterion before deciding which suite to build. Critical signals: financial impact, security/compliance, data integrity, and core journey.',
    th1: 'Criticality',
    th2: 'Automatable',
    th3: 'Required Hilvanor Suite',
    plCrit1: 'Critical',
    plCrit2: 'Critical',
    plCrit3: 'Critical',
    plMed: 'Medium',
    plLow: 'Low',
    plYes1: 'Yes',
    plYes2: 'Yes',
    plPart: 'Partial',
    plAny: 'Any',
    tb1: '<b>Mandatory:</b> <code>unit</code> + <code>api-test</code> (contract &amp; negatives) + <code>e2e</code> (happy path)',
    tb2: '<code>unit</code> + <code>api-test</code> at own boundary + documented <code>manual</code> case',
    tb3: '<b>No brittle E2E.</b> Mandatory <code>manual</code> verification with explicit evidence',
    tb4: '<code>unit</code> + <code>api-test</code> if HTTP contract exists; no E2E unless purely visual',
    tb5: '<code>unit</code> if logic exists, or <code>manual</code> with justification',
    revKicker: '04 · Separation of duties',
    revTitle: 'Auditors that never patch, never implement, never commit.',
    revSub: 'Powered by maximum reasoning models to audit without author bias.',
    rv1S: 'Stage · Analysis',
    rv1T: 'Analysis Reviewer',
    rv1D: 'Blocks vague criteria missing <code>[PENDIENTE]</code>, invented assumptions, and unilateral scope cuts.',
    rv2S: 'Stage · Plan',
    rv2T: 'Plan Reviewer',
    rv2D: 'Validates the test matrix, cross-repo contract coherence, and real files in <code>git ls-files</code>.',
    rv3T: 'Test Auditor',
    rv3D: 'Detects tautological mock tests, missing negative cases, <code>waitForTimeout</code>, brittle selectors, and <code>.skip</code>.',
    rv4T: 'Checkpoint Reviewer',
    rv4D: 'Cross-checks the full diff against <code>PLAN.md</code> and the real repo to block unbacked symbols.',
    rv5T: 'Security Reviewer',
    rv5D: 'Hardcoded secrets, SQL/command injection, XSS, and PII leaks in logs or responses.',
    rv6S: 'Diagnosis',
    rv6T: 'Triage Specialist',
    rv6D: 'Classifies failures before opening any fix.',
    useKicker: '05 · Quick start',
    useTitle: 'Connect in 60 seconds.',
    useSub: 'Zero extra API key in your IDE, or bring your own key (BYOK: Gemini, Anthropic, or OpenAI). Encrypted in transit and never stored.',
    useH1: '1 · No API key (recommended) · VS Code / Cursor / Antigravity',
    useH2: '2 · Claude Code or BYOK (CI/CD in GitHub Actions)',
    useGhHint: '🤖 <strong>Official GitHub Action on every PR:</strong> install from <a href="https://github.com/marketplace/actions/hilvanor-ai-pr-check-qa-security-sarif" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline"><strong>GitHub Marketplace (Hilvanor AI PR Check)</strong> ↗</a> to post 3-auditor tables and upload <strong>SARIF 2.1.0</strong> to GitHub Code Scanning (or use the <a href="https://github.com/quality-vanguard-uy/hilvanor-docs/blob/main/examples/hilvanor-pr-check.yml" target="_blank" rel="noopener noreferrer" style="color:var(--on-muted);text-decoration:underline">manual workflow</a>).',
    plnKicker: '06 · Simple pricing',
    plnTitle: 'Unlimited team seats.',
    plnSub: 'Run natively in your IDE chat at <strong style="color:var(--on-surface)">$0 extra AI API key</strong>, or use optional BYOK for automated CI/CD in GitHub Actions.',
    prDays: ' · 3 days',
    prMo1: '/mo',
    prMo2: '/mo',
    prMo3: '/mo',
    tr1: 'No credit card · instant key',
    tr2: '20 executions/day · 40 total',
    tr3: '15 MCP tools + 16 agents',
    tr4: '3 read-only auditors + SARIF',
    trBtn: 'Start Free Trial →',
    so1: '50 executions/day · 750/mo',
    so2: 'IDE-native ($0 API) or BYOK',
    so3: '3 auditors + secret scanner',
    so4: '5-day billing grace period',
    soBtn: 'Start Solo →',
    tmRib: 'MOST POPULAR',
    tm1: '300 executions/day · 5,000/mo',
    tm2: 'No per-seat fee · unlimited repos',
    tm3: 'GitHub Action on every PR + SARIF',
    tm4: 'Ideal for squads of 2 to 5',
    tmBtn: 'Choose Team →',
    ag1: '1,000 executions/day · 18,000/mo',
    ag2: 'Agencies & software factories (6–15+)',
    ag3: 'Jira, Linear, GitHub & Azure DevOps',
    ag4: 'Multi-client & priority support',
    agBtn: 'Activate Agency →',
    recPrompt: 'Lost your <code>QV_LICENSE_KEY</code>?',
    recBtn: 'Recover via email →',
    finTitle: 'Give your next PR three pairs of eyes.',
    finSub: 'Try Hilvanor free for 3 days, no credit card, on a real workflow in your repo.',
    finBtn: 'Start Free Trial',
    ssNameLbl: 'Name or team',
    ssEmailLbl: 'Work or personal email',
    ssLangLbl: 'Preferred MCP language',
    ssKeyLbl: 'Existing QV_LICENSE_KEY (optional, for upgrade)',
    ssVsCode: '⚡ Install in VS Code',
    ssCursor: '⚡ Install in Cursor',
    ssHint: 'Or paste manually into <code>.vscode/mcp.json</code>, Cursor, Claude Code, or Antigravity (no extra API key):',
    ssCopyCfg: 'Copy MCP configuration',
  };

  const esText = {};
  const esHtml = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => { esText[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { esHtml[el.dataset.i18nHtml] = el.innerHTML; });

  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let lang = (urlLang === 'en' || urlLang === 'es')
    ? urlLang
    : (localStorage.getItem('hv_lang') || 'es');
  const btn = document.getElementById('lang-toggle');

  function apply(next) {
    lang = next;
    window.__hvLang = next;
    localStorage.setItem('hv_lang', next);
    document.documentElement.lang = next;
    if (btn) btn.textContent = next === 'en' ? 'ES' : 'EN';
    document.querySelectorAll('.copy-btn').forEach((b) => { b.textContent = next === 'en' ? 'Copy' : 'Copiar'; });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      const val = next === 'en' ? EN[k] : esText[k];
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      const val = next === 'en' ? EN[k] : esHtml[k];
      if (val) el.innerHTML = val;
    });
  }

  if (btn) btn.addEventListener('click', () => apply(lang === 'en' ? 'es' : 'en'));
  window.__hvLang = lang;
  if (lang === 'en') apply('en');
})();

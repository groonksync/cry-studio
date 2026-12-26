/* ============================================================
   CRY STUDIO — Motor Sincronizado Hero (MacBook ↔ iPhone)
   + Demos Fieles a Finanzas (CapitalPro) y Suscripciones (NubePass)
   100% Datos Ficticios
   ============================================================ */
(() => {
  const WA_PHONE = '59169109766';
  const waUrl = (msg) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const fmtBs = (num, masked = false) => {
    if (masked) return 'Bs. •••••';
    const n = Number(num) || 0;
    return `Bs. ${n.toLocaleString('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const fmtBs2 = (num, masked = false) => {
    if (masked) return 'Bs. •••••';
    const n = Number(num) || 0;
    return `Bs. ${n.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const initials = (name) =>
    name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

  const IC = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="8.01" y1="12" y2="12"/><line x1="12" x2="12.01" y1="12" y2="12"/><line x1="16" x2="16.01" y1="12" y2="12"/><line x1="8" x2="8.01" y1="16" y2="16"/><line x1="12" x2="12.01" y1="16" y2="16"/><line x1="16" x2="16.01" y1="16" y2="16"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.87-9.92 9.87Z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
  };

  /* ============================================================
     1. ANIMACIÓN SINCRONIZADA MACBOOK ↔ IPHONE (CAPITALPRO FINANZAS REAL)
     ============================================================ */
  const HERO_SCENARIOS = [
    {
      app: 'CapitalPro',
      module: 'Cartera Comercial',
      task: 'Registrando cobro de cuota',
      amount: 'Bs. 3.720',
      totalBefore: 'Bs. 24.680',
      totalAfter: 'Bs. 28.400',
      capital: 'Bs. 118.500',
      client: 'Jorge Benítez · Cuota #6',
      phoneSub: 'Jorge Benítez · #RC-885',
      phoneFoot: 'Recibo PDF verificado'
    },
    {
      app: 'CapitalPro',
      module: 'Cartera Comercial',
      task: 'Aprobando nuevo préstamo',
      amount: 'Bs. 24.500',
      totalBefore: 'Bs. 28.400',
      totalAfter: 'Bs. 28.400',
      capital: 'Bs. 143.000',
      client: 'Inversiones Andina · 12 cuotas',
      phoneSub: 'Cronograma 12 cuotas',
      phoneFoot: 'Contrato sincronizado'
    },
    {
      app: 'CapitalPro',
      module: 'Cartera Comercial',
      task: 'Liquidando interés mensual',
      amount: 'Bs. 1.950',
      totalBefore: 'Bs. 28.400',
      totalAfter: 'Bs. 30.350',
      capital: 'Bs. 143.000',
      client: 'Clínica Sur SRL · Cuota #4',
      phoneSub: 'Clínica Sur · #RC-886',
      phoneFoot: 'Saldo actualizado en vivo'
    }
  ];

  let heroIdx = 0;
  let heroTimers = [];
  let heroVisible = true;

  function clearHeroTimers() {
    heroTimers.forEach((t) => clearTimeout(t));
    heroTimers = [];
  }

  function runHeroCycle() {
    if (!heroVisible) return;
    clearHeroTimers();
    const sc = HERO_SCENARIOS[heroIdx % HERO_SCENARIOS.length];
    heroIdx += 1;

    const macApp = document.getElementById('sdMacApp');
    const macMod = document.getElementById('sdMacModule');
    const macState = document.getElementById('sdMacState');
    const macTask = document.getElementById('sdMacTaskLabel');
    const macAmt = document.getElementById('sdMacAmount');
    const macTotal = document.getElementById('sdMacTotal');
    const macCap = document.getElementById('sdMacCapital');
    const macCli = document.getElementById('sdMacClient');
    const macStep = document.getElementById('sdMacStepText');
    const macPct = document.getElementById('sdMacPct');
    const macFill = document.getElementById('sdMacFill');
    const s1 = document.getElementById('sdMacS1');
    const s2 = document.getElementById('sdMacS2');
    const s3 = document.getElementById('sdMacS3');
    const beam = document.getElementById('sdSyncBeam');
    const phone = document.getElementById('sdHeroPhone');
    const phApp = document.getElementById('sdPhoneApp');
    const phState = document.getElementById('sdPhoneState');
    const phAmt = document.getElementById('sdPhoneAmount');
    const phTotal = document.getElementById('sdPhoneTotal');
    const phSub = document.getElementById('sdPhoneSub');
    const phFoot = document.getElementById('sdPhoneFoot');

    if (!macFill || !phone) return;

    // Fase 0: Preparar operación en MacBook (CapitalPro Finanzas), iPhone en espera
    if (macApp) macApp.textContent = sc.app;
    if (macMod) macMod.textContent = sc.module;
    if (macState) { macState.textContent = 'Ejecutando'; macState.classList.remove('is-done'); }
    if (macTask) macTask.textContent = sc.task;
    if (macAmt) macAmt.textContent = sc.amount;
    if (macTotal) macTotal.textContent = sc.totalBefore;
    if (macCap) macCap.textContent = sc.capital;
    if (macCli) macCli.textContent = sc.client;
    if (macStep) macStep.textContent = 'Validando datos…';
    if (macPct) macPct.textContent = '18%';
    macFill.style.width = '18%';
    [s1, s2, s3].forEach((x) => x && x.classList.remove('is-done'));
    if (beam) beam.classList.remove('is-sending');
    phone.classList.remove('is-verified');
    if (phApp) phApp.textContent = sc.app;
    if (phState) phState.textContent = 'Recibiendo…';
    if (phAmt) phAmt.textContent = sc.amount;
    if (phTotal) phTotal.textContent = sc.totalBefore;
    if (phSub) phSub.textContent = sc.phoneSub;
    if (phFoot) phFoot.textContent = 'Esperando confirmación';

    // Fase 1 (550ms): Paso 1 completo
    heroTimers.push(setTimeout(() => {
      if (s1) s1.classList.add('is-done');
      if (macStep) macStep.textContent = 'Generando comprobante…';
      if (macPct) macPct.textContent = '56%';
      macFill.style.width = '56%';
    }, 550));

    // Fase 2 (1150ms): Paso 2 completo + disparo del haz hacia el iPhone
    heroTimers.push(setTimeout(() => {
      if (s2) s2.classList.add('is-done');
      if (macStep) macStep.textContent = 'Sincronizando con móvil…';
      if (macPct) macPct.textContent = '88%';
      macFill.style.width = '88%';
      if (beam) {
        beam.classList.remove('is-sending');
        void beam.offsetWidth;
        beam.classList.add('is-sending');
      }
    }, 1150));

    // Fase 3 (1700ms): 100% ejecutado en MacBook + Verificación instantánea en iPhone
    heroTimers.push(setTimeout(() => {
      if (s3) s3.classList.add('is-done');
      if (macStep) macStep.textContent = 'Completado y sincronizado';
      if (macPct) macPct.textContent = '100%';
      macFill.style.width = '100%';
      if (macTotal) macTotal.textContent = sc.totalAfter;
      if (macState) { macState.textContent = 'Completado'; macState.classList.add('is-done'); }

      phone.classList.add('is-verified');
      if (phState) phState.textContent = 'Verificado';
      if (phTotal) phTotal.textContent = sc.totalAfter;
      if (phFoot) phFoot.textContent = sc.phoneFoot;
    }, 1700));

    // Siguiente escenario
    heroTimers.push(setTimeout(runHeroCycle, 4700));
  }

  const heroSection = document.getElementById('escena');
  const heroAmbientVid = document.getElementById('sdHeroAmbientVideo');
  if (heroAmbientVid) {
    const markHeroVidReady = () => heroAmbientVid.classList.add('is-ready');
    if (heroAmbientVid.readyState >= 2) markHeroVidReady();
    else heroAmbientVid.addEventListener('canplay', markHeroVidReady, { once: true });
  }
  const syncSdHeroCycle = () => {
    const active = heroVisible && !document.hidden;
    if (active) {
      runHeroCycle();
      if (heroAmbientVid) heroAmbientVid.play().catch(() => {});
    } else {
      clearHeroTimers();
      if (heroAmbientVid) heroAmbientVid.pause();
    }
  };
  if (heroSection && 'IntersectionObserver' in window) {
    const hObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        heroVisible = en.isIntersecting;
        syncSdHeroCycle();
      });
    }, { threshold: 0.15 });
    hObs.observe(heroSection);
  } else {
    syncSdHeroCycle();
  }
  document.addEventListener('visibilitychange', syncSdHeroCycle);

  // Selector Vista Clara / Vista Oscura del Hero MacBook + iPhone
  const heroStageEl = document.getElementById('sdHeroStage');
  document.querySelectorAll('#sdHeroThemeSwitch [data-hero-theme-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.heroThemeBtn || 'light';
      if (heroStageEl) heroStageEl.dataset.heroTheme = next;
      document.querySelectorAll('#sdHeroThemeSwitch [data-hero-theme-btn]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    });
  });

  /* ============================================================
     2. ESTADO 100% FICTICIO PARA AMBAS DEMOS FIELES
     ============================================================ */
  function createInitialState() {
    return {
      system: 'suscripciones',
      device: window.innerWidth <= 640 ? 'mobile' : 'desktop',
      theme: 'dark', // 'dark' | 'light' (igual que las apps reales)
      hideAmounts: false,

      // Suscripciones (NubePass)
      subTab: 'inicio',
      subPeriod: 'month', // 'month' | '3m' | 'year'
      subWidget: 'calendar', // 'calendar' | 'calc'
      subCalcMonths: 3,
      subCalcDiscount: 0,
      subFilter: 'all',
      subQuery: '',
      subSelectedDay: null,
      subAccounts: [
        { id: 'acc-1', name: 'Google AI Pro · Grupo Norte', service: '5 TB + Gemini Pro', email: 'norte.demo@correo.bo', seatsUsed: 4, seatsMax: 5, income: 620, cost: 140, status: 'Activa' },
        { id: 'acc-2', name: 'Streaming 4K · Familia B', service: 'Ultra HD · 4 pantallas', email: 'familia.b.demo@correo.bo', seatsUsed: 5, seatsMax: 5, income: 540, cost: 110, status: 'Llena' },
        { id: 'acc-3', name: 'Suite Creativa · Studio C', service: 'Diseño + Nube IA', email: 'studio.c.demo@correo.bo', seatsUsed: 3, seatsMax: 5, income: 640, cost: 150, status: 'Activa' },
        { id: 'acc-4', name: 'Música Hi-Fi · Grupo D', service: 'Plan Familiar Lossless', email: 'audio.d.demo@correo.bo', seatsUsed: 4, seatsMax: 6, income: 380, cost: 90, status: 'Activa' }
      ],
      subClients: [
        { id: 'sc-1', name: 'Valeria Mendoza', email: 'valeria.m@ejemplo.bo', accountId: 'acc-1', plan: 'Google AI Pro · 5 TB', amount: 30, dueDay: 25, dueLabel: 'Vence hoy · 25 Dic', status: 'warn' },
        { id: 'sc-2', name: 'Diego Villarroel', email: 'diego.v@ejemplo.bo', accountId: 'acc-3', plan: 'Suite Creativa IA', amount: 80, dueDay: 22, dueLabel: 'Venció 22 Dic', status: 'bad' },
        { id: 'sc-3', name: 'Camila Rojas', email: 'camila.r@ejemplo.bo', accountId: 'acc-1', plan: 'Google AI Pro · 5 TB', amount: 30, dueDay: 28, dueLabel: 'Vence 28 Dic', status: 'warn' },
        { id: 'sc-4', name: 'Andrés Paredes', email: 'andres.p@ejemplo.bo', accountId: 'acc-2', plan: 'Streaming 4K', amount: 35, dueDay: 14, dueLabel: 'Al día · 14 Ene', status: 'ok' },
        { id: 'sc-5', name: 'Lucía Fernández', email: 'lucia.f@ejemplo.bo', accountId: 'acc-3', plan: 'Plan Total + Flow', amount: 150, dueDay: 18, dueLabel: 'Al día · 18 Ene', status: 'ok' },
        { id: 'sc-6', name: 'Mateo Salvatierra', email: 'mateo.s@ejemplo.bo', accountId: 'acc-4', plan: 'Música Hi-Fi', amount: 25, dueDay: 10, dueLabel: 'Al día · 10 Ene', status: 'ok' },
        { id: 'sc-7', name: 'Sofía Arteaga', email: 'sofia.a@ejemplo.bo', accountId: 'acc-1', plan: 'Google AI Pro · 5 TB', amount: 30, dueDay: 27, dueLabel: 'Vence 27 Dic', status: 'warn' },
        { id: 'sc-8', name: 'Gabriel Gutiérrez', email: 'gabriel.g@ejemplo.bo', accountId: 'acc-2', plan: 'Streaming 4K', amount: 35, dueDay: 21, dueLabel: 'Al día · 21 Ene', status: 'ok' }
      ],
      subPayments: [
        { id: 'NP-3042', client: 'Lucía Fernández', service: 'Plan Total + Flow', amount: 150, method: 'QR Simple', date: '24 Dic 2026' },
        { id: 'NP-3041', client: 'Gabriel Gutiérrez', service: 'Streaming 4K', amount: 35, method: 'Transferencia', date: '23 Dic 2026' },
        { id: 'NP-3040', client: 'Andrés Paredes', service: 'Streaming 4K', amount: 35, method: 'QR Simple', date: '21 Dic 2026' },
        { id: 'NP-3039', client: 'Mateo Salvatierra', service: 'Música Hi-Fi', amount: 25, method: 'QR Simple', date: '19 Dic 2026' }
      ],

      // Finanzas (CapitalPro)
      finTab: 'inicio',
      finPortfolio: 'comercial',
      finPeriod: 'mes', // 'mes' | '3m' | 'anual'
      finActiveBar: 5,
      finFilter: 'all',
      finQuery: '',
      finCalcAmount: 20000,
      finCalcMonths: 12,
      finCalcRate: 3.0,
      finCalcMode: 'frances',
      finPortfolios: {
        comercial: {
          label: 'Cartera Comercial A',
          flow: [
            { m: 'Jul', inVal: 26500, outVal: 18000 },
            { m: 'Ago', inVal: 31200, outVal: 24000 },
            { m: 'Sep', inVal: 29800, outVal: 20500 },
            { m: 'Oct', inVal: 35600, outVal: 26000 },
            { m: 'Nov', inVal: 38900, outVal: 22000 },
            { m: 'Dic', inVal: 42300, outVal: 19000 }
          ],
          loans: [
            { id: 'PR-101', client: 'Inversiones Andina S.R.L.', doc: 'NIT 450129021', capital: 65000, remaining: 24500, rate: 2.5, nextInstallment: 5850, due: '28 Dic', paidPct: 62, status: 'ok', score: '98/100', installments: '8 / 12' },
            { id: 'PR-102', client: 'Jorge Benítez', doc: 'C.I. 7845201 SC', capital: 38000, remaining: 19200, rate: 3.0, nextInstallment: 3720, due: 'Hoy · 25 Dic', paidPct: 49, status: 'warn', score: '89/100', installments: '6 / 12' },
            { id: 'PR-103', client: 'Mónica Quiroga', doc: 'C.I. 6321890 LP', capital: 45000, remaining: 11800, rate: 2.8, nextInstallment: 4100, due: '04 Ene', paidPct: 74, status: 'ok', score: '96/100', installments: '9 / 12' },
            { id: 'PR-104', client: 'Roberto Cáceres', doc: 'C.I. 8910244 CB', capital: 36500, remaining: 21400, rate: 3.2, nextInstallment: 3450, due: 'Atraso · 19 Dic', paidPct: 41, status: 'bad', score: '71/100', installments: '5 / 12' }
          ]
        },
        personal: {
          label: 'Cartera Personal B',
          flow: [
            { m: 'Jul', inVal: 9400, outVal: 6000 },
            { m: 'Ago', inVal: 11800, outVal: 8500 },
            { m: 'Sep', inVal: 10900, outVal: 5000 },
            { m: 'Oct', inVal: 13200, outVal: 9000 },
            { m: 'Nov', inVal: 14100, outVal: 7000 },
            { m: 'Dic', inVal: 15800, outVal: 6500 }
          ],
          loans: [
            { id: 'PR-201', client: 'Fernanda Lema', doc: 'C.I. 5420188 SC', capital: 18000, remaining: 7200, rate: 2.5, nextInstallment: 1950, due: '03 Ene', paidPct: 60, status: 'ok', score: '97/100', installments: '6 / 10' },
            { id: 'PR-202', client: 'Héctor Zeballos', doc: 'C.I. 6610492 TJ', capital: 12000, remaining: 5800, rate: 3.0, nextInstallment: 1420, due: '26 Dic', paidPct: 52, status: 'warn', score: '88/100', installments: '5 / 10' },
            { id: 'PR-203', client: 'Natalia Ortiz', doc: 'C.I. 7198330 SC', capital: 22000, remaining: 6400, rate: 2.4, nextInstallment: 2480, due: '08 Ene', paidPct: 71, status: 'ok', score: '99/100', installments: '7 / 10' }
          ]
        }
      },
      finReceipts: [
        { id: 'RC-882', client: 'Inversiones Andina S.R.L.', portfolio: 'comercial', amount: 5850, method: 'Transferencia', date: '28 Nov 2026' },
        { id: 'RC-881', client: 'Mónica Quiroga', portfolio: 'comercial', amount: 4100, method: 'QR Simple', date: '04 Dic 2026' },
        { id: 'RC-880', client: 'Fernanda Lema', portfolio: 'personal', amount: 1950, method: 'QR Simple', date: '03 Dic 2026' }
      ],

      // Ventas & Stock (ComercioPro POS)
      posTab: 'caja',
      posQuery: '',
      posPayMethod: 'QR Simple',
      posProducts: [
        { id: 'P-01', name: 'Audífonos Studio ANC', cat: 'Audio', price: 340, stock: 9 },
        { id: 'P-02', name: 'Cargador GaN 65W', cat: 'Accesorios', price: 165, stock: 14 },
        { id: 'P-03', name: 'Termo Acero 750ml', cat: 'Lifestyle', price: 120, stock: 6 },
        { id: 'P-04', name: 'Teclado Mecánico 75%', cat: 'Oficina', price: 420, stock: 4 },
        { id: 'P-05', name: 'Mouse Ergonómico Pro', cat: 'Oficina', price: 195, stock: 11 },
        { id: 'P-06', name: 'Hub USB-C 8 en 1', cat: 'Accesorios', price: 210, stock: 5 }
      ],
      posCart: [
        { id: 'P-01', qty: 1 },
        { id: 'P-02', qty: 1 }
      ],
      posSales: [
        { id: 'VT-512', items: 2, total: 535, method: 'QR Simple', time: 'Hoy · 11:20' },
        { id: 'VT-511', items: 1, total: 420, method: 'Tarjeta', time: 'Hoy · 10:05' },
        { id: 'VT-510', items: 3, total: 480, method: 'Efectivo', time: 'Ayer · 18:40' }
      ],

      // Reservas & Citas (AgendaPro)
      citasTab: 'agenda',
      citasNewClient: '',
      citasNewService: 'Consulta / Evaluación',
      citasNewTime: '17:00',
      citasServices: [
        { id: 'SV-1', name: 'Consulta / Evaluación', duration: '30 min', price: 120 },
        { id: 'SV-2', name: 'Sesión Completa Pro', duration: '60 min', price: 250 },
        { id: 'SV-3', name: 'Control y Seguimiento', duration: '30 min', price: 90 },
        { id: 'SV-4', name: 'Paquete Mensual (4 citas)', duration: '4 sesiones', price: 820 }
      ],
      citasList: [
        { id: 'CT-01', time: '09:30', client: 'Mariana Velasco', service: 'Sesión Completa Pro', price: 250, status: 'atendida' },
        { id: 'CT-02', time: '11:00', client: 'Carlos Peñaranda', service: 'Consulta / Evaluación', price: 120, status: 'confirmada' },
        { id: 'CT-03', time: '14:30', client: 'Daniela Torrico', service: 'Control y Seguimiento', price: 90, status: 'pendiente' },
        { id: 'CT-04', time: '16:00', client: 'Sebastián Ávila', service: 'Sesión Completa Pro', price: 250, status: 'pendiente' }
      ]
    };
  }

  let state = createInitialState();

  const root = document.getElementById('demoAppRoot');
  const frame = document.getElementById('demoDeviceFrame');
  const urlText = document.getElementById('demoUrlText');
  const captionText = document.getElementById('demoCaptionText');
  const contextCta = document.getElementById('demoContextCta');
  const modalBackdrop = document.getElementById('demoModalBackdrop');
  const modalTitle = document.getElementById('demoModalTitle');
  const modalBody = document.getElementById('demoModalBody');
  const modalClose = document.getElementById('demoModalClose');
  const toastEl = document.getElementById('demoToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  }

  function openModal(title, html) {
    if (!modalBackdrop || !modalTitle || !modalBody) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  /* ============================================================
     3. RENDER NUBEPASS — CLON FIEL DEL MÓDULO SUSCRIPCIONES
     ============================================================ */
  function calcSubQuote() {
    const basePrices = { 1: 30, 3: 85, 6: 165, 12: 310 };
    const base = basePrices[state.subCalcMonths] || state.subCalcMonths * 30;
    const total = Math.round(base * (1 - state.subCalcDiscount / 100));
    const list = state.subCalcMonths * 30;
    const savings = Math.max(0, list - total);
    return { total, savings, perMonth: total / state.subCalcMonths };
  }

  function renderSubCalendar() {
    const marks = {};
    state.subClients.forEach((c) => {
      if (c.status === 'bad') marks[c.dueDay] = 'bad';
      else if (c.status === 'warn' && marks[c.dueDay] !== 'bad') marks[c.dueDay] = 'warn';
      else if (!marks[c.dueDay]) marks[c.dueDay] = 'ok';
    });
    const days = ['<span></span>'];
    for (let d = 1; d <= 31; d++) {
      const m = marks[d];
      const cls = ['sn-cal-day', d === 25 ? 'is-today' : '', state.subSelectedDay === d ? 'is-selected' : ''].filter(Boolean).join(' ');
      days.push(`<button type="button" class="${cls}" data-sub-day="${d}">${d}${m ? `<i class="dot-${m}"></i>` : ''}</button>`);
    }
    return `
      <div class="sn-cal-head">
        <span>Diciembre 2026</span>
        ${state.subSelectedDay ? '<button type="button" class="sn-chip-soft" data-sub-day-clear="1">Todos</button>' : '<span class="sn-chip-soft">Hoy 25</span>'}
      </div>
      <div class="sn-cal-weekdays"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
      <div class="sn-cal-grid">${days.join('')}</div>
    `;
  }

  function renderSubCalc() {
    const q = calcSubQuote();
    return `
      <div class="sn-calc">
        <div class="sn-calc-plans">
          ${[1, 3, 6, 12].map((m) => `<button type="button" class="sn-calc-plan ${state.subCalcMonths === m ? 'is-active' : ''}" data-sub-months="${m}">${m === 12 ? '1 año' : `${m}m`}</button>`).join('')}
        </div>
        <div class="sn-calc-field">
          <label><span>Descuento fidelidad</span><strong id="subDiscLbl">${state.subCalcDiscount}%</strong></label>
          <input type="range" min="0" max="20" step="5" value="${state.subCalcDiscount}" data-sub-discount="1" />
        </div>
        <div class="sn-calc-result" id="subCalcOut">
          <small>Cotización sugerida (${state.subCalcMonths} ${state.subCalcMonths === 1 ? 'mes' : 'meses'})</small>
          <strong>${fmtBs(q.total)}</strong>
          <small>${fmtBs2(q.perMonth)}/mes${q.savings > 0 ? ` · Ahorro ${fmtBs(q.savings)}` : ''}</small>
        </div>
        <button type="button" class="sn-btn-emerald" style="width:100%;justify-content:center" data-sub-copy-quote="1">${IC.wa}<span>Previsualizar WhatsApp</span></button>
      </div>
    `;
  }

  function renderSubClientRow(c) {
    const map = { ok: ['Al día', 'sn-badge--ok'], warn: ['Por vencer', 'sn-badge--warn'], bad: ['Vencido', 'sn-badge--bad'] };
    const [lbl, cls] = map[c.status];
    return `
      <div class="sn-row">
        <div class="sn-row__left">
          <div class="sn-avatar">${initials(c.name)}</div>
          <div class="sn-row__copy">
            <strong>${esc(c.name)}</strong>
            <small>${esc(c.plan)} · ${esc(c.dueLabel)}</small>
          </div>
        </div>
        <div class="sn-row__right">
          <span class="sn-badge ${cls}">${lbl}</span>
          <strong style="font-size:12px;color:var(--sn-text-strong)">${fmtBs(c.amount, state.hideAmounts)}</strong>
          ${c.status !== 'ok' ? `<button type="button" class="sn-btn-emerald xs" data-sub-pay="${c.id}">Cobrar</button>` : ''}
          <button type="button" class="sn-wa-circle" data-sub-wa="${c.id}" title="Aviso WhatsApp">${IC.wa}</button>
        </div>
      </div>
    `;
  }

  function renderNubePass() {
    const seatsUsed = state.subAccounts.reduce((a, x) => a + x.seatsUsed, 0);
    const seatsMax = state.subAccounts.reduce((a, x) => a + x.seatsMax, 0);
    const occPct = Math.round((seatsUsed / seatsMax) * 100);
    const baseMonth = state.subPayments.reduce((a, p) => a + p.amount, 0) + 1935;
    const pFactor = state.subPeriod === 'month' ? 1 : state.subPeriod === '3m' ? 2.9 : 11.4;
    const periodCash = Math.round(baseMonth * pFactor);
    const monthlyEst = state.subAccounts.reduce((a, x) => a + x.income, 0);
    const totalCost = state.subAccounts.reduce((a, x) => a + x.cost, 0);
    const due = state.subClients.filter((c) => c.status !== 'ok');
    const okCount = state.subClients.filter((c) => c.status === 'ok').length;

    const ringR = 44;
    const ringC = 2 * Math.PI * ringR;
    const ringDash = (occPct / 100) * ringC;

    const navItems = [
      ['inicio', 'Inicio', IC.home],
      ['cuentas', 'Cuentas', IC.layers],
      ['clientes', 'Clientes', IC.users],
      ['pagos', 'Pagos', IC.wallet],
      ['agenda', 'Agenda', IC.calendar]
    ];

    if (urlText) urlText.textContent = `nubepass-demo.app / ${state.subTab}`;

    let bodyHtml = '';
    if (state.subTab === 'inicio') {
      const dueFiltered = state.subSelectedDay ? state.subClients.filter((c) => c.dueDay === state.subSelectedDay) : due;
      bodyHtml = `
        <div class="sn-home-bento">
          <div class="sn-bento-main">
            <!-- FILA 1: Balance Principal + Hero Lima/Oliva -->
            <div class="sn-hero-row">
              <section class="sn-card sn-hero-balance">
                <div class="sn-hero-top">
                  <div class="sn-seg-pills">
                    ${[['month', 'Mes'], ['3m', '3M'], ['year', 'Anual']].map(([k, l]) => `<button type="button" class="${state.subPeriod === k ? 'is-active' : ''}" data-sub-period="${k}">${l}</button>`).join('')}
                  </div>
                  <div class="sn-hero-meta-right">
                    <small>Cuentas activas</small>
                    <strong>${state.subAccounts.length} grupos · ${seatsUsed}/${seatsMax} plazas</strong>
                  </div>
                </div>
                <div class="sn-hero-figure-wrap">
                  <span class="sn-hero-label">${state.subPeriod === 'month' ? 'Cobrado este mes' : state.subPeriod === '3m' ? 'Cobrado en 3 meses' : 'Proyección anual'}</span>
                  <div class="sn-hero-figure-line">
                    <strong>${fmtBs(periodCash, state.hideAmounts)}</strong>
                    <button type="button" class="sn-eye-btn" data-toggle-mask="1" title="Ocultar / mostrar montos">${IC.eye}</button>
                  </div>
                </div>
                <div class="sn-hero-actions">
                  <button type="button" class="sn-btn-primary" data-sub-tab="clientes">${IC.plus}<span>Registrar pago</span></button>
                  <button type="button" class="sn-btn-emerald" data-sub-wa-kit="1">${IC.wa}<span>WhatsApp y QR</span></button>
                  <button type="button" class="sn-lime-fab" data-sub-tab="pagos" title="Ver pagos">${IC.arrowUpRight}</button>
                </div>
              </section>

              <section class="sn-hero-active">
                <div class="sn-card-head">
                  <span class="sn-active-badge"><span>PRO</span>${IC.spark}</span>
                  <span class="sn-chip-soft" style="border:none;background:rgba(255,255,255,0.08);color:var(--sn-hero-ink)">${state.subAccounts.length} grupos</span>
                </div>
                <div>
                  <div class="sn-hero-label" style="color:var(--sn-hero-ink);opacity:0.78">Ingreso mensual estimado</div>
                  <div class="sn-hero-active-num">
                    <strong>${fmtBs(monthlyEst, state.hideAmounts)}</strong>
                    <span class="sn-hero-pct-pill">${occPct}% ocupado</span>
                  </div>
                </div>
                <div class="sn-hero-subgrid">
                  <button type="button" class="sn-hero-subtile" data-sub-tab="clientes">
                    <small>Clientes al día</small>
                    <div>${IC.users}<span>${okCount}</span></div>
                  </button>
                  <button type="button" class="sn-hero-subtile" data-sub-tab="clientes">
                    <small>Por cobrar</small>
                    <div>${IC.bell}<span>${due.length}</span></div>
                  </button>
                </div>
              </section>
            </div>

            <!-- FILA 2: 3 Widgets Bento exactos -->
            <div class="sn-mid-row">
              <section class="sn-card">
                <div class="sn-card-head">
                  <div class="sn-card-title">${IC.layers}<h4>Ocupación</h4></div>
                  <span class="sn-chip-soft">Dic</span>
                </div>
                <div class="sn-donut-box">
                  <svg viewBox="0 0 112 112" class="sn-donut-svg">
                    <circle cx="56" cy="56" r="${ringR}" fill="none" stroke="var(--sn-donut-track)" stroke-width="10"/>
                    <circle cx="56" cy="56" r="${ringR}" fill="none" stroke="var(--sn-lime)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${ringDash} ${ringC}" transform="rotate(-90 56 56)"/>
                  </svg>
                  <div class="sn-donut-center">
                    <strong>${occPct}%</strong>
                    <span>${seatsUsed}/${seatsMax} plazas</span>
                  </div>
                </div>
                <div class="sn-insight-pill">${IC.spark}<span>${seatsMax - seatsUsed} plazas libres disponibles</span></div>
              </section>

              <section class="sn-card">
                <div class="sn-card-head">
                  <div class="sn-card-title">${IC.wallet}<h4>Tus Cuentas</h4></div>
                  <span class="sn-chip-soft">Margen ${fmtBs(monthlyEst - totalCost, state.hideAmounts)}</span>
                </div>
                <div class="sn-bars-list">
                  ${state.subAccounts.map((a, idx) => {
                    const pct = Math.round((a.seatsUsed / a.seatsMax) * 100);
                    return `
                      <button type="button" class="sn-bar-row" data-sub-acc="${a.id}">
                        <div class="sn-bar-labels"><span>${esc(a.name.split('·')[0])}</span><b>${fmtBs(a.income, state.hideAmounts)}</b></div>
                        <div class="sn-bar-track"><span class="sn-bar-fill ${idx === 0 ? 'is-lime' : ''}" style="width:${pct}%"></span></div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </section>

              <section class="sn-card">
                <div class="sn-card-head">
                  <div class="sn-card-title">${IC.wa}<h4>Cobros y WhatsApp</h4></div>
                  <span class="sn-chip-soft">${dueFiltered.length}</span>
                </div>
                <div class="sn-status-banner ${due.length ? 'is-bad' : 'is-ok'}">
                  ${due.length ? IC.alert : IC.check}
                  <span>${due.length ? `${due.length} cobros pendientes` : 'Sin cobros vencidos hoy'}</span>
                </div>
                <div class="sn-list">
                  ${dueFiltered.slice(0, 2).map(renderSubClientRow).join('') || '<div style="text-align:center;color:var(--sn-emerald);font-size:11.5px;padding:12px">✓ Todos al día</div>'}
                </div>
              </section>
            </div>
          </div>

          <!-- Rail derecho (MonitorSidebar expandido al 100% de alto) -->
          <aside class="sn-bento-side">
            <section class="sn-card">
              <div class="sn-card-head">
                <div class="sn-card-title">${IC.calendar}<h4>Monitor</h4></div>
                <div class="sn-seg-pills">
                  <button type="button" class="${state.subWidget === 'calendar' ? 'is-active' : ''}" data-sub-widget="calendar">Agenda</button>
                  <button type="button" class="${state.subWidget === 'calc' ? 'is-active' : ''}" data-sub-widget="calc">Cotizar</button>
                </div>
              </div>
              ${state.subWidget === 'calendar' ? renderSubCalendar() : renderSubCalc()}
              <div class="sn-side-footer">
                <div class="sn-card-head">
                  <span style="font-size:11px;font-weight:700;color:var(--sn-text-strong)">Próximos vencimientos</span>
                  <span class="sn-chip-soft">${due.length} activos</span>
                </div>
                <div class="sn-list">
                  ${due.slice(0, 3).map((c) => `
                    <div class="sn-row" style="padding:7px 9px">
                      <div class="sn-row__copy">
                        <strong>${esc(c.name)}</strong>
                        <small>${esc(c.dueLabel)} · ${fmtBs(c.amount, state.hideAmounts)}</small>
                      </div>
                      <button type="button" class="sn-btn-emerald xs" data-sub-pay="${c.id}">Cobrar</button>
                    </div>
                  `).join('') || '<div style="font-size:11px;color:var(--sn-emerald);text-align:center;padding:6px">✓ Sin renovaciones pendientes</div>'}
                </div>
              </div>
            </section>
          </aside>
        </div>
      `;
    } else if (state.subTab === 'cuentas') {
      bodyHtml = `
        <div class="sn-cards-2">
          ${state.subAccounts.map((a) => {
            const pct = Math.round((a.seatsUsed / a.seatsMax) * 100);
            return `
              <article class="sn-card">
                <div class="sn-card-head">
                  <div><strong style="font-size:14px;color:var(--sn-text-strong)">${esc(a.name)}</strong><div style="font-size:11px;color:var(--sn-muted)">${esc(a.service)} · ${esc(a.email)}</div></div>
                  <span class="sn-badge ${pct === 100 ? 'sn-badge--warn' : 'sn-badge--ok'}">${a.seatsUsed}/${a.seatsMax}</span>
                </div>
                <div class="sn-bar-track"><span class="sn-bar-fill is-lime" style="width:${pct}%"></span></div>
                <div class="sn-card-head">
                  <span style="font-size:11.5px;color:var(--sn-muted)">Ingreso ${fmtBs(a.income, state.hideAmounts)}/mes</span>
                  <button type="button" class="sn-btn-emerald xs" data-sub-acc="${a.id}">Ver miembros</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.subTab === 'clientes') {
      const q = state.subQuery.trim().toLowerCase();
      const list = state.subClients.filter((c) => {
        const mf = state.subFilter === 'all' || c.status === state.subFilter;
        const mq = !q || c.name.toLowerCase().includes(q) || c.plan.toLowerCase().includes(q);
        return mf && mq;
      });
      bodyHtml = `
        <div class="sn-search-bar">
          <input type="search" class="sn-search-input" placeholder="Buscar cliente o plan..." value="${esc(state.subQuery)}" data-sub-search="1" />
          <div class="sn-seg-pills">
            ${[['all', 'Todos'], ['ok', 'Al día'], ['warn', 'Por vencer'], ['bad', 'Vencido']].map(([k, l]) => `<button type="button" class="${state.subFilter === k ? 'is-active' : ''}" data-sub-filter="${k}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="sn-list">${list.map(renderSubClientRow).join('')}</div>
      `;
    } else if (state.subTab === 'pagos') {
      bodyHtml = `
        <section class="sn-card">
          <div class="sn-card-head">
            <div class="sn-card-title">${IC.file}<h4>Historial de cobros y recibos</h4></div>
            <span class="sn-chip-soft">${state.subPayments.length} recibos</span>
          </div>
          <div class="sn-list">
            ${state.subPayments.map((p) => `
              <div class="sn-row">
                <div class="sn-row__left">
                  <div class="sn-avatar" style="color:var(--sn-emerald)">${IC.check}</div>
                  <div class="sn-row__copy"><strong>${esc(p.client)}</strong><small>${esc(p.id)} · ${esc(p.service)} · ${esc(p.method)} · ${esc(p.date)}</small></div>
                </div>
                <div class="sn-row__right">
                  <strong style="color:var(--sn-emerald);font-size:12.5px">+${fmtBs(p.amount, state.hideAmounts)}</strong>
                  <button type="button" class="sn-chip-soft" data-sub-receipt="${esc(p.id)}">Recibo</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    } else {
      const dayList = state.subClients.filter((c) => !state.subSelectedDay || c.dueDay === state.subSelectedDay);
      bodyHtml = `
        <div class="sn-home-bento">
          <section class="sn-card">${renderSubCalendar()}</section>
          <section class="sn-card">
            <div class="sn-card-head"><h4>${state.subSelectedDay ? `Día ${state.subSelectedDay} Dic` : 'Agenda del mes'}</h4><span class="sn-chip-soft">${dayList.length}</span></div>
            <div class="sn-list">${dayList.slice(0, 5).map(renderSubClientRow).join('')}</div>
          </section>
        </div>
      `;
    }

    return `
      <div class="sn-shell">
        <header class="sn-topbar">
          <div class="sn-top-left">
            <span class="sn-brand-pill"><i class="sn-brand-dot"></i>NubePass</span>
          </div>
          <nav class="sn-top-nav" aria-label="Navegación Suscripciones">
            ${navItems.map(([id, lbl]) => `<button type="button" class="sn-nav-pill ${state.subTab === id ? 'is-active' : ''}" data-sub-tab="${id}">${lbl}</button>`).join('')}
          </nav>
          <div class="sn-top-right">
            <button type="button" class="sn-round-btn" data-toggle-theme="1" title="Cambiar modo Claro / Oscuro">${state.theme === 'dark' ? IC.sun : IC.moon}</button>
            <button type="button" class="sn-round-btn" data-sub-tab="clientes" title="Pendientes">${IC.bell}${due.length ? `<span class="sn-bell-badge">${due.length}</span>` : ''}</button>
            <button type="button" class="sn-ai-pill" data-open-ai="suscripciones">${IC.spark}<span>IA</span></button>
          </div>
        </header>
        <div class="sn-content">${bodyHtml}</div>
        <nav class="sn-bottom-nav" style="--nav-cols: 5">
          ${navItems.map(([id, lbl, ic]) => `<button type="button" class="sn-bnav-btn ${state.subTab === id ? 'is-active' : ''}" data-sub-tab="${id}">${ic}<span>${lbl}</span></button>`).join('')}
        </nav>
      </div>
    `;
  }

  /* ============================================================
     4. RENDER CAPITALPRO — CLON FIEL DEL MÓDULO FINANZAS
     ============================================================ */
  function calcFinLoan() {
    const P = Number(state.finCalcAmount) || 0;
    const n = Number(state.finCalcMonths) || 12;
    const r = (Number(state.finCalcRate) || 0) / 100;
    let monthly = 0;
    let total = 0;
    if (state.finCalcMode === 'frances') {
      monthly = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      total = monthly * n;
    } else {
      total = P + P * r * n;
      monthly = total / n;
    }
    return { monthly, total, interest: total - P };
  }

  function renderFinRow(l) {
    const map = { ok: ['Al día', 'sn-badge--ok'], warn: ['Por vencer', 'sn-badge--warn'], bad: ['Vencido', 'sn-badge--bad'] };
    const [lbl, cls] = map[l.status];
    return `
      <div class="sn-row">
        <div class="sn-row__left">
          <div class="sn-avatar">${initials(l.client)}</div>
          <div class="sn-row__copy">
            <strong>${esc(l.client)}</strong>
            <small>${esc(l.id)} · ${fmtBs(l.nextInstallment, state.hideAmounts)} · ${esc(l.due)}</small>
          </div>
        </div>
        <div class="sn-row__right">
          <span class="sn-badge ${cls}">${lbl}</span>
          ${l.remaining > 0 ? `<button type="button" class="sn-btn-emerald xs" data-fin-pay="${l.id}">Cobrar</button>` : ''}
          <button type="button" class="sn-wa-circle" data-fin-wa="${l.id}" title="Aviso WhatsApp">${IC.wa}</button>
        </div>
      </div>
    `;
  }

  function renderCapitalPro() {
    const port = state.finPortfolios[state.finPortfolio];
    const loans = port.loans;
    const capitalTotal = loans.reduce((a, l) => a + l.capital, 0);
    const remainingTotal = loans.reduce((a, l) => a + l.remaining, 0);
    const pFactor = state.finPeriod === 'mes' ? 1 : state.finPeriod === '3m' ? 2.8 : 9.6;
    const heroCollected = Math.round(port.flow[port.flow.length - 1].inVal * pFactor);
    const okCount = loans.filter((l) => l.status === 'ok').length;
    const warnCount = loans.filter((l) => l.status === 'warn').length;
    const badCount = loans.filter((l) => l.status === 'bad').length;
    const onTrackPct = Math.round(((okCount + warnCount) / Math.max(1, loans.length)) * 100);
    const ringR = 44;
    const ringC = 2 * Math.PI * ringR;
    const ringDash = (onTrackPct / 100) * ringC;
    const maxFlow = Math.max(...port.flow.map((f) => Math.max(f.inVal, f.outVal)), 1);
    const activeFlow = port.flow[state.finActiveBar] || port.flow[port.flow.length - 1];

    const navItems = [
      ['inicio', 'Inicio', IC.home],
      ['prestamos', 'Préstamos', IC.card],
      ['clientes', 'Clientes', IC.users],
      ['cobros', 'Cobros', IC.wallet],
      ['simulador', 'Simulador', IC.calc]
    ];

    if (urlText) urlText.textContent = `capitalpro-demo.app / ${state.finTab}`;

    let bodyHtml = '';
    if (state.finTab === 'inicio') {
      bodyHtml = `
        <div class="sn-home-bento">
          <div class="sn-bento-main">
            <!-- FILA 1: Balance + CARTERA ACTIVA (Lima/Oliva) -->
            <div class="sn-hero-row">
              <section class="sn-card sn-hero-balance">
                <div class="sn-hero-top">
                  <div class="sn-seg-pills">
                    ${[['mes', 'Mes'], ['3m', '3M'], ['anual', 'Anual']].map(([k, l]) => `<button type="button" class="${state.finPeriod === k ? 'is-active' : ''}" data-fin-period="${k}">${l}</button>`).join('')}
                  </div>
                  <div class="sn-hero-meta-right">
                    <small>Cobrado y por cobrar</small>
                    <strong>${esc(port.label)} · ${loans.length} préstamos</strong>
                  </div>
                </div>
                <div class="sn-hero-figure-wrap">
                  <span class="sn-hero-label">${state.finPeriod === 'mes' ? 'Cobrado este mes' : state.finPeriod === '3m' ? 'Cobrado en 3 meses' : 'Cobrado en el año'}</span>
                  <div class="sn-hero-figure-line">
                    <strong>${fmtBs(heroCollected, state.hideAmounts)}</strong>
                    <button type="button" class="sn-eye-btn" data-toggle-mask="1" title="Ocultar / mostrar montos">${IC.eye}</button>
                  </div>
                </div>
                <div class="sn-hero-actions">
                  <button type="button" class="sn-btn-primary" data-fin-tab="simulador">${IC.plus}<span>Nuevo préstamo</span></button>
                  <button type="button" class="sn-btn-emerald" data-fin-tab="cobros">${IC.wallet}<span>Registrar cobro</span></button>
                  <button type="button" class="sn-lime-fab" data-fin-tab="prestamos" title="Ver cartera">${IC.arrowUpRight}</button>
                </div>
              </section>

              <section class="sn-hero-active">
                <div class="sn-card-head">
                  <span class="sn-active-badge"><span>CARTERA ACTIVA</span>${IC.spark}</span>
                  <span class="sn-chip-soft" style="border:none;background:rgba(255,255,255,0.08);color:var(--sn-hero-ink)">${loans.length} activos</span>
                </div>
                <div>
                  <div class="sn-hero-label" style="color:var(--sn-hero-ink);opacity:0.78">Capital colocado</div>
                  <div class="sn-hero-active-num">
                    <strong>${fmtBs(capitalTotal, state.hideAmounts)}</strong>
                    <span class="sn-hero-pct-pill">${onTrackPct}% al día</span>
                  </div>
                </div>
                <div class="sn-hero-subgrid">
                  <button type="button" class="sn-hero-subtile" data-fin-tab="clientes">
                    <small>Al día</small>
                    <div>${IC.users}<span>${okCount + warnCount}</span></div>
                  </button>
                  <button type="button" class="sn-hero-subtile" data-fin-tab="cobros">
                    <small>Vencidos</small>
                    <div>${IC.bell}<span>${badCount}</span></div>
                  </button>
                </div>
              </section>
            </div>

            <!-- FILA 2: 3 tarjetas Bento (Salud + Flujo de caja + Próximos cobros) -->
            <div class="sn-mid-row">
              <section class="sn-card">
                <div class="sn-card-head">
                  <div class="sn-card-title">${IC.layers}<h4>Salud de cartera</h4></div>
                  <span class="sn-chip-soft">Dic</span>
                </div>
                <div class="sn-donut-box">
                  <svg viewBox="0 0 112 112" class="sn-donut-svg">
                    <circle cx="56" cy="56" r="${ringR}" fill="none" stroke="var(--sn-donut-track)" stroke-width="10"/>
                    <circle cx="56" cy="56" r="${ringR}" fill="none" stroke="var(--sn-lime)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${ringDash} ${ringC}" transform="rotate(-90 56 56)"/>
                  </svg>
                  <div class="sn-donut-center">
                    <strong>${onTrackPct}%</strong>
                    <span>Al día</span>
                  </div>
                </div>
                <div class="sn-donut-legend">
                  <div><span><i style="background:var(--sn-lime)"></i>Al día</span><b>${okCount}</b></div>
                  <div><span><i style="background:var(--sn-amber)"></i>Por vencer</span><b>${warnCount}</b></div>
                  <div><span><i style="background:var(--sn-emerald)"></i>Recibos</span><b>${state.finReceipts.length}</b></div>
                  <div><span><i style="background:var(--sn-coral)"></i>Vencido</span><b>${badCount}</b></div>
                </div>
              </section>

              <section class="sn-card">
                <div class="sn-card-head">
                  <div class="sn-card-title">${IC.wallet}<h4>Flujo de caja</h4></div>
                  <span class="sn-chip-soft">${activeFlow.m} · ${fmtBs(activeFlow.inVal, state.hideAmounts)}</span>
                </div>
                <div style="font-size:11px;color:var(--sn-muted)">Saldo por cobrar <strong style="color:var(--sn-text-strong)">${fmtBs(remainingTotal, state.hideAmounts)}</strong></div>
                <div class="sn-cf-bars">
                  ${port.flow.map((f, idx) => `
                    <button type="button" class="sn-cf-col ${idx === state.finActiveBar ? 'is-active' : ''}" data-fin-bar="${idx}">
                      <span class="sn-cf-pair">
                        <i class="bar-primary" style="height:${Math.max(16, Math.round((f.outVal / maxFlow) * 100))}%"></i>
                        <i class="bar-lime" style="height:${Math.max(18, Math.round((f.inVal / maxFlow) * 100))}%"></i>
                      </span>
                      <span class="sn-cf-lbl">${f.m}</span>
                    </button>
                  `).join('')}
                </div>
              </section>

              <section class="sn-card">
                <div class="sn-card-head">
                  <div class="sn-card-title">${IC.calendar}<h4>Próximos cobros</h4></div>
                  <span class="sn-chip-soft">${loans.length}</span>
                </div>
                <div class="sn-status-banner ${badCount ? 'is-bad' : 'is-ok'}">
                  ${badCount ? IC.alert : IC.check}
                  <span>${badCount ? `${badCount} vencido prioritario` : 'Sin cobros vencidos hoy'}</span>
                </div>
                <div class="sn-list">
                  ${loans.slice(0, 2).map(renderFinRow).join('')}
                </div>
              </section>
            </div>
          </div>

          <!-- Rail derecho (Agenda de cobros al tope superior con límites claros y resumen inferior) -->
          <aside class="sn-bento-side">
            <section class="sn-card">
              <div class="sn-card-head">
                <div class="sn-card-title">${IC.calendar}<h4>Agenda de cobros</h4></div>
                <span class="sn-chip-soft">Dic 2026</span>
              </div>
              <div class="sn-side-scroll">
                ${loans.map((l) => `
                  <div class="sn-row" style="padding:8px 10px">
                    <div class="sn-row__copy">
                      <strong>${esc(l.client)}</strong>
                      <small>${esc(l.due)} · Cuota ${esc(l.installments)}</small>
                    </div>
                    <div class="sn-row__right">
                      <strong style="font-size:11.5px;color:var(--sn-text-strong)">${fmtBs(l.nextInstallment, state.hideAmounts)}</strong>
                      ${l.remaining > 0 ? `<button type="button" class="sn-btn-emerald xs" data-fin-pay="${l.id}">Cobrar</button>` : '<span class="sn-badge sn-badge--ok">OK</span>'}
                    </div>
                  </div>
                `).join('')}
              </div>
              <div class="sn-side-footer">
                <div class="sn-card-head">
                  <span style="font-size:11px;color:var(--sn-muted)">Saldo cartera pendiente</span>
                  <strong style="font-size:12.5px;color:var(--sn-text-strong)">${fmtBs(remainingTotal, state.hideAmounts)}</strong>
                </div>
                <button type="button" class="sn-btn-primary" style="width:100%;justify-content:center" data-fin-tab="cobros">${IC.wallet}<span>Gestionar cobros y PDF</span></button>
              </div>
            </section>
          </aside>
        </div>
      `;
    } else if (state.finTab === 'prestamos') {
      bodyHtml = `
        <div class="sn-cards-2">
          ${loans.map((l) => {
            const map = { ok: ['Al día', 'sn-badge--ok'], warn: ['Por vencer', 'sn-badge--warn'], bad: ['Vencido', 'sn-badge--bad'] };
            const [lbl, cls] = map[l.status];
            return `
              <article class="sn-card">
                <div class="sn-card-head">
                  <div><strong style="font-size:14px;color:var(--sn-text-strong)">${esc(l.client)}</strong><div style="font-size:11px;color:var(--sn-muted)">${esc(l.id)} · ${esc(l.doc)}</div></div>
                  <span class="sn-badge ${cls}">${lbl}</span>
                </div>
                <div class="sn-bar-labels"><span>Capital ${fmtBs(l.capital, state.hideAmounts)}</span><b>Saldo ${fmtBs(l.remaining, state.hideAmounts)}</b></div>
                <div class="sn-bar-track"><span class="sn-bar-fill is-lime" style="width:${l.paidPct}%"></span></div>
                <div class="sn-card-head">
                  <span style="font-size:11px;color:var(--sn-muted)">Amortizado ${l.paidPct}% · Cuota ${l.installments}</span>
                  <div style="display:flex;gap:6px">
                    ${l.remaining > 0 ? `<button type="button" class="sn-btn-emerald xs" data-fin-pay="${l.id}">Cobrar</button>` : ''}
                    <button type="button" class="sn-chip-soft" data-fin-dossier="${l.id}">Ficha</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.finTab === 'clientes') {
      const q = state.finQuery.trim().toLowerCase();
      const list = loans.filter((l) => {
        const mf = state.finFilter === 'all' || (state.finFilter === 'ok' ? l.status === 'ok' : l.status !== 'ok');
        const mq = !q || l.client.toLowerCase().includes(q) || l.doc.toLowerCase().includes(q);
        return mf && mq;
      });
      bodyHtml = `
        <div class="sn-search-bar">
          <input type="search" class="sn-search-input" placeholder="Buscar titular o documento..." value="${esc(state.finQuery)}" data-fin-search="1" />
          <div class="sn-seg-pills">
            ${[['all', 'Todos'], ['ok', 'Al día'], ['risk', 'Seguimiento']].map(([k, l]) => `<button type="button" class="${state.finFilter === k ? 'is-active' : ''}" data-fin-filter="${k}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="sn-list">
          ${list.map((l) => `
            <div class="sn-row">
              <div class="sn-row__left">
                <div class="sn-avatar">${initials(l.client)}</div>
                <div class="sn-row__copy"><strong>${esc(l.client)}</strong><small>${esc(l.doc)} · Puntaje ${esc(l.score)}</small></div>
              </div>
              <div class="sn-row__right">
                <strong style="font-size:12px;color:var(--sn-text-strong)">${fmtBs(l.remaining, state.hideAmounts)}</strong>
                <button type="button" class="sn-chip-soft" data-fin-dossier="${l.id}">Expediente</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.finTab === 'cobros') {
      const recs = state.finReceipts.filter((r) => r.portfolio === state.finPortfolio);
      bodyHtml = `
        <div class="sn-home-bento">
          <section class="sn-card">
            <div class="sn-card-head"><h4>Cobros del periodo</h4><span class="sn-chip-soft">${loans.length}</span></div>
            <div class="sn-list">${loans.map(renderFinRow).join('')}</div>
          </section>
          <section class="sn-card">
            <div class="sn-card-head"><h4>Comprobantes PDF</h4><span class="sn-chip-soft">${recs.length}</span></div>
            <div class="sn-list">
              ${recs.map((r) => `
                <div class="sn-row">
                  <div class="sn-row__copy"><strong>${esc(r.client)}</strong><small>${esc(r.id)} · ${esc(r.date)}</small></div>
                  <button type="button" class="sn-chip-soft" data-fin-receipt="${esc(r.id)}">${fmtBs(r.amount, state.hideAmounts)}</button>
                </div>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    } else {
      const sim = calcFinLoan();
      bodyHtml = `
        <div class="sn-home-bento">
          <section class="sn-card">
            <div class="sn-card-head">
              <div class="sn-card-title">${IC.calc}<h4>Simulador financiero</h4></div>
              <div class="sn-seg-pills">
                <button type="button" class="${state.finCalcMode === 'frances' ? 'is-active' : ''}" data-fin-mode="frances">Cuota fija</button>
                <button type="button" class="${state.finCalcMode === 'simple' ? 'is-active' : ''}" data-fin-mode="simple">Simple</button>
              </div>
            </div>
            <div class="sn-calc">
              <div class="sn-calc-field">
                <label><span>Monto del préstamo (Bs.)</span><strong id="finAmtLbl">${fmtBs(state.finCalcAmount)}</strong></label>
                <input type="range" min="1000" max="100000" step="1000" value="${state.finCalcAmount}" data-fin-calc="amount" />
              </div>
              <div class="sn-calc-field">
                <label><span>Plazo en meses</span><strong id="finMonLbl">${state.finCalcMonths} meses</strong></label>
                <input type="range" min="3" max="36" step="1" value="${state.finCalcMonths}" data-fin-calc="months" />
              </div>
              <div class="sn-calc-field">
                <label><span>Tasa de interés mensual</span><strong id="finRateLbl">${Number(state.finCalcRate).toFixed(1)}%</strong></label>
                <input type="range" min="1" max="8" step="0.5" value="${state.finCalcRate}" data-fin-calc="rate" />
              </div>
            </div>
          </section>
          <section class="sn-card">
            <div class="sn-card-head"><h4>Cuota estimada</h4><span class="sn-chip-soft">${state.finCalcMode === 'frances' ? 'Francés' : 'Simple'}</span></div>
            <div class="sn-calc-result" id="finCalcOut">
              <small>Cuota mensual aproximada</small>
              <strong>${fmtBs2(sim.monthly)}</strong>
              <small>Interés: ${fmtBs(Math.round(sim.interest))} · Total: ${fmtBs(Math.round(sim.total))}</small>
            </div>
            <div class="sn-list" id="finCalcRows">
              ${[1, 2, 3].map((idx) => `<div class="sn-row"><span style="font-size:11.5px;color:var(--sn-muted)">Cuota #${idx}</span><strong style="font-size:12px;color:var(--sn-text-strong)">${fmtBs2(sim.monthly)}</strong></div>`).join('')}
            </div>
          </section>
        </div>
      `;
    }

    return `
      <div class="sn-shell">
        <header class="sn-topbar">
          <div class="sn-top-left">
            <select class="sn-portfolio-sel" data-fin-portfolio="1" aria-label="Cambiar cartera ficticia">
              <option value="comercial" ${state.finPortfolio === 'comercial' ? 'selected' : ''}>Cartera Comercial A</option>
              <option value="personal" ${state.finPortfolio === 'personal' ? 'selected' : ''}>Cartera Personal B</option>
            </select>
          </div>
          <nav class="sn-top-nav" aria-label="Navegación Finanzas">
            ${navItems.map(([id, lbl]) => `<button type="button" class="sn-nav-pill ${state.finTab === id ? 'is-active' : ''}" data-fin-tab="${id}">${lbl}</button>`).join('')}
          </nav>
          <div class="sn-top-right">
            <button type="button" class="sn-round-btn" data-toggle-theme="1" title="Cambiar modo Claro / Oscuro">${state.theme === 'dark' ? IC.sun : IC.moon}</button>
            <button type="button" class="sn-round-btn" data-fin-tab="cobros" title="Alertas">${IC.bell}${badCount ? `<span class="sn-bell-badge">${badCount}</span>` : ''}</button>
            <button type="button" class="sn-ai-pill" data-open-ai="finanzas">${IC.spark}<span>IA</span></button>
          </div>
        </header>
        <div class="sn-content">${bodyHtml}</div>
        <nav class="sn-bottom-nav" style="--nav-cols: 5">
          ${navItems.map(([id, lbl, ic]) => `<button type="button" class="sn-bnav-btn ${state.finTab === id ? 'is-active' : ''}" data-fin-tab="${id}">${ic}<span>${lbl}</span></button>`).join('')}
        </nav>
      </div>
    `;
  }

  /* ============================================================
     4B. RENDER COMERCIOPRO — DEMO INTERACTIVA VENTAS & STOCK (POS)
     ============================================================ */
  function renderComercioPro() {
    const todayTotal = state.posSales.filter((s) => s.time.startsWith('Hoy')).reduce((a, s) => a + s.total, 0);
    const lowStock = state.posProducts.filter((p) => p.stock <= 5).length;
    const cartDetailed = state.posCart
      .map((item) => {
        const prod = state.posProducts.find((p) => p.id === item.id);
        return prod ? { ...prod, qty: item.qty, sub: prod.price * item.qty } : null;
      })
      .filter(Boolean);
    const cartTotal = cartDetailed.reduce((a, x) => a + x.sub, 0);
    const cartCount = cartDetailed.reduce((a, x) => a + x.qty, 0);

    const navItems = [
      ['caja', 'Caja POS', IC.bag],
      ['stock', 'Stock', IC.box],
      ['ventas', 'Ventas', IC.wallet]
    ];

    if (urlText) urlText.textContent = `comerciopro-demo.app / ${state.posTab}`;

    let bodyHtml = '';
    if (state.posTab === 'caja') {
      bodyHtml = `
        <div class="sn-home-bento">
          <div class="sn-bento-main">
            <div class="sn-hero-row">
              <section class="sn-card sn-hero-balance" style="min-height: 148px;">
                <div class="sn-card-head">
                  <span class="sn-chip-soft">Turno activo · Caja #1</span>
                  <span class="sn-chip-soft">${state.posSales.length} tickets</span>
                </div>
                <div class="sn-hero-figure-wrap">
                  <span class="sn-hero-label">Vendido hoy</span>
                  <div class="sn-hero-figure-line">
                    <strong>${fmtBs(todayTotal, state.hideAmounts)}</strong>
                    <button type="button" class="sn-eye-btn" data-toggle-mask="1" title="Ocultar / mostrar montos">${IC.eye}</button>
                  </div>
                </div>
              </section>
              <section class="sn-hero-active" style="min-height: 148px;">
                <div class="sn-card-head">
                  <span class="sn-active-badge"><span>INVENTARIO VIVO</span>${IC.spark}</span>
                  <span class="sn-chip-soft" style="border:none;background:rgba(255,255,255,0.08);color:var(--sn-hero-ink)">${state.posProducts.length} SKUs</span>
                </div>
                <div class="sn-hero-subgrid">
                  <button type="button" class="sn-hero-subtile" data-pos-tab="stock">
                    <small>Unidades</small>
                    <div>${IC.box}<span>${state.posProducts.reduce((a, p) => a + p.stock, 0)}</span></div>
                  </button>
                  <button type="button" class="sn-hero-subtile" data-pos-tab="stock">
                    <small>Stock bajo</small>
                    <div>${IC.bell}<span>${lowStock}</span></div>
                  </button>
                </div>
              </section>
            </div>

            <section class="sn-card">
              <div class="sn-card-head">
                <div class="sn-card-title">${IC.bag}<h4>Catálogo rápido</h4></div>
                <span class="sn-chip-soft">Toca para agregar al ticket</span>
              </div>
              <div class="sn-pos-grid">
                ${state.posProducts.map((p) => `
                  <article class="sn-prod-card">
                    <div class="sn-prod-top">
                      <span class="sn-prod-cat">${esc(p.cat)}</span>
                      <span class="sn-badge ${p.stock <= 5 ? 'sn-badge--warn' : 'sn-badge--ok'}">${p.stock} uds</span>
                    </div>
                    <div class="sn-prod-name">${esc(p.name)}</div>
                    <div class="sn-prod-foot">
                      <span class="sn-prod-price">${fmtBs(p.price, state.hideAmounts)}</span>
                      <button type="button" class="sn-btn-emerald xs" data-pos-add="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>+ Agregar</button>
                    </div>
                  </article>
                `).join('')}
              </div>
            </section>
          </div>

          <aside class="sn-bento-side">
            <section class="sn-card">
              <div class="sn-card-head">
                <div class="sn-card-title">${IC.wallet}<h4>Ticket actual</h4></div>
                <span class="sn-chip-soft">${cartCount} ítems</span>
              </div>
              <div class="sn-side-scroll">
                ${cartDetailed.length ? cartDetailed.map((c) => `
                  <div class="sn-row" style="padding:8px 10px">
                    <div class="sn-row__copy">
                      <strong>${esc(c.name)}</strong>
                      <small>${fmtBs(c.price, state.hideAmounts)} c/u · Sub ${fmtBs(c.sub, state.hideAmounts)}</small>
                    </div>
                    <div class="sn-qty-ctrl">
                      <button type="button" data-pos-dec="${c.id}" aria-label="Quitar uno">−</button>
                      <span>${c.qty}</span>
                      <button type="button" data-pos-add="${c.id}" aria-label="Sumar uno">+</button>
                    </div>
                  </div>
                `).join('') : '<div style="text-align:center;color:var(--sn-muted);padding:24px 8px;font-size:11.5px">Agrega productos desde el catálogo para armar la venta.</div>'}
              </div>
              <div class="sn-side-footer">
                <div class="sn-seg-pills" style="justify-content:space-between;width:100%">
                  ${['QR Simple', 'Efectivo', 'Tarjeta'].map((m) => `<button type="button" class="${state.posPayMethod === m ? 'is-active' : ''}" data-pos-method="${m}" style="flex:1">${m}</button>`).join('')}
                </div>
                <div class="sn-card-head">
                  <span style="font-size:12px;color:var(--sn-muted)">Total a cobrar</span>
                  <strong style="font-size:18px;color:var(--sn-text-strong)">${fmtBs(cartTotal, state.hideAmounts)}</strong>
                </div>
                <button type="button" class="sn-btn-primary" style="width:100%;justify-content:center" data-pos-checkout="1" ${cartTotal === 0 ? 'disabled' : ''}>${IC.check}<span>Cobrar venta (${state.posPayMethod})</span></button>
              </div>
            </section>
          </aside>
        </div>
      `;
    } else if (state.posTab === 'stock') {
      const q = state.posQuery.trim().toLowerCase();
      const prods = state.posProducts.filter((p) => !q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
      bodyHtml = `
        <div class="sn-search-bar">
          <input type="search" class="sn-search-input" placeholder="Buscar producto o categoría..." value="${esc(state.posQuery)}" data-pos-search="1" />
          <span class="sn-chip-soft">${prods.length} productos</span>
        </div>
        <div class="sn-list">
          ${prods.map((p) => `
            <div class="sn-row">
              <div class="sn-row__left">
                <div class="sn-avatar">${IC.box}</div>
                <div class="sn-row__copy">
                  <strong>${esc(p.name)}</strong>
                  <small>${esc(p.id)} · ${esc(p.cat)} · Precio ${fmtBs(p.price, state.hideAmounts)}</small>
                </div>
              </div>
              <div class="sn-row__right">
                <span class="sn-badge ${p.stock <= 5 ? 'sn-badge--warn' : 'sn-badge--ok'}">${p.stock} en stock</span>
                <button type="button" class="sn-btn-emerald xs" data-pos-restock="${p.id}">+5 Reponer</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <section class="sn-card">
          <div class="sn-card-head">
            <div class="sn-card-title">${IC.file}<h4>Historial de tickets emitidos</h4></div>
            <span class="sn-chip-soft">${state.posSales.length} ventas</span>
          </div>
          <div class="sn-list">
            ${state.posSales.map((s) => `
              <div class="sn-row">
                <div class="sn-row__left">
                  <div class="sn-avatar" style="color:var(--sn-emerald)">${IC.check}</div>
                  <div class="sn-row__copy"><strong>Ticket ${esc(s.id)}</strong><small>${s.items} productos · ${esc(s.method)} · ${esc(s.time)}</small></div>
                </div>
                <div class="sn-row__right">
                  <strong style="color:var(--sn-emerald);font-size:12.5px">+${fmtBs(s.total, state.hideAmounts)}</strong>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    return `
      <div class="sn-shell">
        <header class="sn-topbar">
          <div class="sn-top-left">
            <span class="sn-brand-pill"><i class="sn-brand-dot"></i>ComercioPro</span>
          </div>
          <nav class="sn-top-nav" aria-label="Navegación Ventas y Stock">
            ${navItems.map(([id, lbl]) => `<button type="button" class="sn-nav-pill ${state.posTab === id ? 'is-active' : ''}" data-pos-tab="${id}">${lbl}</button>`).join('')}
          </nav>
          <div class="sn-top-right">
            <button type="button" class="sn-round-btn" data-toggle-theme="1" title="Cambiar modo Claro / Oscuro">${state.theme === 'dark' ? IC.sun : IC.moon}</button>
            <button type="button" class="sn-round-btn" data-pos-tab="stock" title="Alertas de stock">${IC.bell}${lowStock ? `<span class="sn-bell-badge">${lowStock}</span>` : ''}</button>
            <button type="button" class="sn-ai-pill" data-open-ai="pos">${IC.spark}<span>IA</span></button>
          </div>
        </header>
        <div class="sn-content">${bodyHtml}</div>
        <nav class="sn-bottom-nav" style="--nav-cols: 3">
          ${navItems.map(([id, lbl, ic]) => `<button type="button" class="sn-bnav-btn ${state.posTab === id ? 'is-active' : ''}" data-pos-tab="${id}">${ic}<span>${lbl}</span></button>`).join('')}
        </nav>
      </div>
    `;
  }

  /* ============================================================
     4C. RENDER AGENDAPRO — DEMO INTERACTIVA RESERVAS & CITAS
     ============================================================ */
  function renderAgendaPro() {
    const confirmed = state.citasList.filter((c) => c.status === 'confirmada' || c.status === 'atendida').length;
    const pending = state.citasList.filter((c) => c.status === 'pendiente').length;
    const estIncome = state.citasList.reduce((a, c) => a + c.price, 0);

    const navItems = [
      ['agenda', 'Agenda hoy', IC.calendar],
      ['servicios', 'Servicios', IC.layers],
      ['clientes', 'Clientes', IC.users]
    ];

    if (urlText) urlText.textContent = `agendapro-demo.app / ${state.citasTab}`;

    let bodyHtml = '';
    if (state.citasTab === 'agenda') {
      const badgeMap = {
        atendida: ['Atendida', 'sn-badge--ok'],
        confirmada: ['Confirmada', 'sn-badge--ok'],
        pendiente: ['Pendiente', 'sn-badge--warn']
      };
      bodyHtml = `
        <div class="sn-home-bento">
          <div class="sn-bento-main">
            <div class="sn-hero-row">
              <section class="sn-card sn-hero-balance" style="min-height: 146px;">
                <div class="sn-card-head">
                  <span class="sn-chip-soft">Hoy · 25 Dic 2026</span>
                  <span class="sn-chip-soft">${state.citasList.length} turnos</span>
                </div>
                <div class="sn-hero-figure-wrap">
                  <span class="sn-hero-label">Ingreso agendado hoy</span>
                  <div class="sn-hero-figure-line">
                    <strong>${fmtBs(estIncome, state.hideAmounts)}</strong>
                    <button type="button" class="sn-eye-btn" data-toggle-mask="1" title="Ocultar / mostrar montos">${IC.eye}</button>
                  </div>
                </div>
              </section>
              <section class="sn-hero-active" style="min-height: 146px;">
                <div class="sn-card-head">
                  <span class="sn-active-badge"><span>AGENDA EN VIVO</span>${IC.spark}</span>
                  <span class="sn-chip-soft" style="border:none;background:rgba(255,255,255,0.08);color:var(--sn-hero-ink)">${Math.round((confirmed / Math.max(1, state.citasList.length)) * 100)}% ok</span>
                </div>
                <div class="sn-hero-subgrid">
                  <div class="sn-hero-subtile">
                    <small>Confirmadas</small>
                    <div>${IC.check}<span>${confirmed}</span></div>
                  </div>
                  <div class="sn-hero-subtile">
                    <small>Por confirmar</small>
                    <div>${IC.clock}<span>${pending}</span></div>
                  </div>
                </div>
              </section>
            </div>

            <section class="sn-card">
              <div class="sn-card-head">
                <div class="sn-card-title">${IC.calendar}<h4>Turnos del día</h4></div>
                <span class="sn-chip-soft">Confirmación WhatsApp 1 clic</span>
              </div>
              <div class="sn-list">
                ${state.citasList.map((c) => {
                  const [lbl, cls] = badgeMap[c.status] || badgeMap.pendiente;
                  return `
                    <div class="sn-row">
                      <div class="sn-row__left">
                        <span class="sn-slot-time">${esc(c.time)}</span>
                        <div class="sn-row__copy">
                          <strong>${esc(c.client)}</strong>
                          <small>${esc(c.service)} · ${fmtBs(c.price, state.hideAmounts)}</small>
                        </div>
                      </div>
                      <div class="sn-row__right">
                        <span class="sn-badge ${cls}">${lbl}</span>
                        ${c.status === 'pendiente' ? `<button type="button" class="sn-btn-emerald xs" data-cita-confirm="${c.id}">Confirmar</button>` : ''}
                        <button type="button" class="sn-wa-circle" data-cita-wa="${c.id}" title="Recordatorio WhatsApp">${IC.wa}</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          </div>

          <aside class="sn-bento-side">
            <section class="sn-card">
              <div class="sn-card-head">
                <div class="sn-card-title">${IC.plus}<h4>Nueva reserva</h4></div>
                <span class="sn-chip-soft">Rápida</span>
              </div>
              <div class="sn-mini-form">
                <input type="text" class="sn-mini-input" placeholder="Nombre del cliente (ficticio)" value="${esc(state.citasNewClient)}" data-cita-input="client" />
                <select class="sn-mini-select" data-cita-input="service">
                  ${state.citasServices.map((s) => `<option value="${esc(s.name)}" ${state.citasNewService === s.name ? 'selected' : ''}>${esc(s.name)} · ${fmtBs(s.price)}</option>`).join('')}
                </select>
                <select class="sn-mini-select" data-cita-input="time">
                  ${['10:15', '12:00', '15:15', '17:00', '18:00'].map((t) => `<option value="${t}" ${state.citasNewTime === t ? 'selected' : ''}>Horario ${t}</option>`).join('')}
                </select>
                <button type="button" class="sn-btn-primary" style="width:100%;justify-content:center" data-cita-add="1">${IC.plus}<span>Agendar cita ahora</span></button>
              </div>
              <div class="sn-side-footer">
                <div class="sn-insight-pill">${IC.spark}<span>Evita ausencias enviando recordatorios automáticos 2 h antes por WhatsApp.</span></div>
              </div>
            </section>
          </aside>
        </div>
      `;
    } else if (state.citasTab === 'servicios') {
      bodyHtml = `
        <div class="sn-cards-2">
          ${state.citasServices.map((s) => `
            <article class="sn-card">
              <div class="sn-card-head">
                <strong style="font-size:14px;color:var(--sn-text-strong)">${esc(s.name)}</strong>
                <span class="sn-badge sn-badge--ok">${esc(s.duration)}</span>
              </div>
              <div class="sn-card-head">
                <span style="font-size:16px;font-weight:760;color:var(--sn-text-strong)">${fmtBs(s.price, state.hideAmounts)}</span>
                <button type="button" class="sn-btn-emerald xs" data-cita-pick-service="${esc(s.name)}">Agendar</button>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <section class="sn-card">
          <div class="sn-card-head">
            <div class="sn-card-title">${IC.users}<h4>Directorio de clientes frecuentes</h4></div>
            <span class="sn-chip-soft">${state.citasList.length} activos</span>
          </div>
          <div class="sn-list">
            ${state.citasList.map((c) => `
              <div class="sn-row">
                <div class="sn-row__left">
                  <div class="sn-avatar">${initials(c.client)}</div>
                  <div class="sn-row__copy"><strong>${esc(c.client)}</strong><small>Último turno: ${esc(c.service)} · ${esc(c.time)}</small></div>
                </div>
                <button type="button" class="sn-wa-circle" data-cita-wa="${c.id}" title="Escribir por WhatsApp">${IC.wa}</button>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    return `
      <div class="sn-shell">
        <header class="sn-topbar">
          <div class="sn-top-left">
            <span class="sn-brand-pill"><i class="sn-brand-dot"></i>AgendaPro</span>
          </div>
          <nav class="sn-top-nav" aria-label="Navegación Reservas y Citas">
            ${navItems.map(([id, lbl]) => `<button type="button" class="sn-nav-pill ${state.citasTab === id ? 'is-active' : ''}" data-cita-tab="${id}">${lbl}</button>`).join('')}
          </nav>
          <div class="sn-top-right">
            <button type="button" class="sn-round-btn" data-toggle-theme="1" title="Cambiar modo Claro / Oscuro">${state.theme === 'dark' ? IC.sun : IC.moon}</button>
            <button type="button" class="sn-round-btn" data-cita-tab="agenda" title="Por confirmar">${IC.bell}${pending ? `<span class="sn-bell-badge">${pending}</span>` : ''}</button>
            <button type="button" class="sn-ai-pill" data-open-ai="citas">${IC.spark}<span>IA</span></button>
          </div>
        </header>
        <div class="sn-content">${bodyHtml}</div>
        <nav class="sn-bottom-nav" style="--nav-cols: 3">
          ${navItems.map(([id, lbl, ic]) => `<button type="button" class="sn-bnav-btn ${state.citasTab === id ? 'is-active' : ''}" data-cita-tab="${id}">${ic}<span>${lbl}</span></button>`).join('')}
        </nav>
      </div>
    `;
  }

  /* ============================================================
     5. RENDER GLOBAL Y EVENTOS
     ============================================================ */
  function syncShellControls() {
    document.querySelectorAll('#sysSwitch [data-system]').forEach((btn) => {
      const act = btn.dataset.system === state.system;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('#deviceSwitch [data-device]').forEach((btn) => {
      const act = btn.dataset.device === state.device;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });
    if (frame) {
      frame.classList.remove('is-desktop', 'is-tablet', 'is-mobile');
      frame.classList.add(`is-${state.device}`);
      frame.dataset.activeSystem = state.system;
    }
    const laptopBase = document.getElementById('sdLaptopBase');
    if (laptopBase) laptopBase.classList.toggle('is-hidden', state.device !== 'desktop');
    if (root) root.dataset.demoTheme = state.theme;
    if (captionText && contextCta) {
      if (state.system === 'suscripciones') {
        captionText.innerHTML =
          '<strong>NubePass · Módulo de Suscripciones y Cobranza</strong><span>Estética Bento + Lima del sistema real: balance, ocupación, grupos familiares, WhatsApp, monitor ampliado y cotizador. Datos 100% ficticios.</span>';
        contextCta.href = waUrl('Hola CRY Studio, probé la demo de NubePass (Suscripciones y Cobranza) y quiero un sistema similar personalizado para mi negocio.');
      } else if (state.system === 'finanzas') {
        captionText.innerHTML =
          '<strong>CapitalPro · Módulo de Finanzas y Préstamos</strong><span>Estética Bento + Lima del sistema real: multi-cartera, salud de cartera, flujo de caja, agenda de cobros y simulador. Datos 100% ficticios.</span>';
        contextCta.href = waUrl('Hola CRY Studio, probé la demo de CapitalPro (Finanzas y Préstamos) y quiero un sistema similar a medida para mi empresa.');
      } else if (state.system === 'pos') {
        captionText.innerHTML =
          '<strong>ComercioPro · Punto de Venta (POS) e Inventario</strong><span>Caja rápida, carrito interactivo, cobro con QR Simple/Efectivo/Tarjeta, descuento automático de stock y tickets. Datos 100% ficticios.</span>';
        contextCta.href = waUrl('Hola CRY Studio, probé la demo de ComercioPro (Ventas y Stock POS) y quiero un sistema a medida para mi tienda.');
      } else {
        captionText.innerHTML =
          '<strong>AgendaPro · Reservas, Turnos y Citas</strong><span>Ideal para clínicas, barberías, spas y estudios: agenda del día, alta rápida de reservas y confirmación por WhatsApp. Datos 100% ficticios.</span>';
        contextCta.href = waUrl('Hola CRY Studio, probé la demo de AgendaPro (Reservas y Citas) y quiero un sistema a medida para mi negocio.');
      }
    }
  }

  function render() {
    if (!root) return;
    syncShellControls();
    if (state.system === 'suscripciones') root.innerHTML = renderNubePass();
    else if (state.system === 'finanzas') root.innerHTML = renderCapitalPro();
    else if (state.system === 'pos') root.innerHTML = renderComercioPro();
    else root.innerHTML = renderAgendaPro();
  }

  document.querySelectorAll('#sysSwitch [data-system]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.system = btn.dataset.system;
      closeModal();
      render();
    });
  });

  document.querySelectorAll('#deviceSwitch [data-device]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.device = btn.dataset.device;
      syncShellControls();
    });
  });

  document.querySelectorAll('[data-jump-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.system = btn.dataset.jumpDemo;
      render();
      const target = document.getElementById('demos');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  const resetBtn = document.getElementById('demoResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const keepSys = state.system;
      const keepDev = state.device;
      const keepTheme = state.theme;
      state = createInitialState();
      state.system = keepSys;
      state.device = keepDev;
      state.theme = keepTheme;
      closeModal();
      render();
      showToast('Demo reiniciada con datos ficticios');
    });
  }

  if (root) {
    root.addEventListener('click', (e) => {
      const el = e.target.closest('button');
      if (!el) return;

      if (el.dataset.toggleTheme) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        render();
        showToast(state.theme === 'light' ? 'Modo Claro activado' : 'Modo Oscuro activado');
        return;
      }
      if (el.dataset.toggleMask) {
        state.hideAmounts = !state.hideAmounts;
        render();
        return;
      }
      if (el.dataset.openAi) {
        const aiCopy = {
          finanzas: '✦ *Análisis CapitalPro Demo*\n• 75% de tu cartera está al día.\n• Prioridad de hoy: Jorge Benítez (Bs. 3.720) y Roberto Cáceres (atraso).\n• Sugerencia: enviar recordatorio automático por WhatsApp antes de las 18:00.',
          suscripciones: '✦ *Análisis NubePass Demo*\n• Ocupación global: 76% (5 plazas libres listas para asignar).\n• 4 clientes por renovar este mes suman Bs. 170.\n• Margen neto estimado: +Bs. 1.690/mes.',
          pos: '✦ *Análisis ComercioPro POS*\n• Producto estrella del turno: Audífonos Studio ANC.\n• Alerta de reposición: Teclado Mecánico 75% (4 uds) y Hub USB-C (5 uds).\n• Sugerencia: activar combo oficina con 8% de descuento.',
          citas: '✦ *Análisis AgendaPro Citas*\n• 2 turnos pendientes de confirmación para esta tarde.\n• Sugerencia: enviar recordatorio WhatsApp en 1 clic para reducir ausencias.'
        };
        openModal(
          'Asistente IA · Resumen en vivo',
          `<div class="dm-wa-bubble">${aiCopy[el.dataset.openAi] || aiCopy.suscripciones}</div><small style="color:#8c8c94">Asistente integrado en nuestros sistemas a medida (datos ficticios).</small>`
        );
        return;
      }

      // Suscripciones
      if (el.dataset.subTab) { state.subTab = el.dataset.subTab; render(); return; }
      if (el.dataset.subPeriod) { state.subPeriod = el.dataset.subPeriod; render(); return; }
      if (el.dataset.subWidget) { state.subWidget = el.dataset.subWidget; render(); return; }
      if (el.dataset.subMonths) { state.subCalcMonths = Number(el.dataset.subMonths); render(); return; }
      if (el.dataset.subFilter) { state.subFilter = el.dataset.subFilter; render(); return; }
      if (el.dataset.subDay) {
        const d = Number(el.dataset.subDay);
        state.subSelectedDay = state.subSelectedDay === d ? null : d;
        render();
        return;
      }
      if (el.dataset.subDayClear) { state.subSelectedDay = null; render(); return; }
      if (el.dataset.subPay) {
        const c = state.subClients.find((x) => x.id === el.dataset.subPay);
        if (c && c.status !== 'ok') {
          c.status = 'ok';
          c.dueLabel = 'Renovado · +1 mes';
          state.subPayments.unshift({
            id: `NP-${3043 + state.subPayments.length}`,
            client: c.name,
            service: c.plan,
            amount: c.amount,
            method: 'QR Simple',
            date: 'Hoy · 25 Dic 2026'
          });
          render();
          showToast(`Cobro registrado · ${c.name} (${fmtBs(c.amount)})`);
        }
        return;
      }
      if (el.dataset.subWa) {
        const c = state.subClients.find((x) => x.id === el.dataset.subWa);
        if (c) {
          openModal('WhatsApp y QR · Vista previa', `<div class="dm-wa-bubble">Hola ${esc(c.name.split(' ')[0])}, te escribimos de *NubePass Demo*.\n\nTu suscripción *${esc(c.plan)}* (${fmtBs(c.amount)}) figura como: *${esc(c.dueLabel)}*.\n\nPuedes renovar con QR Simple para mantener tu acceso activo.</div>`);
        }
        return;
      }
      if (el.dataset.subWaKit) {
        openModal('Kit WhatsApp y QR · Día de cobro', `<div class="dm-wa-bubble">✨ *Recordatorio grupal listo*\n4 clientes con vencimiento próximo suman Bs. 170.\n\nEn producción envías mensajes individuales con tu QR en 1 toque.</div>`);
        return;
      }
      if (el.dataset.subCopyQuote) {
        const q = calcSubQuote();
        openModal('Cotización lista para WhatsApp', `<div class="dm-wa-bubble">✨ *Cotización NubePass Demo*\n• Plan ${state.subCalcMonths} ${state.subCalcMonths === 1 ? 'mes' : 'meses'}: *${fmtBs(q.total)}*\n${q.savings > 0 ? `• Ahorro: ${fmtBs(q.savings)}\n` : ''}• Equivale a ${fmtBs2(q.perMonth)}/mes</div>`);
        return;
      }
      if (el.dataset.subAcc) {
        const a = state.subAccounts.find((x) => x.id === el.dataset.subAcc);
        const members = state.subClients.filter((c) => c.accountId === a?.id);
        if (a) {
          openModal(a.name, `<div class="dm-receipt"><div><span>Servicio</span><strong>${esc(a.service)}</strong></div><div><span>Titular</span><strong>${esc(a.email)}</strong></div><div><span>Ocupación</span><strong>${a.seatsUsed}/${a.seatsMax} plazas</strong></div></div><div class="sn-list">${members.map((m) => `<div class="sn-row"><span style="font-size:12px">${esc(m.name)}</span><strong style="font-size:12px;color:#a5ec6d">${fmtBs(m.amount)}</strong></div>`).join('')}</div>`);
        }
        return;
      }
      if (el.dataset.subReceipt) {
        const p = state.subPayments.find((x) => x.id === el.dataset.subReceipt);
        if (p) {
          openModal(`Recibo ${p.id}`, `<div class="dm-receipt"><div><span>Recibo</span><strong>${esc(p.id)}</strong></div><div><span>Cliente</span><strong>${esc(p.client)}</strong></div><div><span>Servicio</span><strong>${esc(p.service)}</strong></div><div><span>Fecha</span><strong>${esc(p.date)}</strong></div><div><span>Total</span><strong style="color:#a5ec6d">${fmtBs(p.amount)}</strong></div></div>`);
        }
        return;
      }

      // Finanzas
      if (el.dataset.finTab) { state.finTab = el.dataset.finTab; render(); return; }
      if (el.dataset.finPeriod) { state.finPeriod = el.dataset.finPeriod; render(); return; }
      if (el.dataset.finBar !== undefined) { state.finActiveBar = Number(el.dataset.finBar); render(); return; }
      if (el.dataset.finFilter) { state.finFilter = el.dataset.finFilter; render(); return; }
      if (el.dataset.finMode) { state.finCalcMode = el.dataset.finMode; render(); return; }
      if (el.dataset.finPay) {
        const port = state.finPortfolios[state.finPortfolio];
        const l = port.loans.find((x) => x.id === el.dataset.finPay);
        if (l && l.remaining > 0) {
          const pay = Math.min(l.nextInstallment, l.remaining);
          l.remaining = Math.max(0, l.remaining - pay);
          l.paidPct = Math.min(100, Math.round(((l.capital - l.remaining) / l.capital) * 100));
          l.status = 'ok';
          l.due = l.remaining === 0 ? 'Liquidado' : 'Al día · Próx. mes';
          port.flow[port.flow.length - 1].inVal += pay;
          state.finReceipts.unshift({
            id: `RC-${883 + state.finReceipts.length}`,
            client: l.client,
            portfolio: state.finPortfolio,
            amount: pay,
            method: 'QR Simple',
            date: 'Hoy · 25 Dic 2026'
          });
          render();
          showToast(`Cuota cobrada · ${l.client} (${fmtBs(pay)})`);
        }
        return;
      }
      if (el.dataset.finWa) {
        const l = state.finPortfolios[state.finPortfolio].loans.find((x) => x.id === el.dataset.finWa);
        if (l) {
          openModal('Aviso de cuota · WhatsApp', `<div class="dm-wa-bubble">Estimado/a ${esc(l.client)}, le saludamos de *CapitalPro Demo*.\n\nOperación *${esc(l.id)}*:\n• Cuota: *${fmtBs(l.nextInstallment)}*\n• Estado: *${esc(l.due)}*\n• Saldo restante: ${fmtBs(l.remaining)}</div>`);
        }
        return;
      }
      if (el.dataset.finDossier) {
        const l = state.finPortfolios[state.finPortfolio].loans.find((x) => x.id === el.dataset.finDossier);
        if (l) {
          openModal(`Expediente · ${l.client}`, `<div class="dm-receipt"><div><span>Operación</span><strong>${esc(l.id)}</strong></div><div><span>Documento</span><strong>${esc(l.doc)}</strong></div><div><span>Puntaje</span><strong style="color:#a5ec6d">${esc(l.score)}</strong></div><div><span>Capital</span><strong>${fmtBs(l.capital)}</strong></div><div><span>Saldo</span><strong>${fmtBs(l.remaining)}</strong></div></div>`);
        }
        return;
      }
      if (el.dataset.finReceipt) {
        const r = state.finReceipts.find((x) => x.id === el.dataset.finReceipt);
        if (r) {
          openModal(`Comprobante PDF · ${r.id}`, `<div class="dm-receipt"><div><span>Recibo</span><strong>${esc(r.id)}</strong></div><div><span>Titular</span><strong>${esc(r.client)}</strong></div><div><span>Fecha</span><strong>${esc(r.date)}</strong></div><div><span>Monto</span><strong style="color:#a5ec6d">${fmtBs(r.amount)}</strong></div></div>`);
        }
        return;
      }

      // Ventas & Stock (POS)
      if (el.dataset.posTab) { state.posTab = el.dataset.posTab; render(); return; }
      if (el.dataset.posMethod) { state.posPayMethod = el.dataset.posMethod; render(); return; }
      if (el.dataset.posAdd) {
        const prod = state.posProducts.find((p) => p.id === el.dataset.posAdd);
        if (prod && prod.stock > 0) {
          const existing = state.posCart.find((i) => i.id === prod.id);
          const curQty = existing ? existing.qty : 0;
          if (curQty < prod.stock) {
            if (existing) existing.qty += 1;
            else state.posCart.push({ id: prod.id, qty: 1 });
            render();
            showToast(`Agregado · ${prod.name}`);
          } else {
            showToast(`Stock máximo alcanzado (${prod.stock} uds)`);
          }
        }
        return;
      }
      if (el.dataset.posDec) {
        const idx = state.posCart.findIndex((i) => i.id === el.dataset.posDec);
        if (idx >= 0) {
          state.posCart[idx].qty -= 1;
          if (state.posCart[idx].qty <= 0) state.posCart.splice(idx, 1);
          render();
        }
        return;
      }
      if (el.dataset.posCheckout) {
        let total = 0;
        let itemsCount = 0;
        state.posCart.forEach((item) => {
          const p = state.posProducts.find((x) => x.id === item.id);
          if (p) {
            const take = Math.min(p.stock, item.qty);
            p.stock -= take;
            total += p.price * take;
            itemsCount += take;
          }
        });
        if (itemsCount > 0) {
          const ticketId = `VT-${513 + state.posSales.length}`;
          state.posSales.unshift({ id: ticketId, items: itemsCount, total, method: state.posPayMethod, time: 'Hoy · Ahora' });
          state.posCart = [];
          render();
          showToast(`Venta ${ticketId} cobrada · ${fmtBs(total)}`);
          openModal(`Ticket ${ticketId}`, `<div class="dm-receipt"><div><span>Ticket</span><strong>${ticketId}</strong></div><div><span>Artículos</span><strong>${itemsCount} uds</strong></div><div><span>Pago</span><strong>${esc(state.posPayMethod)}</strong></div><div><span>Total</span><strong style="color:#a5ec6d">${fmtBs(total)}</strong></div></div>`);
        }
        return;
      }
      if (el.dataset.posRestock) {
        const p = state.posProducts.find((x) => x.id === el.dataset.posRestock);
        if (p) {
          p.stock += 5;
          render();
          showToast(`Stock repuesto · ${p.name} (${p.stock} uds)`);
        }
        return;
      }

      // Reservas & Citas
      if (el.dataset.citaTab) { state.citasTab = el.dataset.citaTab; render(); return; }
      if (el.dataset.citaConfirm) {
        const c = state.citasList.find((x) => x.id === el.dataset.citaConfirm);
        if (c) {
          c.status = 'confirmada';
          render();
          showToast(`Turno confirmado · ${c.client} (${c.time})`);
        }
        return;
      }
      if (el.dataset.citaWa) {
        const c = state.citasList.find((x) => x.id === el.dataset.citaWa);
        if (c) {
          openModal('Recordatorio de cita · WhatsApp', `<div class="dm-wa-bubble">Hola ${esc(c.client.split(' ')[0])}, te recordamos tu cita en *AgendaPro Demo*.\n\n• Servicio: *${esc(c.service)}*\n• Hora: *${esc(c.time)}*\n• Tarifa: ${fmtBs(c.price)}\n\nResponde *OK* para confirmar asistencia.</div>`);
        }
        return;
      }
      if (el.dataset.citaPickService) {
        state.citasNewService = el.dataset.citaPickService;
        state.citasTab = 'agenda';
        render();
        showToast(`Servicio seleccionado: ${state.citasNewService}`);
        return;
      }
      if (el.dataset.citaAdd) {
        const name = (state.citasNewClient || '').trim() || 'Luciana Méndez';
        const svc = state.citasServices.find((s) => s.name === state.citasNewService) || state.citasServices[0];
        state.citasList.push({
          id: `CT-0${state.citasList.length + 1}`,
          time: state.citasNewTime || '17:00',
          client: name,
          service: svc.name,
          price: svc.price,
          status: 'confirmada'
        });
        state.citasNewClient = '';
        render();
        showToast(`Reserva agendada · ${name} (${state.citasNewTime})`);
      }
    });

    root.addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.finPortfolio) {
        state.finPortfolio = t.value;
        state.finQuery = '';
        state.finFilter = 'all';
        render();
        showToast(`Cartera activa: ${state.finPortfolios[state.finPortfolio].label}`);
        return;
      }
      if (t.dataset.citaInput === 'service') state.citasNewService = t.value;
      if (t.dataset.citaInput === 'time') state.citasNewTime = t.value;
    });

    root.addEventListener('input', (e) => {
      const t = e.target;
      if (t.dataset.subDiscount) {
        state.subCalcDiscount = Number(t.value);
        const lbl = root.querySelector('#subDiscLbl');
        const out = root.querySelector('#subCalcOut');
        if (lbl) lbl.textContent = `${state.subCalcDiscount}%`;
        if (out) {
          const q = calcSubQuote();
          out.innerHTML = `<small>Cotización sugerida (${state.subCalcMonths} ${state.subCalcMonths === 1 ? 'mes' : 'meses'})</small><strong>${fmtBs(q.total)}</strong><small>${fmtBs2(q.perMonth)}/mes${q.savings > 0 ? ` · Ahorro ${fmtBs(q.savings)}` : ''}</small>`;
        }
        return;
      }
      if (t.dataset.finCalc) {
        if (t.dataset.finCalc === 'amount') state.finCalcAmount = Number(t.value);
        if (t.dataset.finCalc === 'months') state.finCalcMonths = Number(t.value);
        if (t.dataset.finCalc === 'rate') state.finCalcRate = Number(t.value);
        const sim = calcFinLoan();
        const a = root.querySelector('#finAmtLbl');
        const m = root.querySelector('#finMonLbl');
        const r = root.querySelector('#finRateLbl');
        const out = root.querySelector('#finCalcOut');
        const rows = root.querySelector('#finCalcRows');
        if (a) a.textContent = fmtBs(state.finCalcAmount);
        if (m) m.textContent = `${state.finCalcMonths} meses`;
        if (r) r.textContent = `${Number(state.finCalcRate).toFixed(1)}%`;
        if (out) out.innerHTML = `<small>Cuota mensual aproximada</small><strong>${fmtBs2(sim.monthly)}</strong><small>Interés: ${fmtBs(Math.round(sim.interest))} · Total: ${fmtBs(Math.round(sim.total))}</small>`;
        if (rows) rows.innerHTML = [1, 2, 3].map((idx) => `<div class="sn-row"><span style="font-size:11.5px;color:var(--sn-muted)">Cuota #${idx}</span><strong style="font-size:12px;color:var(--sn-text-strong)">${fmtBs2(sim.monthly)}</strong></div>`).join('');
        return;
      }
      if (t.dataset.subSearch) {
        const pos = t.selectionStart;
        state.subQuery = t.value;
        render();
        const inp = root.querySelector('[data-sub-search]');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
        return;
      }
      if (t.dataset.finSearch) {
        const pos = t.selectionStart;
        state.finQuery = t.value;
        render();
        const inp = root.querySelector('[data-fin-search]');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
        return;
      }
      if (t.dataset.posSearch) {
        const pos = t.selectionStart;
        state.posQuery = t.value;
        render();
        const inp = root.querySelector('[data-pos-search]');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
        return;
      }
      if (t.dataset.citaInput === 'client') {
        state.citasNewClient = t.value;
      }
    });
  }

  // Video ambiental lazy + pausa marquee + pausa en pestaña oculta
  const ambientVideo = document.getElementById('sdAmbientVideo');
  if (ambientVideo && ambientVideo.dataset.src) {
    let ambVisible = false;
    const syncAmb = () => {
      if (ambVisible && !document.hidden) {
        if (!ambientVideo.src) {
          ambientVideo.src = ambientVideo.dataset.src;
          ambientVideo.addEventListener('canplay', () => ambientVideo.classList.add('is-ready'), { once: true });
        }
        ambientVideo.play().catch(() => {});
      } else if (ambientVideo.src) {
        ambientVideo.pause();
      }
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        ambVisible = entries.some((en) => en.isIntersecting);
        syncAmb();
      }, { rootMargin: '40px 0px', threshold: 0.02 });
      obs.observe(ambientVideo);
    } else {
      ambVisible = true;
      syncAmb();
    }
    document.addEventListener('visibilitychange', syncAmb);
  }

  const marqueeEl = document.getElementById('sdMarquee');
  if (marqueeEl && 'IntersectionObserver' in window) {
    const mObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => marqueeEl.classList.toggle('is-paused', !en.isIntersecting));
    });
    mObs.observe(marqueeEl);
  }

  document.querySelectorAll('.sd-glass-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      document.querySelectorAll('.sd-glass-card').forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
    });
  });

  document.querySelectorAll('.sd-step-card').forEach((card) => {
    const activate = () => {
      document.querySelectorAll('.sd-step-card').forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
    };
    card.addEventListener('mouseenter', activate);
    card.addEventListener('click', activate);
    card.addEventListener('focus', activate);
  });

  const mobileBar = document.querySelector('.mobile-pillar-bar');
  const activeMobileLink = mobileBar ? mobileBar.querySelector('.mobile-pillar-link.is-active') : null;
  if (mobileBar && activeMobileLink) {
    mobileBar.scrollLeft = Math.max(0, activeMobileLink.offsetLeft - (mobileBar.clientWidth - activeMobileLink.offsetWidth) / 2);
  }

  render();
})();

/* ============================================================
   CRY STUDIO — Motor Interactivo de Demos (100% Datos Ficticios)
   1. NubePass — Sistema de Suscripciones & Cobranza
   2. CapitalPro — Sistema de Finanzas & Préstamos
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

  const fmtBs = (num) => {
    const n = Number(num) || 0;
    return `Bs. ${n.toLocaleString('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const fmtBs2 = (num) => {
    const n = Number(num) || 0;
    return `Bs. ${n.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const initials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();

  // Iconos SVG limpios (trazo 1.85px)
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
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>'
  };

  /* ============================================================
     DATOS 100% FICTICIOS (sin ninguna persona o empresa real)
     ============================================================ */
  function createInitialState() {
    return {
      system: 'suscripciones', // 'suscripciones' | 'finanzas'
      device: window.innerWidth <= 640 ? 'mobile' : 'desktop',
      subTab: 'inicio',
      subWidget: 'calendar', // 'calendar' | 'calc'
      subCalcMonths: 3,
      subCalcDiscount: 0,
      subFilter: 'all',
      subQuery: '',
      subSelectedDay: null,
      subAccounts: [
        { id: 'acc-1', name: 'Google AI Pro · Grupo Norte', service: '5 TB + Gemini Pro', email: 'norte.demo@correo.bo', seatsUsed: 4, seatsMax: 5, credits: '850 / 1.000', status: 'Activa' },
        { id: 'acc-2', name: 'Streaming 4K · Familia B', service: 'Ultra HD + 4 pantallas', email: 'familia.b.demo@correo.bo', seatsUsed: 5, seatsMax: 5, credits: 'Ilimitado', status: 'Llena' },
        { id: 'acc-3', name: 'Suite Creativa · Studio C', service: 'Diseño + Nube IA', email: 'studio.c.demo@correo.bo', seatsUsed: 3, seatsMax: 5, credits: '600 / 1.000', status: 'Activa' },
        { id: 'acc-4', name: 'Música Hi-Fi · Grupo D', service: 'Plan Familiar Lossless', email: 'audio.d.demo@correo.bo', seatsUsed: 4, seatsMax: 6, credits: 'Sin límite', status: 'Activa' }
      ],
      subClients: [
        { id: 'sc-1', name: 'Valeria Mendoza', email: 'valeria.m@ejemplo.bo', phone: '+591 700-11021', accountId: 'acc-1', plan: 'Google AI Pro · 5 TB', amount: 30, dueDay: 25, dueLabel: 'Hoy · 25 Dic', status: 'warn' },
        { id: 'sc-2', name: 'Diego Villarroel', email: 'diego.v@ejemplo.bo', phone: '+591 700-22048', accountId: 'acc-3', plan: 'Suite Creativa IA', amount: 80, dueDay: 22, dueLabel: 'Venció 22 Dic', status: 'bad' },
        { id: 'sc-3', name: 'Camila Rojas', email: 'camila.r@ejemplo.bo', phone: '+591 700-33092', accountId: 'acc-1', plan: 'Google AI Pro · 5 TB', amount: 30, dueDay: 28, dueLabel: 'Vence 28 Dic', status: 'warn' },
        { id: 'sc-4', name: 'Andrés Paredes', email: 'andres.p@ejemplo.bo', phone: '+591 700-44105', accountId: 'acc-2', plan: 'Streaming 4K', amount: 35, dueDay: 14, dueLabel: 'Al día · 14 Ene', status: 'ok' },
        { id: 'sc-5', name: 'Lucía Fernández', email: 'lucia.f@ejemplo.bo', phone: '+591 700-55188', accountId: 'acc-3', plan: 'Plan Total + Flow', amount: 150, dueDay: 18, dueLabel: 'Al día · 18 Ene', status: 'ok' },
        { id: 'sc-6', name: 'Mateo Salvatierra', email: 'mateo.s@ejemplo.bo', phone: '+591 700-66203', accountId: 'acc-4', plan: 'Música Hi-Fi', amount: 25, dueDay: 10, dueLabel: 'Al día · 10 Ene', status: 'ok' },
        { id: 'sc-7', name: 'Sofía Arteaga', email: 'sofia.a@ejemplo.bo', phone: '+591 700-77314', accountId: 'acc-1', plan: 'Google AI Pro · 5 TB', amount: 30, dueDay: 27, dueLabel: 'Vence 27 Dic', status: 'warn' },
        { id: 'sc-8', name: 'Gabriel Gutiérrez', email: 'gabriel.g@ejemplo.bo', phone: '+591 700-88409', accountId: 'acc-2', plan: 'Streaming 4K', amount: 35, dueDay: 21, dueLabel: 'Al día · 21 Ene', status: 'ok' }
      ],
      subPayments: [
        { id: 'NP-3042', client: 'Lucía Fernández', service: 'Plan Total + Flow', amount: 150, method: 'QR Simple', date: '24 Dic 2026' },
        { id: 'NP-3041', client: 'Gabriel Gutiérrez', service: 'Streaming 4K', amount: 35, method: 'Transferencia', date: '23 Dic 2026' },
        { id: 'NP-3040', client: 'Andrés Paredes', service: 'Streaming 4K', amount: 35, method: 'QR Simple', date: '21 Dic 2026' },
        { id: 'NP-3039', client: 'Mateo Salvatierra', service: 'Música Hi-Fi', amount: 25, method: 'QR Simple', date: '19 Dic 2026' }
      ],
      subWaitlist: 3,

      // Estado CapitalPro (Finanzas & Préstamos)
      finTab: 'inicio',
      finPortfolio: 'comercial', // 'comercial' | 'personal'
      finPeriod: 'mes', // 'mes' | 'trimestre' | 'anio'
      finFilter: 'all',
      finQuery: '',
      finCalcAmount: 20000,
      finCalcMonths: 12,
      finCalcRate: 3.0,
      finCalcMode: 'frances', // 'frances' | 'simple'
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
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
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
     RENDER NUBEPASS (Suscripciones & Cobranza)
     ============================================================ */
  function getSubStats() {
    const monthRev = state.subPayments.reduce((a, p) => a + p.amount, 0) + 1935;
    const seatsUsed = state.subAccounts.reduce((a, x) => a + x.seatsUsed, 0);
    const seatsMax = state.subAccounts.reduce((a, x) => a + x.seatsMax, 0);
    const dueCount = state.subClients.filter((c) => c.status === 'warn' || c.status === 'bad').length;
    return { monthRev, seatsUsed, seatsMax, dueCount };
  }

  function calcSubQuote() {
    const basePrices = { 1: 30, 3: 85, 6: 165, 12: 310 };
    const base = basePrices[state.subCalcMonths] || state.subCalcMonths * 30;
    const total = Math.round(base * (1 - state.subCalcDiscount / 100));
    const list = state.subCalcMonths * 30;
    const savings = Math.max(0, list - total);
    const perMonth = total / state.subCalcMonths;
    return { total, savings, perMonth };
  }

  function renderSubCalendarMini() {
    const marks = {};
    state.subClients.forEach((c) => {
      if (c.status === 'bad') marks[c.dueDay] = 'bad';
      else if (c.status === 'warn' && marks[c.dueDay] !== 'bad') marks[c.dueDay] = 'warn';
      else if (!marks[c.dueDay]) marks[c.dueDay] = 'ok';
    });
    const days = [];
    // Diciembre 2026 empieza martes -> 1 espacio vacío (Lun=0)
    days.push('<span></span>');
    for (let d = 1; d <= 31; d++) {
      const m = marks[d];
      const cls = [
        'da-cal-day',
        d === 25 ? 'is-today' : '',
        state.subSelectedDay === d ? 'is-selected' : ''
      ].filter(Boolean).join(' ');
      days.push(
        `<button type="button" class="${cls}" data-sub-day="${d}">${d}${m ? `<i class="dot-${m}"></i>` : ''}</button>`
      );
    }
    return `
      <div class="da-cal-head">
        <span>Diciembre 2026</span>
        ${state.subSelectedDay ? `<button type="button" class="da-pill-btn" data-sub-day-clear="1">Ver todos</button>` : '<small style="color:#82828d">Hoy: 25</small>'}
      </div>
      <div class="da-cal-weekdays"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
      <div class="da-cal-grid">${days.join('')}</div>
    `;
  }

  function renderSubCalcWidget() {
    const q = calcSubQuote();
    return `
      <div class="da-calc">
        <div class="da-calc-plans">
          ${[1, 3, 6, 12].map((m) => `<button type="button" class="da-calc-plan ${state.subCalcMonths === m ? 'is-active' : ''}" data-sub-months="${m}">${m === 12 ? '1 año' : `${m}m`}</button>`).join('')}
        </div>
        <div class="da-calc-field">
          <label><span>Descuento fidelidad</span><strong id="subDiscLbl">${state.subCalcDiscount}%</strong></label>
          <input type="range" min="0" max="20" step="5" value="${state.subCalcDiscount}" data-sub-discount="1" />
        </div>
        <div class="da-calc-result" id="subCalcOut">
          <small>Total sugerido (${state.subCalcMonths} ${state.subCalcMonths === 1 ? 'mes' : 'meses'})</small>
          <strong>${fmtBs(q.total)}</strong>
          <small>Equivale a ${fmtBs2(q.perMonth)}/mes${q.savings > 0 ? ` · Ahorro ${fmtBs(q.savings)}` : ''}</small>
        </div>
        <button type="button" class="da-action-btn da-action-btn--wa" style="justify-content:center;padding:8px" data-sub-copy-quote="1">${IC.wa} <span>Previsualizar cotización</span></button>
      </div>
    `;
  }

  function renderSubClientRow(c) {
    const statusMap = {
      ok: ['Al día', 'da-status--ok'],
      warn: ['Por vencer', 'da-status--warn'],
      bad: ['Vencido', 'da-status--bad']
    };
    const [lbl, cls] = statusMap[c.status];
    return `
      <div class="da-row">
        <div class="da-row__left">
          <div class="da-avatar">${initials(c.name)}</div>
          <div class="da-row__info">
            <strong>${esc(c.name)}</strong>
            <small>${esc(c.plan)} · ${esc(c.dueLabel)}</small>
          </div>
        </div>
        <div class="da-row__right">
          <span class="da-status ${cls}">${lbl}</span>
          <strong style="font-size:0.74rem;color:#fff">${fmtBs(c.amount)}</strong>
          ${c.status !== 'ok' ? `<button type="button" class="da-action-btn da-action-btn--pay" data-sub-pay="${c.id}">Cobrar</button>` : ''}
          <button type="button" class="da-action-btn da-action-btn--wa" data-sub-wa="${c.id}" title="Ver mensaje automático">${IC.wa}</button>
        </div>
      </div>
    `;
  }

  function renderSubContent(stats) {
    const tab = state.subTab;

    if (tab === 'inicio') {
      const pendingList = state.subClients
        .filter((c) => (state.subSelectedDay ? c.dueDay === state.subSelectedDay : c.status !== 'ok'))
        .slice(0, 4);
      return `
        <div class="da-home-grid">
          <div class="da-col">
            <div class="da-kpis">
              <div class="da-kpi">
                <span>Ingresos del mes</span>
                <strong>${fmtBs(stats.monthRev)}</strong>
                <em class="is-ok">+18% vs mes ant.</em>
              </div>
              <div class="da-kpi">
                <span>Plazas ocupadas</span>
                <strong>${stats.seatsUsed}/${stats.seatsMax}</strong>
                <em>${Math.round((stats.seatsUsed / stats.seatsMax) * 100)}% ocupación</em>
              </div>
              <div class="da-kpi">
                <span>Por cobrar / hoy</span>
                <strong>${stats.dueCount}</strong>
                <em class="${stats.dueCount > 0 ? 'is-warn' : 'is-ok'}">${stats.dueCount > 0 ? 'Requiere seguimiento' : 'Todo al día'}</em>
              </div>
              <div class="da-kpi">
                <span>Lista de espera</span>
                <strong>${state.subWaitlist}</strong>
                <em>Interesados activos</em>
              </div>
            </div>

            <div class="da-card">
              <div class="da-card__head">
                <h4>${state.subSelectedDay ? `Vencimientos del ${state.subSelectedDay} Dic` : 'Próximos cobros y alertas'}</h4>
                <small>Acción en 1 clic</small>
              </div>
              <div class="da-list">
                ${pendingList.length ? pendingList.map(renderSubClientRow).join('') : '<div style="padding:14px;text-align:center;color:#86efac;font-size:0.78rem">✓ Sin cobros pendientes en esta vista.</div>'}
              </div>
            </div>

            <div class="da-card">
              <div class="da-card__head">
                <h4>Cuentas y grupos familiares</h4>
                <button type="button" class="da-pill-btn" data-sub-tab="cuentas">Ver todas</button>
              </div>
              <div class="da-cards-2">
                ${state.subAccounts.slice(0, 2).map((a) => {
                  const pct = Math.round((a.seatsUsed / a.seatsMax) * 100);
                  return `
                    <div class="da-account-card">
                      <div class="da-account-card__top">
                        <div><strong>${esc(a.name)}</strong><small>${esc(a.service)}</small></div>
                        <span class="da-status ${pct === 100 ? 'da-status--warn' : 'da-status--ok'}">${a.seatsUsed}/${a.seatsMax}</span>
                      </div>
                      <div class="da-progress"><i class="${pct === 100 ? 'is-full' : ''}" style="width:${pct}%"></i></div>
                      <div class="da-account-meta"><span>Créditos IA</span><strong>${esc(a.credits)}</strong></div>
                    </div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <aside class="da-col">
            <div class="da-card">
              <div class="da-card__head">
                <h4>Monitor rápido</h4>
                <div class="da-pills">
                  <button type="button" class="da-pill-btn ${state.subWidget === 'calendar' ? 'is-active' : ''}" data-sub-widget="calendar">Agenda</button>
                  <button type="button" class="da-pill-btn ${state.subWidget === 'calc' ? 'is-active' : ''}" data-sub-widget="calc">Cotizar</button>
                </div>
              </div>
              ${state.subWidget === 'calendar' ? renderSubCalendarMini() : renderSubCalcWidget()}
            </div>
          </aside>
        </div>
      `;
    }

    if (tab === 'cuentas') {
      return `
        <div class="da-cards-2">
          ${state.subAccounts.map((a) => {
            const pct = Math.round((a.seatsUsed / a.seatsMax) * 100);
            const members = state.subClients.filter((c) => c.accountId === a.id);
            return `
              <div class="da-account-card">
                <div class="da-account-card__top">
                  <div>
                    <strong>${esc(a.name)}</strong>
                    <small>${esc(a.email)}</small>
                  </div>
                  <span class="da-status ${pct === 100 ? 'da-status--warn' : 'da-status--ok'}">${esc(a.status)}</span>
                </div>
                <div class="da-account-meta"><span>${esc(a.service)}</span><strong>${a.seatsUsed}/${a.seatsMax} plazas</strong></div>
                <div class="da-progress"><i class="${pct === 100 ? 'is-full' : ''}" style="width:${pct}%"></i></div>
                <div class="da-account-meta"><span>Créditos IA</span><strong>${esc(a.credits)}</strong></div>
                <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;border-top:1px solid #23232c">
                  <small style="color:#82828d">${members.length} miembros visibles</small>
                  <button type="button" class="da-action-btn" data-sub-acc="${a.id}">Ver grupo</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (tab === 'clientes') {
      const q = state.subQuery.trim().toLowerCase();
      const filtered = state.subClients.filter((c) => {
        const matchFilter = state.subFilter === 'all' || c.status === state.subFilter;
        const matchQ = !q || c.name.toLowerCase().includes(q) || c.plan.toLowerCase().includes(q);
        return matchFilter && matchQ;
      });
      return `
        <div class="da-toolbar-in">
          <input type="search" class="da-search" placeholder="Buscar cliente o plan..." value="${esc(state.subQuery)}" data-sub-search="1" />
          <div class="da-pills">
            ${[['all', 'Todos'], ['ok', 'Al día'], ['warn', 'Por vencer'], ['bad', 'Vencido']]
              .map(([id, lbl]) => `<button type="button" class="da-pill-btn ${state.subFilter === id ? 'is-active' : ''}" data-sub-filter="${id}">${lbl}</button>`)
              .join('')}
          </div>
        </div>
        <div class="da-list">
          ${filtered.length ? filtered.map(renderSubClientRow).join('') : '<div class="da-card" style="text-align:center;color:#82828d">Sin resultados para ese filtro.</div>'}
        </div>
      `;
    }

    if (tab === 'pagos') {
      return `
        <div class="da-card">
          <div class="da-card__head">
            <h4>Historial de renovaciones</h4>
            <small>${state.subPayments.length} comprobantes</small>
          </div>
          <div class="da-list">
            ${state.subPayments.map((p) => `
              <div class="da-row">
                <div class="da-row__left">
                  <div class="da-avatar" style="background:#17241d;border-color:#294934;color:#86efac">${IC.check}</div>
                  <div class="da-row__info">
                    <strong>${esc(p.client)}</strong>
                    <small>${esc(p.id)} · ${esc(p.service)} · ${esc(p.method)} · ${esc(p.date)}</small>
                  </div>
                </div>
                <div class="da-row__right">
                  <strong style="color:#86efac;font-size:0.8rem">${fmtBs(p.amount)}</strong>
                  <button type="button" class="da-action-btn" data-sub-receipt="${esc(p.id)}">${IC.file} Recibo</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // calendario
    const dayItems = state.subClients.filter((c) => !state.subSelectedDay || c.dueDay === state.subSelectedDay);
    return `
      <div class="da-home-grid">
        <div class="da-card">${renderSubCalendarMini()}</div>
        <div class="da-card">
          <div class="da-card__head">
            <h4>${state.subSelectedDay ? `Día ${state.subSelectedDay} Dic` : 'Todos los vencimientos'}</h4>
            <small>${dayItems.length} registros</small>
          </div>
          <div class="da-list">
            ${dayItems.slice(0, 5).map(renderSubClientRow).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderNubePass() {
    const stats = getSubStats();
    const navItems = [
      ['inicio', 'Inicio', IC.home, 0],
      ['cuentas', 'Cuentas', IC.layers, 0],
      ['clientes', 'Clientes', IC.users, stats.dueCount],
      ['pagos', 'Pagos', IC.wallet, 0],
      ['calendario', 'Agenda', IC.calendar, 0]
    ];
    const titles = {
      inicio: ['Inicio · Resumen operativo', 'Control de suscripciones familiares y cobranza'],
      cuentas: ['Cuentas y grupos', 'Plazas disponibles, titulares y créditos IA'],
      clientes: ['Directorio de clientes', 'Filtra, cobra +1 mes o envía aviso por WhatsApp'],
      pagos: ['Pagos y recibos', 'Comprobantes emitidos en tiempo real'],
      calendario: ['Calendario de vencimientos', 'Toca un día marcado para filtrar renovaciones']
    };
    const [tTitle, tSub] = titles[state.subTab];

    if (urlText) urlText.textContent = `nubepass-demo.app / ${state.subTab}`;

    return `
      <div class="da-shell">
        <aside class="da-sidebar">
          <div class="da-brand">
            <div class="da-brand__logo da-brand__logo--sub">NP</div>
            <div class="da-brand__meta">
              <strong>NubePass</strong>
              <span>Suscripciones · Demo</span>
            </div>
          </div>
          <div class="da-nav-cap">Gestión</div>
          <nav class="da-nav" aria-label="Menú NubePass">
            ${navItems.map(([id, lbl, icon, badge]) => `
              <button type="button" class="da-nav-btn ${state.subTab === id ? 'is-active' : ''}" data-sub-tab="${id}" title="${lbl}">
                ${icon}<span>${lbl}</span>
                ${badge > 0 ? `<em class="da-nav-badge" style="font-style:normal">${badge}</em>` : ''}
              </button>
            `).join('')}
          </nav>
          <div class="da-side-user">
            <div class="da-avatar">AD</div>
            <div class="da-side-user__txt">
              <strong>Admin Demo</strong>
              <small>Datos ficticios</small>
            </div>
          </div>
        </aside>

        <div class="da-main">
          <div class="da-topbar">
            <div class="da-topbar__title">
              <strong>${tTitle}</strong>
              <span>${tSub}</span>
            </div>
            <div class="da-topbar__actions">
              <button type="button" class="da-quick-btn" data-sub-quick-calc="1">
                ${IC.calc}<span>Cotizador</span>
              </button>
            </div>
          </div>
          <div class="da-content">${renderSubContent(stats)}</div>
        </div>

        <nav class="da-bottom-nav" aria-label="Navegación móvil NubePass">
          ${navItems.map(([id, lbl, icon]) => `
            <button type="button" class="da-bnav-btn ${state.subTab === id ? 'is-active' : ''}" data-sub-tab="${id}">
              ${icon}<span>${lbl}</span>
            </button>
          `).join('')}
        </nav>
      </div>
    `;
  }

  /* ============================================================
     RENDER CAPITALPRO (Finanzas & Préstamos)
     ============================================================ */
  function calcFinLoan() {
    const P = Number(state.finCalcAmount) || 0;
    const n = Number(state.finCalcMonths) || 12;
    const r = (Number(state.finCalcRate) || 0) / 100;
    let monthly = 0;
    let total = 0;
    if (state.finCalcMode === 'frances') {
      if (r === 0) monthly = P / n;
      else monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      total = monthly * n;
    } else {
      const interest = P * r * n;
      total = P + interest;
      monthly = total / n;
    }
    return { monthly, total, interest: total - P };
  }

  function renderFinDonut(loans) {
    const ok = loans.filter((l) => l.status === 'ok').length;
    const warn = loans.filter((l) => l.status === 'warn').length;
    const bad = loans.filter((l) => l.status === 'bad').length;
    const total = Math.max(1, loans.length);
    const C = 2 * Math.PI * 38;
    const pOk = (ok / total) * C;
    const pWarn = (warn / total) * C;
    const pBad = (bad / total) * C;
    const onTimePct = Math.round(((ok + warn) / total) * 100);
    return `
      <div class="da-donut-wrap">
        <svg viewBox="0 0 100 100" class="da-donut-svg" aria-label="Composición de cartera">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#22222a" stroke-width="11"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#6ac58b" stroke-width="11" stroke-dasharray="${pOk} ${C}" stroke-dashoffset="0" transform="rotate(-90 50 50)"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#e2b878" stroke-width="11" stroke-dasharray="${pWarn} ${C}" stroke-dashoffset="${-pOk}" transform="rotate(-90 50 50)"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#dc7779" stroke-width="11" stroke-dasharray="${pBad} ${C}" stroke-dashoffset="${-(pOk + pWarn)}" transform="rotate(-90 50 50)"/>
          <text x="50" y="48" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">${onTimePct}%</text>
          <text x="50" y="61" text-anchor="middle" fill="#82828d" font-size="8">Sana</text>
        </svg>
        <div class="da-legend">
          <div><span><i style="background:#6ac58b"></i>Al día</span><strong>${ok}</strong></div>
          <div><span><i style="background:#e2b878"></i>Por vencer</span><strong>${warn}</strong></div>
          <div><span><i style="background:#dc7779"></i>En atraso</span><strong>${bad}</strong></div>
        </div>
      </div>
    `;
  }

  function renderFinFlow(flow) {
    const maxV = Math.max(...flow.map((f) => Math.max(f.inVal, f.outVal)), 1);
    return `
      <div class="da-flow-bars">
        ${flow.map((f) => `
          <div class="da-flow-col">
            <div class="da-flow-pair">
              <i class="bar-in" style="height:${Math.round((f.inVal / maxV) * 100)}%" title="Cobros ${fmtBs(f.inVal)}"></i>
              <i class="bar-out" style="height:${Math.round((f.outVal / maxV) * 100)}%" title="Colocación ${fmtBs(f.outVal)}"></i>
            </div>
            <small>${f.m}</small>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderFinLoanRow(l) {
    const map = { ok: ['Al día', 'da-status--ok'], warn: ['Por vencer', 'da-status--warn'], bad: ['Atraso', 'da-status--bad'] };
    const [lbl, cls] = map[l.status];
    return `
      <div class="da-row">
        <div class="da-row__left">
          <div class="da-avatar">${initials(l.client)}</div>
          <div class="da-row__info">
            <strong>${esc(l.client)}</strong>
            <small>${esc(l.id)} · Cuota ${fmtBs(l.nextInstallment)} · ${esc(l.due)}</small>
          </div>
        </div>
        <div class="da-row__right">
          <span class="da-status ${cls}">${lbl}</span>
          ${l.remaining > 0 ? `<button type="button" class="da-action-btn da-action-btn--pay" data-fin-pay="${l.id}">Cobrar</button>` : ''}
          <button type="button" class="da-action-btn da-action-btn--wa" data-fin-wa="${l.id}" title="Enviar recordatorio">${IC.wa}</button>
        </div>
      </div>
    `;
  }

  function renderFinContent(port) {
    const loans = port.loans;
    const totalCapital = loans.reduce((a, l) => a + l.capital, 0);
    const totalRemaining = loans.reduce((a, l) => a + l.remaining, 0);
    const periodFactor = state.finPeriod === 'mes' ? 1 : state.finPeriod === 'trimestre' ? 2.8 : 9.6;
    const collected = Math.round(port.flow[port.flow.length - 1].inVal * periodFactor);
    const tab = state.finTab;

    if (tab === 'inicio') {
      return `
        <div class="da-col">
          <div class="da-kpis">
            <div class="da-kpi">
              <span>Capital colocado</span>
              <strong>${fmtBs(totalCapital)}</strong>
              <em>${loans.length} créditos activos</em>
            </div>
            <div class="da-kpi">
              <span>Saldo por cobrar</span>
              <strong>${fmtBs(totalRemaining)}</strong>
              <em class="is-ok">${Math.round((1 - totalRemaining / Math.max(1, totalCapital)) * 100)}% recuperado</em>
            </div>
            <div class="da-kpi">
              <span>Cobros (${state.finPeriod === 'mes' ? 'Mes' : state.finPeriod === 'trimestre' ? 'Trim.' : 'Año'})</span>
              <strong>${fmtBs(collected)}</strong>
              <em class="is-ok">+12.4% meta</em>
            </div>
            <div class="da-kpi">
              <span>Alertas / mora</span>
              <strong>${loans.filter((l) => l.status === 'bad').length}</strong>
              <em class="${loans.some((l) => l.status === 'bad') ? 'is-bad' : 'is-ok'}">${loans.some((l) => l.status === 'bad') ? 'Seguimiento activo' : 'Cartera limpia'}</em>
            </div>
          </div>

          <div class="da-charts-row">
            <div class="da-card">
              <div class="da-card__head">
                <h4>Salud de cartera</h4>
                <small>${esc(port.label)}</small>
              </div>
              ${renderFinDonut(loans)}
            </div>

            <div class="da-card">
              <div class="da-card__head">
                <h4>Flujo de caja</h4>
                <div class="da-pills">
                  ${[['mes', 'Mes'], ['trimestre', 'Trim.'], ['anio', 'Año']]
                    .map(([id, lbl]) => `<button type="button" class="da-pill-btn ${state.finPeriod === id ? 'is-active' : ''}" data-fin-period="${id}">${lbl}</button>`)
                    .join('')}
                </div>
              </div>
              ${renderFinFlow(port.flow)}
            </div>
          </div>

          <div class="da-card">
            <div class="da-card__head">
              <h4>Próximos vencimientos</h4>
              <button type="button" class="da-pill-btn" data-fin-tab="prestamos">Ver préstamos</button>
            </div>
            <div class="da-list">${loans.map(renderFinLoanRow).join('')}</div>
          </div>
        </div>
      `;
    }

    if (tab === 'prestamos') {
      return `
        <div class="da-cards-2">
          ${loans.map((l) => {
            const map = { ok: ['Al día', 'da-status--ok'], warn: ['Por vencer', 'da-status--warn'], bad: ['En atraso', 'da-status--bad'] };
            const [lbl, cls] = map[l.status];
            return `
              <div class="da-account-card">
                <div class="da-account-card__top">
                  <div>
                    <strong>${esc(l.client)}</strong>
                    <small>${esc(l.id)} · ${esc(l.doc)}</small>
                  </div>
                  <span class="da-status ${cls}">${lbl}</span>
                </div>
                <div class="da-account-meta"><span>Capital ${fmtBs(l.capital)}</span><strong>Saldo ${fmtBs(l.remaining)}</strong></div>
                <div class="da-progress"><i class="${l.paidPct >= 80 ? 'is-full' : ''}" style="width:${l.paidPct}%"></i></div>
                <div class="da-account-meta"><span>Amortizado ${l.paidPct}% · ${l.rate}%/mes</span><strong>Cuota ${l.installments}</strong></div>
                <div style="display:flex;gap:6px;padding-top:4px;border-top:1px solid #23232c">
                  ${l.remaining > 0 ? `<button type="button" class="da-action-btn da-action-btn--pay" style="flex:1;justify-content:center" data-fin-pay="${l.id}">Registrar pago ${fmtBs(l.nextInstallment)}</button>` : `<span class="da-status da-status--ok" style="flex:1;justify-content:center">Liquidado</span>`}
                  <button type="button" class="da-action-btn" data-fin-dossier="${l.id}">Ficha</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (tab === 'clientes') {
      const q = state.finQuery.trim().toLowerCase();
      const list = loans.filter((l) => {
        const mf = state.finFilter === 'all' || (state.finFilter === 'ok' ? l.status === 'ok' : l.status !== 'ok');
        const mq = !q || l.client.toLowerCase().includes(q) || l.doc.toLowerCase().includes(q);
        return mf && mq;
      });
      return `
        <div class="da-toolbar-in">
          <input type="search" class="da-search" placeholder="Buscar titular o C.I./NIT..." value="${esc(state.finQuery)}" data-fin-search="1" />
          <div class="da-pills">
            ${[['all', 'Todos'], ['ok', 'Al día'], ['risk', 'Seguimiento']]
              .map(([id, lbl]) => `<button type="button" class="da-pill-btn ${state.finFilter === id ? 'is-active' : ''}" data-fin-filter="${id}">${lbl}</button>`)
              .join('')}
          </div>
        </div>
        <div class="da-list">
          ${list.map((l) => `
            <div class="da-row">
              <div class="da-row__left">
                <div class="da-avatar">${initials(l.client)}</div>
                <div class="da-row__info">
                  <strong>${esc(l.client)}</strong>
                  <small>${esc(l.doc)} · Puntaje ${esc(l.score)}</small>
                </div>
              </div>
              <div class="da-row__right">
                <span class="da-status da-status--neutral">${fmtBs(l.remaining)}</span>
                <button type="button" class="da-action-btn" data-fin-dossier="${l.id}">Expediente</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (tab === 'cobros') {
      const recs = state.finReceipts.filter((r) => r.portfolio === state.finPortfolio);
      return `
        <div class="da-col">
          <div class="da-card">
            <div class="da-card__head">
              <h4>Cola de cobranza del periodo</h4>
              <small>${loans.filter((l) => l.remaining > 0).length} pendientes</small>
            </div>
            <div class="da-list">${loans.map(renderFinLoanRow).join('')}</div>
          </div>
          <div class="da-card">
            <div class="da-card__head">
              <h4>Comprobantes recientes</h4>
              <small>${recs.length} emitidos</small>
            </div>
            <div class="da-list">
              ${recs.map((r) => `
                <div class="da-row">
                  <div class="da-row__left">
                    <div class="da-avatar" style="background:#17241d;border-color:#294934;color:#86efac">${IC.file}</div>
                    <div class="da-row__info"><strong>${esc(r.client)}</strong><small>${esc(r.id)} · ${esc(r.method)} · ${esc(r.date)}</small></div>
                  </div>
                  <div class="da-row__right">
                    <strong style="color:#86efac;font-size:0.78rem">${fmtBs(r.amount)}</strong>
                    <button type="button" class="da-action-btn" data-fin-receipt="${esc(r.id)}">PDF</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // Simulador de préstamos
    const sim = calcFinLoan();
    return `
      <div class="da-home-grid">
        <div class="da-card">
          <div class="da-card__head">
            <h4>Simulador de crédito</h4>
            <div class="da-pills">
              <button type="button" class="da-pill-btn ${state.finCalcMode === 'frances' ? 'is-active' : ''}" data-fin-mode="frances">Cuota fija</button>
              <button type="button" class="da-pill-btn ${state.finCalcMode === 'simple' ? 'is-active' : ''}" data-fin-mode="simple">Simple</button>
            </div>
          </div>
          <div class="da-calc">
            <div class="da-calc-field">
              <label><span>Monto del préstamo (Bs.)</span><strong id="finAmtLbl">${fmtBs(state.finCalcAmount)}</strong></label>
              <input type="range" min="1000" max="100000" step="1000" value="${state.finCalcAmount}" data-fin-calc="amount" />
            </div>
            <div class="da-calc-field">
              <label><span>Plazo en meses</span><strong id="finMonLbl">${state.finCalcMonths} meses</strong></label>
              <input type="range" min="3" max="36" step="1" value="${state.finCalcMonths}" data-fin-calc="months" />
            </div>
            <div class="da-calc-field">
              <label><span>Tasa de interés mensual</span><strong id="finRateLbl">${Number(state.finCalcRate).toFixed(1)}%</strong></label>
              <input type="range" min="1" max="8" step="0.5" value="${state.finCalcRate}" data-fin-calc="rate" />
            </div>
          </div>
        </div>

        <div class="da-card">
          <div class="da-card__head">
            <h4>Resultado estimado</h4>
            <small>${state.finCalcMode === 'frances' ? 'Sistema Francés' : 'Interés Simple'}</small>
          </div>
          <div class="da-calc-result" id="finCalcOut">
            <small>Cuota mensual aproximada</small>
            <strong>${fmtBs2(sim.monthly)}</strong>
            <small>Interés total: ${fmtBs(Math.round(sim.interest))}</small>
            <small>Total a pagar: ${fmtBs(Math.round(sim.total))}</small>
          </div>
          <div class="da-list" id="finCalcRows" style="margin-top:10px">
            ${[1, 2, 3].map((idx) => `
              <div class="da-row" style="padding:7px 10px">
                <span style="font-size:0.72rem;color:#a1a1aa">Cuota #${idx}</span>
                <strong style="font-size:0.74rem;color:#fff">${fmtBs2(sim.monthly)}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderCapitalPro() {
    const port = state.finPortfolios[state.finPortfolio];
    const navItems = [
      ['inicio', 'Inicio', IC.home],
      ['prestamos', 'Préstamos', IC.card],
      ['clientes', 'Clientes', IC.users],
      ['cobros', 'Cobros', IC.wallet],
      ['simulador', 'Simulador', IC.calc]
    ];
    const titles = {
      inicio: ['Inicio · Resumen de cartera', 'Indicadores, flujo de caja y salud en tiempo real'],
      prestamos: ['Préstamos activos', 'Amortización y registro ágil de cuotas'],
      clientes: ['Expedientes de clientes', 'Historial, puntaje y saldo pendiente'],
      cobros: ['Cobros y comprobantes', 'Recordatorios y recibos PDF automáticos'],
      simulador: ['Calculadora financiera', 'Simulación instantánea cuota fija o interés simple']
    };
    const [tTitle, tSub] = titles[state.finTab];
    if (urlText) urlText.textContent = `capitalpro-demo.app / ${state.finTab}`;

    return `
      <div class="da-shell">
        <aside class="da-sidebar">
          <div class="da-brand">
            <div class="da-brand__logo da-brand__logo--fin">CP</div>
            <div class="da-brand__meta">
              <strong>CapitalPro</strong>
              <span>Finanzas · Demo</span>
            </div>
          </div>
          <div class="da-nav-cap">Principal</div>
          <nav class="da-nav" aria-label="Menú CapitalPro">
            ${navItems.map(([id, lbl, icon]) => `
              <button type="button" class="da-nav-btn ${state.finTab === id ? 'is-active' : ''}" data-fin-tab="${id}" title="${lbl}">
                ${icon}<span>${lbl}</span>
              </button>
            `).join('')}
          </nav>
          <div class="da-side-user">
            <div class="da-avatar">GP</div>
            <div class="da-side-user__txt">
              <strong>Gestor Demo</strong>
              <small>Datos ficticios</small>
            </div>
          </div>
        </aside>

        <div class="da-main">
          <div class="da-topbar">
            <div class="da-topbar__title">
              <strong>${tTitle}</strong>
              <span>${tSub}</span>
            </div>
            <div class="da-topbar__actions">
              <select class="da-portfolio-sel" data-fin-portfolio="1" aria-label="Cambiar cartera ficticia">
                <option value="comercial" ${state.finPortfolio === 'comercial' ? 'selected' : ''}>Cartera Comercial A</option>
                <option value="personal" ${state.finPortfolio === 'personal' ? 'selected' : ''}>Cartera Personal B</option>
              </select>
            </div>
          </div>
          <div class="da-content">${renderFinContent(port)}</div>
        </div>

        <nav class="da-bottom-nav" aria-label="Navegación móvil CapitalPro">
          ${navItems.map(([id, lbl, icon]) => `
            <button type="button" class="da-bnav-btn ${state.finTab === id ? 'is-active' : ''}" data-fin-tab="${id}">
              ${icon}<span>${lbl}</span>
            </button>
          `).join('')}
        </nav>
      </div>
    `;
  }

  /* ============================================================
     RENDER GLOBAL & BINDINGS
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
    if (captionText && contextCta) {
      if (state.system === 'suscripciones') {
        captionText.innerHTML =
          '<strong>NubePass · Sistema de Suscripciones y Cobranza</strong><span>Control de cuentas familiares, plazas, renovaciones mensuales, calculadora de planes y avisos por WhatsApp. Todos los datos son ficticios.</span>';
        contextCta.href = waUrl('Hola CRY Studio, probé la demo de NubePass (Suscripciones y Cobranza) y quiero un sistema similar personalizado para mi negocio.');
      } else {
        captionText.innerHTML =
          '<strong>CapitalPro · Sistema de Finanzas y Préstamos</strong><span>Multi-cartera, gráficos de salud y flujo de caja, registro de cuotas, comprobantes PDF y simulador de créditos. Todos los datos son ficticios.</span>';
        contextCta.href = waUrl('Hola CRY Studio, probé la demo de CapitalPro (Finanzas y Préstamos) y quiero un sistema similar a medida para mi empresa.');
      }
    }
  }

  function render() {
    if (!root) return;
    syncShellControls();
    root.innerHTML = state.system === 'suscripciones' ? renderNubePass() : renderCapitalPro();
  }

  // Controles externos (Hero + Toolbar)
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
  });

  const resetBtn = document.getElementById('demoResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const keepSys = state.system;
      const keepDev = state.device;
      state = createInitialState();
      state.system = keepSys;
      state.device = keepDev;
      closeModal();
      render();
      showToast('Demo reiniciada con datos ficticios');
    });
  }

  // Delegación de eventos dentro de ambas demos
  if (root) {
    root.addEventListener('click', (e) => {
      const el = e.target.closest('button');
      if (!el) return;

      // NubePass tabs
      if (el.dataset.subTab) {
        state.subTab = el.dataset.subTab;
        render();
        return;
      }
      if (el.dataset.subWidget) {
        state.subWidget = el.dataset.subWidget;
        render();
        return;
      }
      if (el.dataset.subQuickCalc) {
        state.subTab = 'inicio';
        state.subWidget = 'calc';
        render();
        showToast('Cotizador rápido abierto');
        return;
      }
      if (el.dataset.subMonths) {
        state.subCalcMonths = Number(el.dataset.subMonths);
        render();
        return;
      }
      if (el.dataset.subFilter) {
        state.subFilter = el.dataset.subFilter;
        render();
        return;
      }
      if (el.dataset.subDay) {
        const d = Number(el.dataset.subDay);
        state.subSelectedDay = state.subSelectedDay === d ? null : d;
        render();
        return;
      }
      if (el.dataset.subDayClear) {
        state.subSelectedDay = null;
        render();
        return;
      }
      if (el.dataset.subPay) {
        const c = state.subClients.find((x) => x.id === el.dataset.subPay);
        if (c && c.status !== 'ok') {
          c.status = 'ok';
          c.dueLabel = 'Renovado · +1 mes';
          const num = 3043 + state.subPayments.length;
          state.subPayments.unshift({
            id: `NP-${num}`,
            client: c.name,
            service: c.plan,
            amount: c.amount,
            method: 'QR Simple (Demo)',
            date: 'Hoy · 25 Dic 2026'
          });
          render();
          showToast(`Cobro registrado a ${c.name} (${fmtBs(c.amount)})`);
        }
        return;
      }
      if (el.dataset.subWa) {
        const c = state.subClients.find((x) => x.id === el.dataset.subWa);
        if (c) {
          openModal(
            'Vista previa · Recordatorio WhatsApp',
            `<div class="dm-wa-bubble">Hola ${esc(c.name.split(' ')[0])}, te escribimos de *NubePass Demo*.\n\nTu suscripción *${esc(c.plan)}* (${fmtBs(c.amount)}) presenta estado: *${esc(c.dueLabel)}*.\n\nPuedes renovar con QR Simple para mantener tu acceso sin interrupciones.</div><small style="color:#888894">Ejemplo simulado: en producción se envía en 1 clic al cliente real.</small>`
          );
        }
        return;
      }
      if (el.dataset.subCopyQuote) {
        const q = calcSubQuote();
        openModal(
          'Vista previa · Cotización lista',
          `<div class="dm-wa-bubble">✨ *Cotización NubePass Demo*\n• Plan: ${state.subCalcMonths} ${state.subCalcMonths === 1 ? 'mes' : 'meses'}\n• Total: *${fmtBs(q.total)}*\n${q.savings > 0 ? `• Ahorro incluido: ${fmtBs(q.savings)}\n` : ''}• Equivale a ${fmtBs2(q.perMonth)}/mes</div><small style="color:#888894">Generada al instante por la calculadora integrada.</small>`
        );
        return;
      }
      if (el.dataset.subAcc) {
        const a = state.subAccounts.find((x) => x.id === el.dataset.subAcc);
        const members = state.subClients.filter((c) => c.accountId === a.id);
        if (a) {
          openModal(
            a.name,
            `<div class="dm-receipt"><div><span>Servicio</span><strong>${esc(a.service)}</strong></div><div><span>Correo titular</span><strong>${esc(a.email)}</strong></div><div><span>Ocupación</span><strong>${a.seatsUsed}/${a.seatsMax} plazas</strong></div><div><span>Créditos IA</span><strong>${esc(a.credits)}</strong></div></div><div class="da-list">${members.map((m) => `<div class="da-row" style="padding:8px 10px"><span style="font-size:0.75rem">${esc(m.name)}</span><strong style="font-size:0.72rem;color:#86efac">${fmtBs(m.amount)}</strong></div>`).join('')}</div>`
          );
        }
        return;
      }
      if (el.dataset.subReceipt) {
        const p = state.subPayments.find((x) => x.id === el.dataset.subReceipt);
        if (p) {
          openModal(
            `Comprobante ${p.id}`,
            `<div class="dm-receipt"><div><span>Nro. Recibo</span><strong>${esc(p.id)}</strong></div><div><span>Cliente</span><strong>${esc(p.client)}</strong></div><div><span>Concepto</span><strong>${esc(p.service)}</strong></div><div><span>Método</span><strong>${esc(p.method)}</strong></div><div><span>Fecha</span><strong>${esc(p.date)}</strong></div><div><span>Total pagado</span><strong style="color:#86efac">${fmtBs(p.amount)}</strong></div></div><small style="color:#888894">Comprobante ficticio de demostración.</small>`
          );
        }
        return;
      }

      // CapitalPro tabs & actions
      if (el.dataset.finTab) {
        state.finTab = el.dataset.finTab;
        render();
        return;
      }
      if (el.dataset.finPeriod) {
        state.finPeriod = el.dataset.finPeriod;
        render();
        return;
      }
      if (el.dataset.finFilter) {
        state.finFilter = el.dataset.finFilter;
        render();
        return;
      }
      if (el.dataset.finMode) {
        state.finCalcMode = el.dataset.finMode;
        render();
        return;
      }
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
            method: 'QR Simple (Demo)',
            date: 'Hoy · 25 Dic 2026'
          });
          render();
          showToast(`Cuota cobrada a ${l.client} (${fmtBs(pay)})`);
        }
        return;
      }
      if (el.dataset.finWa) {
        const l = state.finPortfolios[state.finPortfolio].loans.find((x) => x.id === el.dataset.finWa);
        if (l) {
          openModal(
            'Vista previa · Aviso de cuota WhatsApp',
            `<div class="dm-wa-bubble">Estimado/a ${esc(l.client)}, le saludamos de *CapitalPro Demo*.\n\nRecordatorio sobre la operación *${esc(l.id)}*:\n• Cuota: *${fmtBs(l.nextInstallment)}*\n• Estado: *${esc(l.due)}*\n• Saldo restante: ${fmtBs(l.remaining)}\n\nGracias por su puntualidad.</div><small style="color:#888894">Ejemplo simulado con información inventada.</small>`
          );
        }
        return;
      }
      if (el.dataset.finDossier) {
        const l = state.finPortfolios[state.finPortfolio].loans.find((x) => x.id === el.dataset.finDossier);
        if (l) {
          openModal(
            `Expediente · ${l.client}`,
            `<div class="dm-receipt"><div><span>Operación</span><strong>${esc(l.id)}</strong></div><div><span>Documento</span><strong>${esc(l.doc)}</strong></div><div><span>Puntaje</span><strong style="color:#86efac">${esc(l.score)}</strong></div><div><span>Capital inicial</span><strong>${fmtBs(l.capital)}</strong></div><div><span>Saldo actual</span><strong>${fmtBs(l.remaining)}</strong></div><div><span>Avance</span><strong>${l.paidPct}% (${esc(l.installments)})</strong></div></div><small style="color:#888894">En producción incluye contratos PDF, anexos y sincronización con Google Drive.</small>`
          );
        }
        return;
      }
      if (el.dataset.finReceipt) {
        const r = state.finReceipts.find((x) => x.id === el.dataset.finReceipt);
        if (r) {
          openModal(
            `Recibo PDF · ${r.id}`,
            `<div class="dm-receipt"><div><span>Comprobante</span><strong>${esc(r.id)}</strong></div><div><span>Titular</span><strong>${esc(r.client)}</strong></div><div><span>Fecha</span><strong>${esc(r.date)}</strong></div><div><span>Método</span><strong>${esc(r.method)}</strong></div><div><span>Monto abonado</span><strong style="color:#86efac">${fmtBs(r.amount)}</strong></div></div><small style="color:#888894">Vista previa de comprobante ficticio.</small>`
          );
        }
      }
    });

    root.addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset.finPortfolio) {
        state.finPortfolio = t.value;
        state.finQuery = '';
        state.finFilter = 'all';
        render();
        showToast(`Cartera cambiada: ${state.finPortfolios[state.finPortfolio].label}`);
      }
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
          out.innerHTML = `<small>Total sugerido (${state.subCalcMonths} ${state.subCalcMonths === 1 ? 'mes' : 'meses'})</small><strong>${fmtBs(q.total)}</strong><small>Equivale a ${fmtBs2(q.perMonth)}/mes${q.savings > 0 ? ` · Ahorro ${fmtBs(q.savings)}` : ''}</small>`;
        }
        return;
      }
      if (t.dataset.finCalc) {
        if (t.dataset.finCalc === 'amount') state.finCalcAmount = Number(t.value);
        if (t.dataset.finCalc === 'months') state.finCalcMonths = Number(t.value);
        if (t.dataset.finCalc === 'rate') state.finCalcRate = Number(t.value);
        const amtLbl = root.querySelector('#finAmtLbl');
        const monLbl = root.querySelector('#finMonLbl');
        const rateLbl = root.querySelector('#finRateLbl');
        const out = root.querySelector('#finCalcOut');
        const rows = root.querySelector('#finCalcRows');
        const sim = calcFinLoan();
        if (amtLbl) amtLbl.textContent = fmtBs(state.finCalcAmount);
        if (monLbl) monLbl.textContent = `${state.finCalcMonths} meses`;
        if (rateLbl) rateLbl.textContent = `${Number(state.finCalcRate).toFixed(1)}%`;
        if (out) {
          out.innerHTML = `<small>Cuota mensual aproximada</small><strong>${fmtBs2(sim.monthly)}</strong><small>Interés total: ${fmtBs(Math.round(sim.interest))}</small><small>Total a pagar: ${fmtBs(Math.round(sim.total))}</small>`;
        }
        if (rows) {
          rows.innerHTML = [1, 2, 3].map((idx) => `<div class="da-row" style="padding:7px 10px"><span style="font-size:0.72rem;color:#a1a1aa">Cuota #${idx}</span><strong style="font-size:0.74rem;color:#fff">${fmtBs2(sim.monthly)}</strong></div>`).join('');
        }
        return;
      }
      if (t.dataset.subSearch) {
        const pos = t.selectionStart;
        state.subQuery = t.value;
        render();
        const inp = root.querySelector('[data-sub-search]');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(pos, pos);
        }
        return;
      }
      if (t.dataset.finSearch) {
        const pos = t.selectionStart;
        state.finQuery = t.value;
        render();
        const inp = root.querySelector('[data-fin-search]');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(pos, pos);
        }
      }
    });
  }

  // Carga perezosa del video ambiental (estilo Google One 60fps) + pausa marquee fuera de pantalla
  const ambientVideo = document.getElementById('sdAmbientVideo');
  if (ambientVideo && ambientVideo.dataset.src) {
    const loadAmbient = () => {
      if (ambientVideo.src) return;
      ambientVideo.src = ambientVideo.dataset.src;
      ambientVideo.addEventListener('canplay', () => ambientVideo.classList.add('is-ready'), { once: true });
      ambientVideo.play().catch(() => {});
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            if (!ambientVideo.src) loadAmbient();
            else ambientVideo.play().catch(() => {});
          } else if (ambientVideo.src) {
            ambientVideo.pause();
          }
        });
      }, { rootMargin: '220px' });
      obs.observe(ambientVideo);
    } else {
      loadAmbient();
    }
  }

  const marqueeEl = document.getElementById('sdMarquee');
  if (marqueeEl && 'IntersectionObserver' in window) {
    const mObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => marqueeEl.classList.toggle('is-paused', !en.isIntersecting));
    });
    mObs.observe(marqueeEl);
  }

  // Tarjetas interactivas de Modalidades y Pasos (selección suave estilo Google One)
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

  // Accesibilidad teclado para tarjetas de hardware en el Hero
  document.querySelectorAll('[data-jump-demo]').forEach((el) => {
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });

  // Centrar pestaña activa en barra móvil sin desplazar la página verticalmente
  const mobileBar = document.querySelector('.mobile-pillar-bar');
  const activeMobileLink = mobileBar ? mobileBar.querySelector('.mobile-pillar-link.is-active') : null;
  if (mobileBar && activeMobileLink) {
    mobileBar.scrollLeft = Math.max(0, activeMobileLink.offsetLeft - (mobileBar.clientWidth - activeMobileLink.offsetWidth) / 2);
  }

  render();
})();

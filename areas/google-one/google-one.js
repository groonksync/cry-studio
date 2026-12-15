/* ============================================================
   CRY STUDIO — Google One AI Pro Interactividad
   ============================================================ */
(() => {
  'use strict';

  const WA_PHONE = '59169109766';
  const waUrl = (msg) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  /* ------------------------------------------------------------
     1. ÓRBITA INTERACTIVA EN HERO
     ------------------------------------------------------------ */
  const ECOSYSTEM = {
    'google-one': {
      title: 'Google One AI Pro · Plan 5 TB',
      badge: 'DESDE Bs. 30 / MES',
      desc: 'Activa 5 TB en la nube + Gemini Pro desde Bs. 30/mes, suma 500 créditos de Google Flow por Bs. 80/mes o lleva todo el ecosistema con Antigravity por Bs. 150/mes.',
      fill: '86%'
    },
    gemini: {
      title: 'Gemini Pro + Nano Banana Pro',
      badge: 'INCLUIDO EN TODOS LOS PLANES',
      desc: 'Accede a la IA avanzada de Google y al generador de imágenes Nano Banana Pro directamente desde tu propia cuenta Gmail.',
      fill: '92%'
    },
    drive: {
      title: '5 TB de Google Drive + Copias',
      badge: '5.000 GB DISPONIBLES',
      desc: 'Espacio masivo para fotos en calidad original, videos 4K, archivos pesados y copias de seguridad automáticas de WhatsApp y Google Fotos.',
      fill: '100%'
    },
    flow: {
      title: 'Google Flow · 500 o 1.000 Créditos',
      badge: 'Bs. 80 (500) · Bs. 150 (1.000)',
      desc: 'Divide el cupo 500×500 pagando solo Bs. 80/mes con 500 créditos, o utiliza los 1.000 créditos completos solo para ti en el Plan Total de Bs. 150/mes.',
      fill: '90%'
    },
    antigravity: {
      title: 'Antigravity · Plan Total Exclusivo',
      badge: 'PLAN TOTAL · Bs. 150 / MES',
      desc: 'Trabaja con el ecosistema completo para ti solo: Antigravity + 1.000 créditos de Google Flow + 5 TB + Gemini Pro sin compartir créditos.',
      fill: '96%'
    }
  };

  const titleEl = document.getElementById('g1TelemetryTitle');
  const badgeEl = document.getElementById('g1TelemetryBadge');
  const descEl = document.getElementById('g1TelemetryDesc');
  const fillEl = document.getElementById('g1StorageFill');
  const triggers = Array.from(document.querySelectorAll('[data-g1-item]'));

  let activeIndex = 0;
  let autoTimer = null;

  function selectItem(key) {
    const info = ECOSYSTEM[key];
    if (!info) return;

    triggers.forEach((el, idx) => {
      const match = el.dataset.g1Item === key;
      el.classList.toggle('is-active', match);
      el.setAttribute('aria-pressed', String(match));
      if (match) activeIndex = idx;
    });

    if (titleEl) titleEl.textContent = info.title;
    if (badgeEl) badgeEl.textContent = info.badge;
    if (descEl) descEl.textContent = info.desc;
    if (fillEl) fillEl.style.width = info.fill;
  }

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      selectItem(el.dataset.g1Item);
      restartCycle();
    });
    el.addEventListener('mouseenter', () => {
      selectItem(el.dataset.g1Item);
      restartCycle();
    });
  });

  function restartCycle() {
    if (autoTimer) clearInterval(autoTimer);
    if (!triggers.length) return;
    autoTimer = setInterval(() => {
      activeIndex = (activeIndex + 1) % triggers.length;
      selectItem(triggers[activeIndex].dataset.g1Item);
    }, 4500);
  }

  if (triggers.length) {
    selectItem('google-one');
    restartCycle();
  }

  /* ------------------------------------------------------------
     2. PARALLAX DE PROFUNDIDAD EN ESCENA DE COMPUTADORA (BENEFICIOS)
     ------------------------------------------------------------ */
  const depthStage = document.getElementById('g1DepthStage');
  if (depthStage && window.matchMedia('(pointer: fine)').matches) {
    depthStage.addEventListener('mousemove', (e) => {
      const rect = depthStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      depthStage.style.setProperty('--px', (nx * 18).toFixed(2) + 'px');
      depthStage.style.setProperty('--py', (ny * 12).toFixed(2) + 'px');
    });

    depthStage.addEventListener('mouseleave', () => {
      depthStage.style.setProperty('--px', '0px');
      depthStage.style.setProperty('--py', '0px');
    });
  }

  /* ------------------------------------------------------------
     3. SELECTOR DE PLAZO PARA PLAN BASE 5 TB + GEMINI PRO
     ------------------------------------------------------------ */
  const BASE_TERMS = {
    '1m': {
      badge: 'USO DIARIO · NUBE + IA',
      badgeClass: 'g1-plan-card__saving--neutral',
      old: '',
      price: '30',
      unit: '/ mes',
      note: 'Renovación mensual flexible · Pago por QR',
      billing: 'Activado en tu correo Gmail personal',
      ctaText: 'Activar Plan 5 TB · Bs. 30',
      wa: 'Hola CRY Studio, quiero activar el Plan Mensual Google Drive 5 TB + Gemini Pro (Bs. 30/mes).'
    },
    '3m': {
      badge: 'AHORRAS Bs. 15',
      badgeClass: 'g1-plan-card__saving--blue',
      old: 'Bs. 90',
      price: '75',
      unit: '/ 3 meses',
      note: '½ mes de descuento incluido',
      billing: 'Pago único por 3 meses · Código QR',
      ctaText: 'Activar 3 Meses · Bs. 75',
      wa: 'Hola CRY Studio, quiero activar el Plan 3 Meses Google Drive 5 TB + Gemini Pro (Bs. 75).'
    },
    '6m': {
      badge: 'AHORRAS Bs. 30',
      badgeClass: 'g1-plan-card__saving--gold',
      old: 'Bs. 180',
      price: '150',
      unit: '/ 6 meses',
      note: '1 mes de descuento incluido',
      billing: 'Pago único por 6 meses · Código QR',
      ctaText: 'Activar 6 Meses · Bs. 150',
      wa: 'Hola CRY Studio, quiero activar el Plan 6 Meses Google Drive 5 TB + Gemini Pro (Bs. 150).'
    },
    '12m': {
      badge: 'MEJOR OFERTA · AHORRAS Bs. 60',
      badgeClass: 'g1-plan-card__saving--emerald',
      old: 'Bs. 360',
      price: '300',
      unit: '/ año',
      note: '2 meses de descuento (Bs. 25/mes)',
      billing: 'Pago único por 12 meses · Código QR',
      ctaText: 'Activar Plan Anual · Bs. 300',
      wa: 'Hola CRY Studio, quiero activar el Plan Anual Google Drive 5 TB + Gemini Pro (Bs. 300 por 12 meses).'
    }
  };

  const termTabs = document.getElementById('g1BaseTermTabs');
  const baseBadge = document.getElementById('g1BaseBadge');
  const baseOld = document.getElementById('g1BaseOld');
  const basePrice = document.getElementById('g1BasePrice');
  const baseUnit = document.getElementById('g1BaseUnit');
  const baseNote = document.getElementById('g1BaseNote');
  const baseBilling = document.getElementById('g1BaseBilling');
  const baseCta = document.getElementById('g1BaseCta');

  if (termTabs) {
    termTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.g1-term-tab');
      if (!btn || !btn.dataset.term) return;
      const cfg = BASE_TERMS[btn.dataset.term];
      if (!cfg) return;

      termTabs.querySelectorAll('.g1-term-tab').forEach((t) => {
        const active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (baseBadge) {
        baseBadge.textContent = cfg.badge;
        baseBadge.className = `g1-plan-card__saving ${cfg.badgeClass}`;
      }
      if (baseOld) baseOld.textContent = cfg.old;
      if (basePrice) basePrice.textContent = cfg.price;
      if (baseUnit) baseUnit.textContent = cfg.unit;
      if (baseNote) baseNote.textContent = cfg.note;
      if (baseBilling) baseBilling.textContent = cfg.billing;
      if (baseCta) {
        baseCta.textContent = cfg.ctaText;
        baseCta.setAttribute('href', waUrl(cfg.wa));
      }
    });
  }
})();

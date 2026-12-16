/* ============================================================
   CRY STUDIO — Google One AI Pro Interactividad & Secuencia OLED
   ============================================================ */
(() => {
  'use strict';

  const WA_PHONE = '59169109766';
  const waUrl = (msg) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  /* ------------------------------------------------------------
     1. SECUENCIA DE CONEXIÓN 1 A 1 -> PROGRESO 0%..100% -> GOOGLE ONE LISTO
     ------------------------------------------------------------ */
  const macScreen = document.getElementById('g1MacScreen');
  const macPulse = document.getElementById('g1MacPulse');
  const macStatus = document.getElementById('g1MacStatus');
  const macPct = document.getElementById('g1MacPct');
  const macBarFill = document.getElementById('g1MacBarFill');
  const macDots = Array.from(document.querySelectorAll('#g1MacDots i'));
  const seqIcons = Array.from(document.querySelectorAll('[data-seq]')).sort(
    (a, b) => Number(a.dataset.seq) - Number(b.dataset.seq)
  );

  if (macScreen && seqIcons.length === 5) {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    function flashPulse() {
      if (!macPulse) return;
      macPulse.classList.remove('is-flash');
      void macPulse.offsetWidth;
      macPulse.classList.add('is-flash');
    }

    function setProgress(pct, label, doneCount) {
      if (macPct) macPct.textContent = `${pct}%`;
      if (macStatus) macStatus.textContent = label;
      if (macBarFill) macBarFill.style.width = `${pct}%`;
      macDots.forEach((dot, idx) => {
        dot.classList.toggle('is-done', idx < doneCount);
      });
    }

    async function runConnectionCycle() {
      while (true) {
        // 1. Resetear al estado 0% con los 5 servicios flotando en los costados
        macScreen.classList.remove('is-ready');
        macScreen.classList.add('is-loading');
        seqIcons.forEach((el) => {
          el.classList.remove('is-connecting', 'is-connected');
        });
        setProgress(0, 'Conectando servicios…', 0);
        await sleep(850);

        // 2. Conectar uno por uno (20% por cada servicio)
        for (let i = 0; i < seqIcons.length; i++) {
          const icon = seqIcons[i];
          const label = icon.dataset.label || 'Servicio';
          const targetPct = (i + 1) * 20;

          if (macStatus) macStatus.textContent = `Conectando ${label}…`;
          icon.classList.add('is-connecting');

          // Justo cuando la tarjeta cruza detrás de la MacBook, sube la barra + pulso OLED
          await sleep(660);
          flashPulse();
          setProgress(targetPct, `${label} conectado`, i + 1);

          await sleep(420);
          icon.classList.remove('is-connecting');
          icon.classList.add('is-connected');
          await sleep(160);
        }

        // 3. Estado 100% Completado brevemente
        setProgress(100, '¡100% Completado!', 5);
        flashPulse();
        await sleep(750);

        // 4. Transición a la capa independiente de Google One + acción "Listo"
        macScreen.classList.remove('is-loading');
        macScreen.classList.add('is-ready');
        await sleep(4200);
      }
    }

    runConnectionCycle();
  }

  /* ------------------------------------------------------------
     2. SELECTOR DE PLAZO PARA PLAN BASE 5 TB + GEMINI PRO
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

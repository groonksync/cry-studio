/* ============================================================
   CRY STUDIO — Google One AI Pro Interactividad
   ============================================================ */
(() => {
  'use strict';

  const ECOSYSTEM = {
    'google-one': {
      title: 'Google One AI Pro · Plan Familiar 5 TB',
      badge: '5 TB + IA PRO ACTIVOS',
      desc: 'Un solo plan oficial activado en tu propia cuenta Gmail con 5 TB en la nube y acceso completo al ecosistema de Inteligencia Artificial de Google.',
      fill: '86%'
    },
    gemini: {
      title: 'Gemini Pro Integrado',
      badge: 'IA AVANZADA ACTIVA',
      desc: 'Accede a los modelos más avanzados de Google para redactar, analizar documentos, investigar y potenciar tu trabajo desde la app y la web.',
      fill: '94%'
    },
    drive: {
      title: '5 TB de Google Drive + Copias',
      badge: '5.000 GB DISPONIBLES',
      desc: 'Espacio masivo para fotos en calidad original, videos 4K, archivos pesados y copias de seguridad automáticas de WhatsApp y Google Fotos.',
      fill: '100%'
    },
    flow: {
      title: 'Google Flow · Cine con IA',
      badge: 'CREACIÓN VISUAL IA',
      desc: 'Crea escenas, movimientos de cámara y piezas audiovisuales con el ecosistema creativo de Google integrado en tu plan Pro.',
      fill: '88%'
    },
    antigravity: {
      title: 'Antigravity · Desarrollo con IA',
      badge: 'AGENTES & CÓDIGO IA',
      desc: 'Aprovecha la potencia de los agentes inteligentes de Google para construir, automatizar y acelerar proyectos digitales.',
      fill: '92%'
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
})();

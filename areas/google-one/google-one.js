/* ============================================================
   CRY STUDIO — Google One AI Pro Interactividad & Secuencia OLED
   ============================================================ */
(() => {
  'use strict';

  /* ------------------------------------------------------------
     1. VIDEO DE FONDO FLUIDO DEBAJO DEL HERO
     ------------------------------------------------------------ */
  const ambientVideo = document.getElementById('g1AmbientVideo');
  if (ambientVideo) {
    const showVideo = () => ambientVideo.classList.add('is-ready');
    if (ambientVideo.readyState >= 2) {
      showVideo();
    } else {
      ambientVideo.addEventListener('canplay', showVideo, { once: true });
    }
    ambientVideo.play().catch(() => {});
  }

  /* ------------------------------------------------------------
     2. SELECCIÓN INTERACTIVA DE PLANES (TRAZO GOOGLE ANIMADO)
     ------------------------------------------------------------ */
  const planCards = Array.from(document.querySelectorAll('[data-selectable-plan]'));
  planCards.forEach((card) => {
    const activate = () => {
      planCards.forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') activate();
    });
  });

  /* ------------------------------------------------------------
     3. SECUENCIA DE CONEXIÓN 1 A 1 -> PROGRESO 0%..100% -> GOOGLE ONE LISTO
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
        macScreen.classList.remove('is-ready');
        macScreen.classList.add('is-loading');
        seqIcons.forEach((el) => {
          el.classList.remove('is-connecting', 'is-connected');
        });
        setProgress(0, 'Conectando servicios…', 0);
        await sleep(800);

        for (let i = 0; i < seqIcons.length; i++) {
          const icon = seqIcons[i];
          const label = icon.dataset.label || 'Servicio';
          const targetPct = (i + 1) * 20;

          if (macStatus) macStatus.textContent = `Conectando ${label}…`;
          icon.classList.add('is-connecting');

          await sleep(660);
          flashPulse();
          setProgress(targetPct, `${label} conectado`, i + 1);

          await sleep(420);
          icon.classList.remove('is-connecting');
          icon.classList.add('is-connected');
          await sleep(140);
        }

        setProgress(100, '¡100% Completado!', 5);
        flashPulse();
        await sleep(700);

        macScreen.classList.remove('is-loading');
        macScreen.classList.add('is-ready');
        await sleep(4200);
      }
    }

    runConnectionCycle();
  }
})();

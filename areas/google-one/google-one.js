/* ============================================================
   CRY STUDIO — Google One AI Pro: Apertura 3D Apple + Secuencia OLED
   ============================================================ */
(() => {
  'use strict';

  /* ------------------------------------------------------------
     1. VIDEO FLUIDO NARANJA/AMARILLO (LAZY LOAD POR INTERSECTION)
     ------------------------------------------------------------ */
  const belowHero = document.getElementById('g1BelowHero');
  const ambientVideo = document.getElementById('g1AmbientVideo');
  if (belowHero && ambientVideo) {
    let loaded = false;
    const loadAmbient = () => {
      if (loaded) return;
      loaded = true;
      const src = ambientVideo.dataset.src;
      if (src) {
        ambientVideo.src = src;
        ambientVideo.load();
      }
      const showVideo = () => ambientVideo.classList.add('is-ready');
      if (ambientVideo.readyState >= 2) {
        showVideo();
      } else {
        ambientVideo.addEventListener('canplay', showVideo, { once: true });
      }
      ambientVideo.play().catch(() => {});
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            loadAmbient();
            io.disconnect();
          }
        },
        { rootMargin: '250px 0px' }
      );
      io.observe(belowHero);
    } else {
      setTimeout(loadAmbient, 1200);
    }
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
     3. APERTURA 3D MACBOOK (CERRADA->ABIERTA) -> SECUENCIA 0%..100% -> LISTO
     ------------------------------------------------------------ */
  const depthStage = document.getElementById('g1DepthStage');
  const macScreen = document.getElementById('g1MacScreen');
  const macPulse = document.getElementById('g1MacPulse');
  const macStatus = document.getElementById('g1MacStatus');
  const macPct = document.getElementById('g1MacPct');
  const macBarFill = document.getElementById('g1MacBarFill');
  const macDots = Array.from(document.querySelectorAll('#g1MacDots i'));
  const seqIcons = Array.from(document.querySelectorAll('[data-seq]')).sort(
    (a, b) => Number(a.dataset.seq) - Number(b.dataset.seq)
  );

  if (depthStage && macScreen && seqIcons.length === 5) {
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

    async function startAfterLidOpens() {
      // Esperar a que termine la apertura 3D de la tapa y alejamiento (~1.55s)
      await sleep(1550);
      depthStage.classList.add('is-opened');
      await sleep(450);

      while (true) {
        macScreen.classList.remove('is-ready');
        macScreen.classList.add('is-loading');
        seqIcons.forEach((el) => {
          el.classList.remove('is-connecting', 'is-connected');
        });
        setProgress(0, 'Conectando servicios…', 0);
        await sleep(750);

        for (let i = 0; i < seqIcons.length; i++) {
          const icon = seqIcons[i];
          const label = icon.dataset.label || 'Servicio';
          const targetPct = (i + 1) * 20;

          if (macStatus) macStatus.textContent = `Conectando ${label}…`;
          icon.classList.add('is-connecting');

          await sleep(660);
          flashPulse();
          setProgress(targetPct, `${label} conectado`, i + 1);

          await sleep(400);
          icon.classList.remove('is-connecting');
          icon.classList.add('is-connected');
          await sleep(130);
        }

        setProgress(100, '¡100% Completado!', 5);
        flashPulse();
        await sleep(680);

        macScreen.classList.remove('is-loading');
        macScreen.classList.add('is-ready');
        await sleep(4200);
      }
    }

    startAfterLidOpens();
  }
})();

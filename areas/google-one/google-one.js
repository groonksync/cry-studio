/* ============================================================
   CRY STUDIO — Google One AI Pro: Apertura 3D Apple + Secuencia Rápida sin Parpadeo
   ============================================================ */
(() => {
  'use strict';

  /* ------------------------------------------------------------
     1. VIDEO FLUIDO NARANJA/AMARILLO (LAZY LOAD + PAUSA AUTOMÁTICA)
     ------------------------------------------------------------ */
  const belowHero = document.getElementById('g1BelowHero');
  const ambientVideo = document.getElementById('g1AmbientVideo');
  let belowVisible = false;

  if (belowHero && ambientVideo) {
    let loaded = false;
    const syncVideo = () => {
      if (belowVisible && !document.hidden) {
        if (!loaded) {
          loaded = true;
          const src = ambientVideo.dataset.src;
          if (src) {
            ambientVideo.src = src;
            ambientVideo.load();
          }
          const showVideo = () => ambientVideo.classList.add('is-ready');
          if (ambientVideo.readyState >= 2) showVideo();
          else ambientVideo.addEventListener('canplay', showVideo, { once: true });
        }
        ambientVideo.play().catch(() => {});
      } else if (loaded) {
        ambientVideo.pause();
      }
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          belowVisible = entries.some((e) => e.isIntersecting);
          syncVideo();
        },
        { rootMargin: '220px 0px' }
      );
      io.observe(belowHero);
    } else {
      belowVisible = true;
      setTimeout(syncVideo, 1000);
    }

    document.addEventListener('visibilitychange', syncVideo);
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
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  /* ------------------------------------------------------------
     3. APERTURA 3D MACBOOK + SECUENCIA RÁPIDA (0%..100%) SIN FOTOGRAMAS FANTASMA
     ------------------------------------------------------------ */
  const heroSection = document.getElementById('inicio');
  const depthStage = document.getElementById('g1DepthStage');
  const macScreen = document.getElementById('g1MacScreen');
  const macPulse = document.getElementById('g1MacPulse');
  const macStatus = document.getElementById('g1MacStatus');
  const macPct = document.getElementById('g1MacPct');
  const macBarFill = document.getElementById('g1MacBarFill');
  const macDots = Array.from(document.querySelectorAll('#g1MacDots i'));
  const phoneEl = document.getElementById('g1Phone');
  const phoneSub = document.getElementById('g1PhoneSub');
  const seqIcons = Array.from(document.querySelectorAll('[data-seq]')).sort(
    (a, b) => Number(a.dataset.seq) - Number(b.dataset.seq)
  );

  let heroInView = true;
  let seqRunId = 0;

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

  function startSequenceLoop() {
    if (!macScreen || seqIcons.length !== 5) return;
    const myRun = ++seqRunId;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const alive = () => myRun === seqRunId && heroInView && !document.hidden;

    (async () => {
      while (alive()) {
        macScreen.classList.remove('is-ready');
        macScreen.classList.add('is-loading');
        if (phoneEl) phoneEl.classList.remove('is-active');
        if (phoneSub) phoneSub.textContent = 'Sincronizando IA…';
        seqIcons.forEach((el) => el.classList.remove('is-connecting', 'is-connected'));
        setProgress(0, 'Conectando servicios…', 0);

        await sleep(520);
        if (!alive()) return;

        // Disparo fluido (~20% más pausado que la versión anterior: stagger 295ms, vuelo 650ms)
        const staggerMs = 295;
        const impactDelayMs = 365;
        const finishDelayMs = 650;

        for (let i = 0; i < seqIcons.length; i++) {
          if (!alive()) return;
          const icon = seqIcons[i];
          const label = icon.dataset.label || 'Servicio';
          const targetPct = (i + 1) * 20;

          icon.classList.add('is-connecting');

          setTimeout(() => {
            if (!alive()) return;
            flashPulse();
            setProgress(targetPct, `${label} conectado`, i + 1);
          }, impactDelayMs);

          setTimeout(() => {
            if (!alive()) return;
            // Agregar is-connected ANTES de quitar is-connecting elimina cualquier parpadeo
            icon.classList.add('is-connected');
            icon.classList.remove('is-connecting');
          }, finishDelayMs);

          if (i < seqIcons.length - 1) {
            await sleep(staggerMs);
          }
        }

        await sleep(finishDelayMs + 70);
        if (!alive()) return;

        setProgress(100, '¡100% Completado!', 5);
        flashPulse();
        await sleep(320);
        if (!alive()) return;

        macScreen.classList.remove('is-loading');
        macScreen.classList.add('is-ready');
        if (phoneEl) phoneEl.classList.add('is-active');
        if (phoneSub) phoneSub.textContent = '✓ Activo en tu Gmail';
        await sleep(3400);
      }
    })();
  }

  function syncHeroActive() {
    const active = heroInView && !document.hidden;
    if (heroSection) heroSection.classList.toggle('is-offscreen', !active);
    if (!active) {
      seqRunId++;
    } else if (depthStage && depthStage.classList.contains('is-opened')) {
      startSequenceLoop();
    }
  }

  if (heroSection && 'IntersectionObserver' in window) {
    const heroIo = new IntersectionObserver(
      (entries) => {
        heroInView = entries.some((e) => e.isIntersecting);
        syncHeroActive();
      },
      { threshold: 0.05 }
    );
    heroIo.observe(heroSection);
  }
  document.addEventListener('visibilitychange', syncHeroActive);

  if (depthStage && macScreen && seqIcons.length === 5) {
    // Revelar texto de fondo CRY STUDIO, botones y pantalla OLED enseguida al abrir la tapa (~580ms, sin pausa en negro)
    setTimeout(() => {
      depthStage.classList.add('is-opened');
      if (heroInView && !document.hidden) {
        startSequenceLoop();
      }
    }, 580);
  }
})();

/* ============================================================
   CRY STUDIO — Google One AI Pro: Scroll 3D Apple + OLED Glass
   ============================================================ */
(() => {
  'use strict';

  /* ------------------------------------------------------------
     1. VIDEO FLUIDO NARANJA/AMARILLO (LAZY LOAD + PAUSA FUERA DE VISTA)
     ------------------------------------------------------------ */
  const belowHero = document.getElementById('g1BelowHero');
  const ambientVideo = document.getElementById('g1AmbientVideo');
  if (belowHero && ambientVideo) {
    let loaded = false;
    const ensureVideo = () => {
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
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting);
          if (visible) ensureVideo();
          else if (loaded) ambientVideo.pause();
        },
        { rootMargin: '200px 0px' }
      );
      io.observe(belowHero);
    } else {
      setTimeout(ensureVideo, 1500);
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
     3. APERTURA 3D MACBOOK CONTROLADA POR SCROLL (CERRADA -> ABIERTA)
     ------------------------------------------------------------ */
  const heroScroll = document.getElementById('inicio');
  const heroSticky = document.getElementById('g1HeroSticky');
  const depthStage = document.getElementById('g1DepthStage');
  const bgCanvas = document.getElementById('g1BgCanvas');
  const fgCanvas = document.getElementById('g1FgCanvas');
  const lidPivot = document.getElementById('g1LidPivot');
  const scrollCue = document.getElementById('g1ScrollCue');

  // Pausar GPU del Hero cuando el usuario ya bajó a los planes
  if (heroScroll && heroSticky && 'IntersectionObserver' in window) {
    const heroIo = new IntersectionObserver(
      (entries) => {
        const inView = entries.some((e) => e.isIntersecting);
        heroSticky.classList.toggle('is-offscreen', !inView);
      },
      { threshold: 0.01 }
    );
    heroIo.observe(heroScroll);
  }

  let isOpenedState = false;
  let seqRunId = 0;
  let targetProgress = 0;
  let currentProgress = 0;
  let rafId = null;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function computeScrollTarget() {
    if (!heroScroll) return 1;
    const rect = heroScroll.getBoundingClientRect();
    const scrollable = Math.max(1, heroScroll.offsetHeight - window.innerHeight);
    // Progreso de 0 (cerrada arriba) a 1 (totalmente abierta al completar el tramo del Hero)
    return clamp01(-rect.top / (scrollable * 0.85));
  }

  function applyPose(p) {
    const e = easeOutCubic(p);
    // Ángulo de tapa: -114deg (cerrada cubriendo todo el teclado) -> 0deg (abierta)
    const angle = -114 * (1 - e);
    // Cámara: 1.22x cerca (-22px arriba centrada) -> 1.00x (0px)
    const scale = 1.22 - 0.22 * e;
    const ty = -22 * (1 - e);
    // Fondo de mesa atenuado a negro puro mientras está cerrada
    const bgOpacity = p > 0.35 ? clamp01((p - 0.35) / 0.55) * 0.68 : 0;

    const camTransform = `translate3d(-50%, calc(-50% + ${ty.toFixed(2)}px), 0) scale(${scale.toFixed(4)})`;
    if (bgCanvas) {
      bgCanvas.style.transform = camTransform;
      bgCanvas.style.opacity = bgOpacity.toFixed(3);
    }
    if (fgCanvas) {
      fgCanvas.style.transform = camTransform;
    }
    if (lidPivot) {
      lidPivot.style.transform = `rotateX(${angle.toFixed(2)}deg)`;
    }
    if (scrollCue) {
      scrollCue.classList.toggle('is-hidden', p > 0.14);
    }

    const shouldBeOpen = p >= 0.62;
    if (shouldBeOpen !== isOpenedState) {
      isOpenedState = shouldBeOpen;
      if (depthStage) depthStage.classList.toggle('is-opened', isOpenedState);
      if (isOpenedState) {
        startConnectionSequence();
      } else {
        stopConnectionSequence();
      }
    }
  }

  function tick() {
    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.0015) {
      currentProgress = targetProgress;
      applyPose(currentProgress);
      rafId = null;
      return;
    }
    currentProgress += diff * 0.16;
    applyPose(currentProgress);
    rafId = requestAnimationFrame(tick);
  }

  function onScroll() {
    targetProgress = computeScrollTarget();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ------------------------------------------------------------
     4. SECUENCIA OLED RÁPIDA (STAGGER ÁGIL 0%..100% -> GOOGLE ONE)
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

  function stopConnectionSequence() {
    seqRunId++;
    if (!macScreen) return;
    macScreen.classList.remove('is-ready');
    macScreen.classList.add('is-loading');
    seqIcons.forEach((el) => el.classList.remove('is-connecting', 'is-connected'));
    setProgress(0, 'Conectando servicios…', 0);
  }

  function startConnectionSequence() {
    if (!macScreen || seqIcons.length !== 5) return;
    const myRun = ++seqRunId;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const alive = () => myRun === seqRunId;

    (async () => {
      while (alive()) {
        // 1. Aparecen todos los cuadros alrededor de la laptop abierta
        macScreen.classList.remove('is-ready');
        macScreen.classList.add('is-loading');
        seqIcons.forEach((el) => el.classList.remove('is-connecting', 'is-connected'));
        setProgress(0, 'Conectando servicios…', 0);
        await sleep(360);
        if (!alive()) return;

        // 2. Disparo rápido consecutivo (tuk-tuk-tuk-tuk-tuk) con ligera superposición en vuelo
        const staggerMs = 255;
        const impactDelayMs = 310;
        const finishDelayMs = 540;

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
            icon.classList.remove('is-connecting');
            icon.classList.add('is-connected');
          }, finishDelayMs);

          if (i < seqIcons.length - 1) {
            await sleep(staggerMs);
          }
        }

        // Esperar al último impacto y mostrar Google One Listo
        await sleep(finishDelayMs + 90);
        if (!alive()) return;

        setProgress(100, '¡100% Completado!', 5);
        flashPulse();
        await sleep(360);
        if (!alive()) return;

        macScreen.classList.remove('is-loading');
        macScreen.classList.add('is-ready');
        await sleep(3400);
      }
    })();
  }

  // Estado inicial al cargar (cerrada si estás en top=0, o sincronizada si recargas con scroll)
  targetProgress = computeScrollTarget();
  currentProgress = targetProgress;
  applyPose(currentProgress);
})();

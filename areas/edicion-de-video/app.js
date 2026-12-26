(() => {
  'use strict';

  const WHATSAPP_NUMBER = '59169109766';
  const waUrl = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  /* ============================================================
     DETECCIÓN ADAPTATIVA (teléfonos modestos / ahorro de datos)
     ============================================================ */
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const effType = (conn && conn.effectiveType) || '';
  const saveData = Boolean(conn && conn.saveData);
  const slowNet = saveData || effType === 'slow-2g' || effType === '2g' || effType === '3g';
  const verySlow = saveData || effType === 'slow-2g' || effType === '2g';

  /* ============================================================
     1. CATÁLOGO DE VIDEOS (ORDEN DESTACADO)
     ============================================================ */
  const VIDEOS = [
    {
      id: 'urbanizacion-laurita',
      title: 'Urbanización Laurita',
      category: 'Inmobiliaria & Urbanizaciones',
      subtitle: 'Trazado aéreo 3D de manzanas y lotes con tipografía comercial',
      poster: '/media/imagenes/miniaturas/urbanizacion-laurita-poster-sm.jpg?v=20261225opt2',
      posterFull: '/media/imagenes/portadas/urbanizacion-laurita-poster.jpg?v=20261203a',
      lite: '/media/videos/lite/urbanizacion-laurita-lite.mp4?v=20261225opt2',
      full: '/media/videos/hd/urbanizacion-laurita.mp4?v=20261203a'
    },
    {
      id: 'urbanizacion-virginia',
      title: 'Urbanización Virginia',
      category: 'Inmobiliaria & Urbanizaciones',
      subtitle: 'Recorrido aéreo con trazado de lotes, motion 3D y color cinematográfico',
      poster: '/media/imagenes/miniaturas/urbanizacion-virginia-poster-sm.jpg?v=20261225opt2',
      posterFull: '/media/imagenes/portadas/urbanizacion-virginia-poster.jpg?v=20261203a',
      lite: '/media/videos/lite/urbanizacion-virginia-lite.mp4?v=20261225opt2',
      full: '/media/videos/hd/urbanizacion-virginia.mp4?v=20261203a'
    },
    {
      id: 'cuadro-12',
      title: 'Departamento de Lujo',
      category: 'Condominios & Torres',
      subtitle: 'Exclusividad 240 m², garajes y vista panorámica',
      poster: '/media/imagenes/miniaturas/cuadro-12-poster-sm.jpg?v=20261225opt2',
      posterFull: '/media/imagenes/portadas/cuadro-12-poster.jpg',
      lite: '/media/videos/lite/cuadro-12-lite.mp4?v=20261225opt2',
      full: '/media/videos/hd/cuadro-12.mp4'
    },
    {
      id: 'cuadro-7',
      title: 'Terreno 13.000 m²',
      category: 'Inmobiliaria & Loteos',
      subtitle: 'Tracking 3D, delimitación de perímetro y visualización con dron',
      poster: '/media/imagenes/miniaturas/cuadro-7-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-7-poster.jpg',
      lite: '/media/videos/lite/cuadro-7-lite.mp4',
      full: '/media/videos/hd/cuadro-7.mp4'
    },
    {
      id: 'cuadro-9',
      title: 'Propiedad Comercial',
      category: 'Inversiones Inmobiliarias',
      subtitle: 'Motion graphics 3D, visualización de avenidas y plusvalía',
      poster: '/media/imagenes/miniaturas/cuadro-9-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-9-poster.jpg',
      lite: '/media/videos/lite/cuadro-9-lite.mp4?v=20261225opt2',
      full: '/media/videos/hd/cuadro-9.mp4'
    },
    {
      id: 'cuadro-13',
      title: 'Sport Fit',
      category: 'Fitness & Humor Viral',
      subtitle: 'Edición ágil de alta retención, efectos sonoros y dinamismo',
      poster: '/media/imagenes/miniaturas/cuadro-13-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-13-poster.jpg',
      lite: '/media/videos/lite/cuadro-13-lite.mp4',
      full: '/media/videos/hd/cuadro-13.mp4'
    },
    {
      id: 'cuadro-6',
      title: 'Promo Comercial',
      category: 'Comercio & Retail',
      subtitle: 'Gancho directo, ritmo acelerado y llamado a la acción',
      poster: '/media/imagenes/miniaturas/cuadro-6-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-6-poster.jpg',
      lite: '/media/videos/lite/cuadro-6-lite.mp4',
      full: '/media/videos/hd/cuadro-6.mp4'
    },
    {
      id: 'cuadro-11',
      title: 'Casa en Venta',
      category: 'Inmobiliaria & Casas',
      subtitle: 'Recorrido dinámico de propiedad con agente en cámara',
      poster: '/media/imagenes/miniaturas/cuadro-11-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-11-poster.jpg',
      lite: '/media/videos/lite/cuadro-11-lite.mp4?v=20261225opt2',
      full: '/media/videos/hd/cuadro-11.mp4'
    },
    {
      id: 'cuadro-10',
      title: 'Santa Cruz Inmobiliaria',
      category: 'Storytelling & Contenido',
      subtitle: 'Narrativa con orador, subtítulos dinámicos e identidad cruceña',
      poster: '/media/imagenes/miniaturas/cuadro-10-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-10-poster.jpg',
      lite: '/media/videos/lite/cuadro-10-lite.mp4',
      full: '/media/videos/hd/cuadro-10.mp4'
    },
    {
      id: 'cuadro-3',
      title: 'Chino Barber',
      category: 'Estilo & Lifestyle',
      subtitle: 'Cortes dinámicos, speed ramps y diseño sonoro',
      poster: '/media/imagenes/miniaturas/cuadro-3-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-3-poster.jpg',
      lite: '/media/videos/lite/cuadro-3-lite.mp4',
      full: '/media/videos/hd/cuadro-3.mp4'
    },
    {
      id: 'cuadro-8',
      title: 'Loteo Campestre',
      category: 'Desarrollo Inmobiliario',
      subtitle: 'Toma aérea cinematográfica, tipografía y escala de terreno',
      poster: '/media/imagenes/miniaturas/cuadro-8-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-8-poster.jpg',
      lite: '/media/videos/lite/cuadro-8-lite.mp4',
      full: '/media/videos/hd/cuadro-8.mp4'
    },
    {
      id: 'cuadro-4',
      title: 'NOVAFIT',
      category: 'Entrenamiento & Energía',
      subtitle: 'Colorización cinematográfica y ritmo publicitario',
      poster: '/media/imagenes/miniaturas/cuadro-4-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-4-poster.jpg',
      lite: '/media/videos/lite/cuadro-4-lite.mp4',
      full: '/media/videos/hd/cuadro-4.mp4'
    },
    {
      id: 'cuadro-2',
      title: 'Zambranos',
      category: 'Comercial & Marca',
      subtitle: 'Storytelling visual y retención para redes',
      poster: '/media/imagenes/miniaturas/cuadro-2-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-2-poster.jpg',
      lite: '/media/videos/lite/cuadro-2-lite.mp4',
      full: '/media/videos/hd/cuadro-2.mp4'
    }
  ];

  /* ============================================================
     2. MARCAS
     ============================================================ */
  const BRANDS = [
    { name: 'Century 21 Home', src: '/media/logos/century21-home.png' },
    { name: 'RE/MAX', src: '/media/logos/remax.png', cls: 'brand-logo--remax' },
    { name: 'Century 21', src: '/media/logos/c21.png' },
    { name: 'Urbanización Rosario', src: '/media/logos/urbanizacion-rosario.png' },
    { name: 'Sport Fit', src: '/media/logos/sportfit.png' },
    { name: 'NOVAFIT', src: '/media/logos/novafit.png' },
    { name: 'KORUM FIT', src: '/media/logos/korum-fit.png' },
    { name: 'Sync Creative', src: '/media/logos/logo-degradado.png' }
  ];

  /* ============================================================
     3. PLANES DE EDICIÓN Y ADICIONALES (PRECIOS REALES EN Bs.)
     ============================================================ */
  const DURATION_PLANS = [
    {
      id: 'hasta-30',
      label: 'Hasta 30 seg',
      maxSec: 30,
      tag: 'Reels / TikToks de impacto rápido',
      basicPrice: 120,
      advancedPrice: 220
    },
    {
      id: '31-a-60',
      label: '31 a 60 seg',
      maxSec: 60,
      tag: 'Formato ideal para anuncios y ventas',
      basicPrice: 180,
      advancedPrice: 320,
      popular: true
    },
    {
      id: '61-a-90',
      label: '61 a 90 seg',
      maxSec: 90,
      tag: 'Explicaciones completas y demostraciones',
      basicPrice: 250,
      advancedPrice: 430
    },
    {
      id: '91-a-120',
      label: '91 a 120 seg',
      maxSec: 120,
      tag: 'Producción extensa e inmobiliaria',
      basicPrice: 320,
      advancedPrice: 550
    }
  ];

  const BASIC_ITEMS = [
    { lead: 'Material listo:', text: 'envías tus tomas de video y guion' },
    { lead: 'Montaje profesional', text: 'en DaVinci Resolve Studio' },
    { lead: 'Contenido con IA:', text: '1 video con inteligencia artificial incluido' },
    { lead: 'Música y sonido:', text: 'pista acorde al ritmo + SFX base' },
    { lead: 'Títulos y subtítulos', text: 'dinámicos + balance de color' },
    { lead: '2 revisiones incluidas', text: 'sobre el mismo guion' }
  ];

  const ADVANCED_ITEMS = [
    { lead: 'Dirección de ritmo:', text: 'estructuramos tus tomas y guion' },
    { lead: 'Color cine y audio:', text: 'LUTs (.cube), speed ramps y Fairlight' },
    { lead: 'Motion 3D en Fusion:', text: 'señaladores y textos flotantes' },
    { lead: '1 terreno animado:', text: 'marcado y trazado aéreo profesional' },
    { lead: 'Contenido con IA:', text: '2 videos con inteligencia artificial + 1 locución' },
    { lead: '2 revisiones incluidas', text: 'sin costo adicional' }
  ];

  const EXTRA_DEFS = [
    {
      key: 'aiVideos',
      title: 'Video extra con IA',
      detail: 'Escena o apoyo visual generado',
      unitPrice: () => 50,
      max: 10,
      formatVal: (v) => String(v),
      formatPrice: () => '+Bs. 50 c/u'
    },
    {
      key: 'terrains',
      title: 'Terreno adicional',
      detail: 'Trazado y delimitación 3D extra',
      unitPrice: () => 80,
      max: 10,
      formatVal: (v) => String(v),
      formatPrice: () => '+Bs. 80 c/u'
    },
    {
      key: 'revisions',
      title: 'Revisión extra (3ra+)',
      detail: 'Ajuste adicional fuera de las 2 incluidas',
      unitPrice: (tier) => (tier === 'basic' ? 30 : 60),
      max: 10,
      formatVal: (v) => String(v),
      formatPrice: (tier) => `+Bs. ${tier === 'basic' ? 30 : 60} c/u`
    },
    {
      key: 'extraSecBlocks',
      title: 'Segundos extra (+10s)',
      detail: 'Suma de 10 en 10 seg a tu video',
      unitPrice: (tier) => (tier === 'basic' ? 20 : 35),
      max: 18,
      formatVal: (v) => (v > 0 ? `+${v * 10}s` : '0s'),
      formatPrice: (tier) => `+Bs. ${tier === 'basic' ? 20 : 35} / 10s`
    }
  ];

  const ICON_MUTED =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
  const ICON_SOUND =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const ICON_CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

  /* ============================================================
     ENLACES WHATSAPP GLOBALES
     ============================================================ */
  document.querySelectorAll('[data-wa]').forEach((el) => {
    el.setAttribute('href', waUrl(el.getAttribute('data-wa')));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  /* ============================================================
     HEADER SCROLL STATE (ESTILO CRY)
     ============================================================ */
  const siteHeader = document.getElementById('siteHeader');
  const heroEl = document.getElementById('inicio');
  const marcasEl = document.getElementById('marcas');
  let scrollTicking = false;
  const syncHeader = () => {
    scrollTicking = false;
    if (!siteHeader || !heroEl) return;
    const darkSpan = heroEl.offsetHeight + (marcasEl ? marcasEl.offsetHeight : 0);
    const threshold = Math.max(240, darkSpan - 72);
    siteHeader.classList.toggle('is-scrolled', window.scrollY > threshold);
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(syncHeader);
      }
    },
    { passive: true }
  );
  syncHeader();

  /* ============================================================
     LIGHTBOX HD CON AUDIO (PAUSA EL HERO PARA CERO CONTENCIÓN)
     ============================================================ */
  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxClose = document.getElementById('lightboxClose');

  let activeIdx = 0;
  let featuredUnmuted = false;
  let paused = false;
  let heroInView = true;
  let isPointerDown = false;
  let startX = 0;
  let didDrag = false;
  let lastPosterSrc = '';
  let hasMountedInitial = false;
  let activeCardVideo = null;
  let ambientRafId = 0;
  let lastAmbientDraw = 0;
  const cfCards = [];

  function openLightbox(item) {
    if (activeCardVideo) {
      featuredUnmuted = false;
      activeCardVideo.muted = true;
      activeCardVideo.pause();
      syncFeaturedMuteUi();
    }
    lightboxMeta.textContent = `${item.category} · DAVINCI RESOLVE STUDIO`;
    lightboxTitle.textContent = item.title;
    lightboxVideo.poster = item.posterFull || item.poster;
    lightboxVideo.src = slowNet ? item.lite : item.full;
    lightboxVideo.muted = false;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxVideo.play().catch(() => {});
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
    document.body.style.overflow = '';
    if (heroInView && !document.hidden && activeCardVideo) {
      activeCardVideo.play().catch(() => {});
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* ============================================================
     HERO COVERFLOW 3D + MOTOR AMBIENTAL CANVAS GPU (1 SOLO DECODIFICADOR)
     ============================================================ */
  const coverflowStage = document.getElementById('coverflowStage');
  const coverflowTrack = document.getElementById('coverflowTrack');
  const reelPrev = document.getElementById('reelPrev');
  const reelNext = document.getElementById('reelNext');
  const cfDots = document.getElementById('cfDots');
  const cfProgressFill = document.getElementById('cfProgressFill');
  const cfTimeLabel = document.getElementById('cfTimeLabel');
  const cfExpandBtn = document.getElementById('cfExpandBtn');
  const heroWaCta = document.getElementById('heroWaCta');
  const heroFeaturedMute = document.getElementById('heroFeaturedMute');
  const heroAmbientGhost = document.getElementById('heroAmbientGhost');
  const heroAmbientPoster = document.getElementById('heroAmbientPoster');
  const heroAmbientCanvas = document.getElementById('heroAmbientCanvas');
  const ambientCtx = heroAmbientCanvas
    ? heroAmbientCanvas.getContext('2d', { alpha: false })
    : null;
  const heroInfo = document.getElementById('heroInfo');
  const heroCategory = document.getElementById('heroCategory');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');
  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  };

  function syncFeaturedMuteUi() {
    if (!heroFeaturedMute) return;
    heroFeaturedMute.classList.toggle('is-unmuted', featuredUnmuted);
    heroFeaturedMute.innerHTML = featuredUnmuted ? ICON_SOUND : ICON_MUTED;
    heroFeaturedMute.setAttribute('aria-label', featuredUnmuted ? 'Silenciar audio' : 'Activar audio');
  }

  function signedOffset(idx, center, total) {
    let diff = idx - center;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  function stopAmbientLoop() {
    if (ambientRafId) {
      cancelAnimationFrame(ambientRafId);
      ambientRafId = 0;
    }
  }

  function drawAmbientFrame() {
    if (!ambientCtx || !heroAmbientCanvas || !activeCardVideo) return;
    if (activeCardVideo.readyState >= 2) {
      try {
        ambientCtx.drawImage(
          activeCardVideo,
          0,
          0,
          heroAmbientCanvas.width,
          heroAmbientCanvas.height
        );
        heroAmbientCanvas.classList.add('is-ready');
      } catch (_) {}
    }
  }

  function startAmbientLoop() {
    stopAmbientLoop();
    if (!ambientCtx || !activeCardVideo || verySlow) return;
    const tick = (now) => {
      if (
        !activeCardVideo ||
        activeCardVideo.paused ||
        activeCardVideo.ended ||
        !heroInView ||
        document.hidden
      ) {
        ambientRafId = 0;
        return;
      }
      if (now - lastAmbientDraw >= 55) {
        lastAmbientDraw = now;
        drawAmbientFrame();
      }
      ambientRafId = requestAnimationFrame(tick);
    };
    ambientRafId = requestAnimationFrame(tick);
  }

  function buildCoverflow() {
    if (!coverflowTrack) return;
    const frag = document.createDocumentFragment();

    VIDEOS.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'cf-card';
      card.dataset.idx = String(idx);
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', idx === 0 ? '0' : '-1');
      card.setAttribute('aria-label', `${item.title} — ${item.category}`);
      const isCenter = idx === 0;
      const isAdjacent = idx === 1 || idx === VIDEOS.length - 1;
      const imgPriority = isCenter ? 'fetchpriority="high"' : isAdjacent ? '' : 'loading="lazy"';
      card.innerHTML = `
        <img class="cf-card__poster" src="${item.poster}" alt="${item.title}" width="360" height="640" decoding="async" ${imgPriority} />
        <div class="cf-card__scrim"></div>
        <div class="cf-card__label">
          <span>${item.category}</span>
          <strong>${item.title}</strong>
        </div>
      `;

      card.addEventListener('click', () => {
        if (didDrag) return;
        if (idx === activeIdx) {
          openLightbox(VIDEOS[activeIdx]);
        } else {
          setActiveVideo(idx);
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });

      cfCards.push(card);
      frag.appendChild(card);
    });

    coverflowTrack.innerHTML = '';
    coverflowTrack.appendChild(frag);

    if (cfDots) {
      cfDots.innerHTML = VIDEOS.map(
        (v, idx) =>
          `<button type="button" class="cf-dot ${idx === 0 ? 'is-active' : ''}" data-dot="${idx}" aria-label="Ver ${v.title}"></button>`
      ).join('');
      cfDots.addEventListener('click', (e) => {
        const dot = e.target.closest('.cf-dot');
        if (!dot) return;
        setActiveVideo(Number(dot.dataset.dot));
      });
    }
  }

  function mountAmbientBackground(item) {
    // Reutilizamos item.poster (88 KB ya en caché del Coverflow) en lugar de descargar 459 KB extra
    const posterSrc = item.poster;
    const animateTransition = hasMountedInitial && lastPosterSrc && lastPosterSrc !== posterSrc;

    if (heroAmbientGhost) heroAmbientGhost.src = animateTransition ? lastPosterSrc : posterSrc;
    if (heroAmbientPoster) {
      heroAmbientPoster.src = posterSrc;
      if (animateTransition) {
        heroAmbientPoster.classList.remove('is-fading');
        void heroAmbientPoster.offsetWidth;
        heroAmbientPoster.classList.add('is-fading');
      }
    }
    if (heroAmbientCanvas) heroAmbientCanvas.classList.remove('is-ready');

    lastPosterSrc = posterSrc;
    hasMountedInitial = true;
  }

  let unlockBound = false;
  function bindAutoplayUnlock() {
    if (unlockBound) return;
    unlockBound = true;
    const tryUnlock = () => {
      unlockBound = false;
      if (activeCardVideo && heroInView && !document.hidden && (!lightbox || lightbox.hidden)) {
        if (!featuredUnmuted) activeCardVideo.muted = true;
        activeCardVideo.play().catch(() => {});
      }
    };
    ['touchstart', 'pointerdown', 'scroll'].forEach((ev) => {
      window.addEventListener(ev, tryUnlock, { once: true, passive: true });
    });
  }

  function attemptHeroPlay(vid) {
    if (!vid || vid !== activeCardVideo) return;
    if (!heroInView || document.hidden || (lightbox && !lightbox.hidden)) return;
    if (!featuredUnmuted) {
      vid.muted = true;
      vid.defaultMuted = true;
    }
    const p = vid.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // Si falló con audio activado por política del navegador, forzar muted y reintentar
        if (featuredUnmuted) {
          featuredUnmuted = false;
          vid.muted = true;
          vid.defaultMuted = true;
          syncFeaturedMuteUi();
          vid.play().catch(() => bindAutoplayUnlock());
        } else {
          bindAutoplayUnlock();
        }
      });
    }
  }

  function mountActiveCardVideo(card, item) {
    stopAmbientLoop();
    if (activeCardVideo) {
      activeCardVideo.pause();
      activeCardVideo.removeAttribute('src');
      activeCardVideo.remove();
      activeCardVideo = null;
    }
    if (cfProgressFill) cfProgressFill.style.width = '0%';
    if (cfTimeLabel) cfTimeLabel.textContent = '0:00';
    if (!card || saveData) return;

    const vid = document.createElement('video');
    vid.className = 'cf-card__video';
    vid.muted = !featuredUnmuted;
    vid.defaultMuted = !featuredUnmuted;
    vid.autoplay = true;
    vid.loop = false;
    vid.playsInline = true;
    vid.preload = 'auto';
    if (!featuredUnmuted) vid.setAttribute('muted', '');
    vid.setAttribute('autoplay', '');
    vid.setAttribute('playsinline', '');
    vid.setAttribute('webkit-playsinline', '');
    vid.poster = item.poster;
    vid.src = item.lite;

    const revealVideo = () => {
      if (vid !== activeCardVideo) return;
      vid.classList.add('is-ready');
      drawAmbientFrame();
    };

    vid.addEventListener('loadedmetadata', () => attemptHeroPlay(vid), { once: true });
    vid.addEventListener(
      'loadeddata',
      () => {
        revealVideo();
        attemptHeroPlay(vid);
      },
      { once: true }
    );
    vid.addEventListener(
      'canplay',
      () => {
        revealVideo();
        if (vid.paused) attemptHeroPlay(vid);
      },
      { once: true }
    );
    vid.addEventListener('playing', () => {
      if (vid !== activeCardVideo) return;
      revealVideo();
      startAmbientLoop();
    });
    vid.addEventListener('play', () => {
      if (vid === activeCardVideo) startAmbientLoop();
    });
    vid.addEventListener('pause', () => {
      if (vid === activeCardVideo) stopAmbientLoop();
    });
    vid.addEventListener('timeupdate', () => {
      if (vid !== activeCardVideo) return;
      if (vid.duration && isFinite(vid.duration)) {
        const pct = Math.min(100, (vid.currentTime / vid.duration) * 100);
        if (cfProgressFill) cfProgressFill.style.width = `${pct}%`;
        if (cfTimeLabel) cfTimeLabel.textContent = `${fmtTime(vid.currentTime)} / ${fmtTime(vid.duration)}`;
      }
    });
    vid.addEventListener('ended', () => {
      if (vid !== activeCardVideo) return;
      stopAmbientLoop();
      const searchDropdownEl = document.getElementById('searchDropdown');
      const searchOpen = Boolean(searchDropdownEl && !searchDropdownEl.hidden);
      const canAdvance =
        !reduceMotion &&
        !paused &&
        !featuredUnmuted &&
        !document.hidden &&
        (!lightbox || lightbox.hidden) &&
        !searchOpen &&
        window.scrollY < 420;
      if (canAdvance) {
        setActiveVideo(activeIdx + 1);
      } else {
        vid.currentTime = 0;
        attemptHeroPlay(vid);
      }
    });

    card.insertBefore(vid, card.querySelector('.cf-card__scrim'));
    activeCardVideo = vid;
    vid.load();
    attemptHeroPlay(vid);
  }

  function renderKineticTitle(el, text) {
    if (!el) return;
    el.setAttribute('aria-label', text);
    el.innerHTML = '';
    const words = String(text || '').split(' ');
    let charIdx = 0;
    words.forEach((word, wIdx) => {
      const wSpan = document.createElement('span');
      wSpan.className = 'hero-title__word';
      wSpan.setAttribute('aria-hidden', 'true');
      for (const ch of word) {
        const cSpan = document.createElement('span');
        cSpan.className = 'hero-title__char';
        cSpan.style.setProperty('--ci', String(charIdx++));
        cSpan.textContent = ch;
        wSpan.appendChild(cSpan);
      }
      el.appendChild(wSpan);
      if (wIdx < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  }

  function setActiveVideo(nextIdx) {
    activeIdx = ((nextIdx % VIDEOS.length) + VIDEOS.length) % VIDEOS.length;
    const item = VIDEOS[activeIdx];

    cfCards.forEach((card, idx) => {
      const off = signedOffset(idx, activeIdx, VIDEOS.length);
      let pos = off < 0 ? 'far-left' : 'far-right';
      if (off >= -2 && off <= 2) pos = String(off);
      card.dataset.pos = pos;
      card.setAttribute('tabindex', off === 0 ? '0' : '-1');
    });

    if (cfDots) {
      cfDots.querySelectorAll('.cf-dot').forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeIdx);
      });
    }

    mountAmbientBackground(item);
    mountActiveCardVideo(cfCards[activeIdx], item);

    if (heroInfo) {
      heroInfo.classList.remove('is-entering');
      void heroInfo.offsetWidth;
      heroInfo.classList.add('is-entering');
    }
    if (heroCategory) heroCategory.textContent = item.category;
    if (heroTitle) renderKineticTitle(heroTitle, item.title);
    if (heroDesc) heroDesc.textContent = item.subtitle;
    if (heroWaCta) {
      heroWaCta.href = waUrl(
        `Hola CRY Studio, vi el video "${item.title}" en su portafolio y deseo cotizar una edición similar.`
      );
    }
  }

  if (heroFeaturedMute) {
    syncFeaturedMuteUi();
    heroFeaturedMute.addEventListener('click', () => {
      featuredUnmuted = !featuredUnmuted;
      if (activeCardVideo) {
        activeCardVideo.muted = !featuredUnmuted;
        if (featuredUnmuted) activeCardVideo.play().catch(() => {});
      }
      syncFeaturedMuteUi();
    });
  }

  if (cfExpandBtn) {
    cfExpandBtn.addEventListener('click', () => openLightbox(VIDEOS[activeIdx]));
  }

  if (reelPrev) reelPrev.addEventListener('click', () => setActiveVideo(activeIdx - 1));
  if (reelNext) reelNext.addEventListener('click', () => setActiveVideo(activeIdx + 1));

  // Swipe táctil y arrastre horizontal en el Coverflow
  if (coverflowStage) {
    coverflowStage.addEventListener('mouseenter', () => { paused = true; });
    coverflowStage.addEventListener('mouseleave', () => { paused = false; });

    coverflowStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isPointerDown = true;
      didDrag = false;
      startX = e.clientX;
    });
    window.addEventListener('pointerup', (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      isPointerDown = false;
      if (Math.abs(dx) > 42) {
        didDrag = true;
        setActiveVideo(dx < 0 ? activeIdx + 1 : activeIdx - 1);
        setTimeout(() => { didDrag = false; }, 120);
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    const searchDropdownEl = document.getElementById('searchDropdown');
    const searchOpen = Boolean(searchDropdownEl && !searchDropdownEl.hidden);
    if ((lightbox && !lightbox.hidden) || searchOpen || window.scrollY > 420) return;
    if (e.key === 'ArrowRight') setActiveVideo(activeIdx + 1);
    if (e.key === 'ArrowLeft') setActiveVideo(activeIdx - 1);
  });

  function syncHeroPlayback() {
    const shouldPlay = heroInView && !document.hidden && (!lightbox || lightbox.hidden);
    if (shouldPlay) {
      if (activeCardVideo) activeCardVideo.play().catch(() => {});
    } else {
      stopAmbientLoop();
      if (activeCardVideo) activeCardVideo.pause();
    }
  }

  if (heroEl && 'IntersectionObserver' in window) {
    const heroVisObs = new IntersectionObserver(
      (entries) => {
        heroInView = entries.some((en) => en.isIntersecting);
        syncHeroPlayback();
      },
      { threshold: 0.08 }
    );
    heroVisObs.observe(heroEl);
  }
  document.addEventListener('visibilitychange', syncHeroPlayback);

  const mobileBar = document.querySelector('.mobile-pillar-bar');
  if (mobileBar) mobileBar.scrollLeft = 0;

  buildCoverflow();
  setActiveVideo(0);

  /* ============================================================
     RENDER MARCAS (LOOP INFINITO CON PAUSA FUERA DE PANTALLA)
     ============================================================ */
  const brandTrack = document.getElementById('brandTrack');
  if (brandTrack) {
    const half = [...BRANDS, ...BRANDS];
    const items = [...half, ...half];
    brandTrack.innerHTML = items
      .map(
        (b) =>
          `<div class="brand-tile"><img class="${b.cls || ''}" src="${b.src}" alt="${b.name}" width="120" height="32" loading="lazy" decoding="async" /></div>`
      )
      .join('');

    if (marcasEl && 'IntersectionObserver' in window) {
      const brandIo = new IntersectionObserver(
        (entries) => {
          const vis = entries.some((e) => e.isIntersecting);
          marcasEl.classList.toggle('is-paused', !vis);
        },
        { threshold: 0.01 }
      );
      brandIo.observe(marcasEl);
    }
  }

  /* ============================================================
     SECCIÓN ENFOQUE (PROPUESTA 17 GLASS): COREOGRAFÍA AL SCROLL + SPOTLIGHT
     ============================================================ */
  const dvSection = document.getElementById('enfoque');
  if (dvSection) {
    if ('IntersectionObserver' in window) {
      const dvIo = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            dvSection.classList.add('is-revealed');
            dvIo.disconnect();
          }
        },
        { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
      );
      dvIo.observe(dvSection);
    } else {
      dvSection.classList.add('is-revealed');
    }

    // Spotlight radial sutil solo en dispositivos con puntero fino
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const cards = dvSection.querySelectorAll('.dv-card');
      cards.forEach((card) => {
        let raf = 0;
        let lastX = 0;
        let lastY = 0;
        card.addEventListener(
          'pointermove',
          (e) => {
            const rect = card.getBoundingClientRect();
            lastX = e.clientX - rect.left;
            lastY = e.clientY - rect.top;
            if (!raf) {
              raf = requestAnimationFrame(() => {
                card.style.setProperty('--mx', `${Math.round(lastX)}px`);
                card.style.setProperty('--my', `${Math.round(lastY)}px`);
                raf = 0;
              });
            }
          },
          { passive: true }
        );
      });
    }
  }

  /* ============================================================
     RENDER PLANES DE EDICIÓN + COTIZADOR INTERACTIVO DE ADICIONALES
     ============================================================ */
  const durationTabs = document.getElementById('durationTabs');
  const activeDurationHint = document.getElementById('activeDurationHint');
  const basicPriceEl = document.getElementById('basicPrice');
  const advancedPriceEl = document.getElementById('advancedPrice');
  const basicCta = document.getElementById('basicCta');
  const advancedCta = document.getElementById('advancedCta');
  const basicList = document.getElementById('basicList');
  const advancedList = document.getElementById('advancedList');
  const extrasGrid = document.getElementById('extrasGrid');
  const basicPlanCard = document.getElementById('basicPlanCard');
  const advancedPlanCard = document.getElementById('advancedPlanCard');
  const basicSelectPill = document.getElementById('basicSelectPill');
  const advancedSelectPill = document.getElementById('advancedSelectPill');
  const extrasTierSwitch = document.getElementById('extrasTierSwitch');
  const extrasResetBtn = document.getElementById('extrasResetBtn');
  const extrasSmartTip = document.getElementById('extrasSmartTip');
  const extrasSmartText = document.getElementById('extrasSmartText');
  const extrasSmartApply = document.getElementById('extrasSmartApply');
  const extrasBaseLabel = document.getElementById('extrasBaseLabel');
  const extrasBasePrice = document.getElementById('extrasBasePrice');
  const extrasAddRow = document.getElementById('extrasAddRow');
  const extrasAddLabel = document.getElementById('extrasAddLabel');
  const extrasAddPrice = document.getElementById('extrasAddPrice');
  const extrasTotalDur = document.getElementById('extrasTotalDur');
  const extrasTotalAmount = document.getElementById('extrasTotalAmount');
  const extrasWaCta = document.getElementById('extrasWaCta');
  const extrasWaText = document.getElementById('extrasWaText');
  const mobilePlanBar = document.getElementById('mobilePlanBar');
  const mobilePlanMeta = document.getElementById('mobilePlanMeta');
  const mobilePlanPrice = document.getElementById('mobilePlanPrice');
  const mobilePlanWa = document.getElementById('mobilePlanWa');
  const plansSectionNode = document.getElementById('planes');

  if (basicList) {
    basicList.innerHTML = BASIC_ITEMS.map(
      (item) => `<li>${ICON_CHECK}<span><strong>${item.lead}</strong> ${item.text}</span></li>`
    ).join('');
  }
  if (advancedList) {
    advancedList.innerHTML = ADVANCED_ITEMS.map(
      (item) => `<li>${ICON_CHECK}<span><strong>${item.lead}</strong> ${item.text}</span></li>`
    ).join('');
  }

  let selectedDurationIdx = 1; // 31 a 60 seg por defecto
  let selectedPlanTier = 'advanced'; // Edición Avanzada seleccionada por defecto
  let planesInView = false;
  let smartSuggestion = null;
  const extrasState = {
    aiVideos: 0,
    terrains: 0,
    revisions: 0,
    extraSecBlocks: 0
  };

  function getTierPrice(plan, tier) {
    return tier === 'basic' ? plan.basicPrice : plan.advancedPrice;
  }

  function findSmartDurationUpgrade(tier, currentIdx, extraSecBlocks) {
    if (extraSecBlocks <= 0) return null;
    const currentPlan = DURATION_PLANS[currentIdx];
    const per10 = tier === 'basic' ? 20 : 35;
    const currentDurCost = getTierPrice(currentPlan, tier) + extraSecBlocks * per10;
    const targetSec = currentPlan.maxSec + extraSecBlocks * 10;

    let best = null;
    for (let idx = currentIdx + 1; idx < DURATION_PLANS.length; idx++) {
      const cand = DURATION_PLANS[idx];
      const remSec = Math.max(0, targetSec - cand.maxSec);
      const remBlocks = Math.ceil(remSec / 10);
      const candCost = getTierPrice(cand, tier) + remBlocks * per10;
      const savings = currentDurCost - candCost;
      if (savings > 0 || (savings === 0 && remBlocks < extraSecBlocks)) {
        if (!best || candCost < best.candCost || (candCost === best.candCost && idx > best.targetIdx)) {
          best = {
            targetIdx: idx,
            targetPlan: cand,
            remBlocks,
            candCost,
            savings
          };
        }
      }
    }
    return best;
  }

  function buildCustomWaMessage(plan, tier, basePrice, extrasCost, totalPrice) {
    const tierName = tier === 'basic' ? 'Edición Básica' : 'Edición Avanzada';
    const includedAi = tier === 'basic' ? '1 video con IA incluido' : '2 videos con IA + 1 locución incluidos';
    const lines = [
      'Hola CRY Studio, armé mi plan de edición de video:',
      `• Plan base: *${tierName}* (${plan.label}) — Bs. ${basePrice}`,
      `• Incluye: ${includedAi}`
    ];

    const extraLines = [];
    if (extrasState.aiVideos > 0) {
      extraLines.push(`  - ${extrasState.aiVideos} video${extrasState.aiVideos > 1 ? 's' : ''} extra con IA (+Bs. ${extrasState.aiVideos * 50})`);
    }
    if (extrasState.terrains > 0) {
      extraLines.push(`  - ${extrasState.terrains} terreno${extrasState.terrains > 1 ? 's' : ''} adicional${extrasState.terrains > 1 ? 'es' : ''} (+Bs. ${extrasState.terrains * 80})`);
    }
    if (extrasState.revisions > 0) {
      const unit = tier === 'basic' ? 30 : 60;
      extraLines.push(`  - ${extrasState.revisions} revisión${extrasState.revisions > 1 ? 'es' : ''} extra (+Bs. ${extrasState.revisions * unit})`);
    }
    if (extrasState.extraSecBlocks > 0) {
      const unit = tier === 'basic' ? 20 : 35;
      extraLines.push(`  - +${extrasState.extraSecBlocks * 10} seg extras (+Bs. ${extrasState.extraSecBlocks * unit})`);
    }

    if (extraLines.length > 0) {
      lines.push('• Adicionales seleccionados:');
      lines.push(...extraLines);
      const totalMaxSec = plan.maxSec + extrasState.extraSecBlocks * 10;
      lines.push(`• Duración total estimada: hasta ${totalMaxSec} seg`);
    }
    lines.push(`• Total estimado: *Bs. ${totalPrice}*`);
    lines.push('¿Podemos coordinar el inicio?');
    return lines.join('\n');
  }

  function renderExtrasControls() {
    if (!extrasGrid) return;
    extrasGrid.innerHTML = EXTRA_DEFS.map((ex) => {
      const val = extrasState[ex.key];
      const unit = ex.unitPrice(selectedPlanTier);
      const subCost = val * unit;
      const isActive = val > 0;
      return `
        <div class="extra-row extra-row--interactive ${isActive ? 'is-active' : ''}" data-extra-key="${ex.key}">
          <div class="extra-row__info">
            <span class="extra-row__title">${ex.title}</span>
            <span class="extra-row__detail">${isActive ? `${ex.formatPrice(selectedPlanTier)} · <b>+Bs. ${subCost}</b>` : ex.formatPrice(selectedPlanTier)}</span>
          </div>
          <div class="extra-stepper" role="group" aria-label="Cantidad de ${ex.title}">
            <button type="button" class="extra-stepper__btn" data-step-dir="-1" data-extra-key="${ex.key}" ${val <= 0 ? 'disabled' : ''} aria-label="Quitar ${ex.title}">−</button>
            <span class="extra-stepper__val">${ex.formatVal(val)}</span>
            <button type="button" class="extra-stepper__btn" data-step-dir="1" data-extra-key="${ex.key}" ${val >= ex.max ? 'disabled' : ''} aria-label="Agregar ${ex.title}">+</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function syncMobilePlanBar(hasExtras) {
    if (!mobilePlanBar) return;
    const show = hasExtras && planesInView;
    mobilePlanBar.classList.toggle('is-visible', show);
    mobilePlanBar.setAttribute('aria-hidden', String(!show));
    document.body.classList.toggle('has-mobile-plan-bar', show);
  }

  function renderDurationState() {
    const plan = DURATION_PLANS[selectedDurationIdx];
    const basePrice = getTierPrice(plan, selectedPlanTier);
    const tierShort = selectedPlanTier === 'basic' ? 'Básica' : 'Avanzada';

    if (durationTabs) {
      durationTabs.querySelectorAll('.duration-tab').forEach((btn, idx) => {
        const active = idx === selectedDurationIdx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }
    if (activeDurationHint) {
      activeDurationHint.textContent = `${plan.label} · ${plan.tag}`;
    }
    document.querySelectorAll('[data-duration-label]').forEach((el) => {
      el.textContent = plan.label;
    });
    if (basicPriceEl) basicPriceEl.textContent = plan.basicPrice;
    if (advancedPriceEl) advancedPriceEl.textContent = plan.advancedPrice;

    // Estado visual de tarjeta seleccionada
    const isBasicSel = selectedPlanTier === 'basic';
    if (basicPlanCard) basicPlanCard.classList.toggle('is-selected', isBasicSel);
    if (advancedPlanCard) advancedPlanCard.classList.toggle('is-selected', !isBasicSel);
    if (basicSelectPill) {
      basicSelectPill.textContent = isBasicSel ? 'Seleccionado' : 'Elegir';
      basicSelectPill.classList.toggle('is-active', isBasicSel);
    }
    if (advancedSelectPill) {
      advancedSelectPill.textContent = !isBasicSel ? 'Seleccionado' : 'Elegir';
      advancedSelectPill.classList.toggle('is-active', !isBasicSel);
    }
    if (extrasTierSwitch) {
      extrasTierSwitch.querySelectorAll('.extras-tier-btn').forEach((b) => {
        const on = b.dataset.tier === selectedPlanTier;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    // Cálculo en vivo de Adicionales
    const extrasCost = EXTRA_DEFS.reduce(
      (sum, ex) => sum + extrasState[ex.key] * ex.unitPrice(selectedPlanTier),
      0
    );
    const activeExtrasCount = Object.values(extrasState).filter((v) => v > 0).length;
    const hasExtras = activeExtrasCount > 0;
    const totalPrice = basePrice + extrasCost;
    const extraSecs = extrasState.extraSecBlocks * 10;
    const durLabel = extraSecs > 0 ? `${plan.label} + ${extraSecs}s (hasta ${plan.maxSec + extraSecs}s)` : plan.label;

    renderExtrasControls();

    // Sugerencia inteligente de tramo superior
    smartSuggestion = findSmartDurationUpgrade(selectedPlanTier, selectedDurationIdx, extrasState.extraSecBlocks);
    if (extrasSmartTip && extrasSmartText && extrasSmartApply) {
      if (smartSuggestion) {
        extrasSmartTip.hidden = false;
        if (smartSuggestion.savings > 0) {
          extrasSmartText.innerHTML = `Con <strong>+${extraSecs}s</strong> te conviene subir a <strong>${smartSuggestion.targetPlan.label}</strong> y ahorras <strong>Bs. ${smartSuggestion.savings}</strong>.`;
          extrasSmartApply.textContent = `Subir a ${smartSuggestion.targetPlan.label} (-Bs. ${smartSuggestion.savings})`;
        } else {
          extrasSmartText.innerHTML = `Con <strong>+${extraSecs}s</strong> entras directo al plan <strong>${smartSuggestion.targetPlan.label}</strong> por el mismo precio.`;
          extrasSmartApply.textContent = `Cambiar a ${smartSuggestion.targetPlan.label}`;
        }
      } else {
        extrasSmartTip.hidden = true;
      }
    }

    // Resumen en vivo en tarjeta Adicionales
    if (extrasResetBtn) extrasResetBtn.hidden = !hasExtras;
    if (extrasBaseLabel) extrasBaseLabel.textContent = `${tierShort} · ${plan.label}`;
    if (extrasBasePrice) extrasBasePrice.textContent = `Bs. ${basePrice}`;
    if (extrasAddRow && extrasAddLabel && extrasAddPrice) {
      extrasAddRow.hidden = !hasExtras;
      extrasAddLabel.textContent = `Adicionales (${activeExtrasCount})`;
      extrasAddPrice.textContent = `+Bs. ${extrasCost}`;
    }
    if (extrasTotalDur) extrasTotalDur.textContent = `Duración: ${durLabel}`;
    if (extrasTotalAmount) extrasTotalAmount.textContent = `Bs. ${totalPrice}`;

    const customWaHref = waUrl(buildCustomWaMessage(plan, selectedPlanTier, basePrice, extrasCost, totalPrice));
    if (extrasWaCta) extrasWaCta.href = customWaHref;
    if (extrasWaText) {
      extrasWaText.textContent = hasExtras
        ? `Solicitar personalizado · Bs. ${totalPrice}`
        : `Solicitar ${tierShort} · Bs. ${basePrice}`;
    }

    // Botones de las tarjetas Básica y Avanzada (si es la activa y tiene extras, refleja el total)
    if (basicCta) {
      const basicLabel = basicCta.querySelector('.plan-cta__text');
      const useCustom = isBasicSel && hasExtras;
      const labelText = useCustom
        ? `Solicitar Básica + extras · Bs. ${totalPrice}`
        : `Solicitar Básica · Bs. ${plan.basicPrice}`;
      if (basicLabel) basicLabel.textContent = labelText;
      else basicCta.textContent = labelText;
      basicCta.href = useCustom
        ? customWaHref
        : waUrl(
            `Hola CRY Studio, quiero contratar *Edición Básica* (${plan.label} - Bs. ${plan.basicPrice}, incluye 1 video con IA). Tengo mis tomas listas para empezar.`
          );
      basicCta.target = '_blank';
      basicCta.rel = 'noopener noreferrer';
    }
    if (advancedCta) {
      const advLabel = advancedCta.querySelector('.plan-cta__text');
      const useCustom = !isBasicSel && hasExtras;
      const labelText = useCustom
        ? `Solicitar Avanzada + extras · Bs. ${totalPrice}`
        : `Solicitar Avanzada · Bs. ${plan.advancedPrice}`;
      if (advLabel) advLabel.textContent = labelText;
      else advancedCta.textContent = labelText;
      advancedCta.href = useCustom
        ? customWaHref
        : waUrl(
            `Hola CRY Studio, quiero contratar *Edición Avanzada* (${plan.label} - Bs. ${plan.advancedPrice}, incluye 2 videos con IA + locución). Tengo mis tomas listas para empezar.`
          );
      advancedCta.target = '_blank';
      advancedCta.rel = 'noopener noreferrer';
    }

    // Barra flotante móvil
    if (mobilePlanMeta) mobilePlanMeta.textContent = `${tierShort} · ${extraSecs > 0 ? `hasta ${plan.maxSec + extraSecs}s` : plan.label} · +${activeExtrasCount} extra${activeExtrasCount > 1 ? 's' : ''}`;
    if (mobilePlanPrice) mobilePlanPrice.textContent = `Bs. ${totalPrice}`;
    if (mobilePlanWa) mobilePlanWa.href = customWaHref;
    syncMobilePlanBar(hasExtras);
  }

  function selectPlanTier(tier) {
    if (tier !== 'basic' && tier !== 'advanced') return;
    if (selectedPlanTier === tier) return;
    selectedPlanTier = tier;
    renderDurationState();
  }

  [basicPlanCard, advancedPlanCard].forEach((card) => {
    if (!card) return;
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      selectPlanTier(card.dataset.planTier);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPlanTier(card.dataset.planTier);
      }
    });
  });

  if (extrasTierSwitch) {
    extrasTierSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('.extras-tier-btn');
      if (!btn) return;
      selectPlanTier(btn.dataset.tier);
    });
  }

  if (extrasGrid) {
    extrasGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.extra-stepper__btn');
      if (!btn) return;
      const key = btn.dataset.extraKey;
      const dir = Number(btn.dataset.stepDir || 0);
      const def = EXTRA_DEFS.find((d) => d.key === key);
      if (!def) return;
      const next = Math.max(0, Math.min(def.max, extrasState[key] + dir));
      if (next !== extrasState[key]) {
        extrasState[key] = next;
        renderDurationState();
      }
    });
  }

  if (extrasResetBtn) {
    extrasResetBtn.addEventListener('click', () => {
      extrasState.aiVideos = 0;
      extrasState.terrains = 0;
      extrasState.revisions = 0;
      extrasState.extraSecBlocks = 0;
      renderDurationState();
    });
  }

  if (extrasSmartApply) {
    extrasSmartApply.addEventListener('click', () => {
      if (!smartSuggestion) return;
      selectedDurationIdx = smartSuggestion.targetIdx;
      extrasState.extraSecBlocks = smartSuggestion.remBlocks;
      renderDurationState();
    });
  }

  if (plansSectionNode && 'IntersectionObserver' in window) {
    const mobBarObs = new IntersectionObserver(
      (entries) => {
        planesInView = entries.some((en) => en.isIntersecting);
        const hasExtras = Object.values(extrasState).some((v) => v > 0);
        syncMobilePlanBar(hasExtras);
      },
      { threshold: 0.08 }
    );
    mobBarObs.observe(plansSectionNode);
  }

  if (durationTabs) {
    durationTabs.innerHTML = DURATION_PLANS.map(
      (p, idx) => `
        <button type="button" class="duration-tab" role="tab" data-idx="${idx}">
          <span class="duration-tab__title">${p.label}</span>
          ${p.popular ? '<span class="duration-tab__dot" aria-label="Más elegido" title="Más elegido"></span>' : ''}
        </button>
      `
    ).join('');

    durationTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.duration-tab');
      if (!btn) return;
      selectedDurationIdx = Number(btn.dataset.idx);
      renderDurationState();
    });
  }

  renderDurationState();

  /* ============================================================
     VIDEO AMBIENTAL DESENFOCADO COMPARTIDO (#enfoque + #planes)
     ============================================================ */
  const ambientBandEl = document.getElementById('studioAmbientBand') || document.getElementById('planes');
  const plansAmbientVideo = document.getElementById('plansAmbientVideo');
  if (ambientBandEl && plansAmbientVideo && !verySlow) {
    let plansVideoLoaded = false;
    let plansVisible = false;

    const syncPlansVideo = () => {
      if (plansVisible && !document.hidden) {
        if (!plansVideoLoaded) {
          plansVideoLoaded = true;
          plansAmbientVideo.src = '/media/videos/fondos/fondo-planes-lite.mp4?v=20261202v';
          plansAmbientVideo.poster = '/media/videos/fondos/fondo-planes-poster.jpg?v=20261202v';
          plansAmbientVideo.muted = true;
          plansAmbientVideo.loop = true;
          plansAmbientVideo.playsInline = true;
          plansAmbientVideo.addEventListener(
            'canplay',
            () => plansAmbientVideo.classList.add('is-ready'),
            { once: true }
          );
          plansAmbientVideo.load();
        }
        plansAmbientVideo.play().catch(() => {});
      } else if (plansVideoLoaded) {
        plansAmbientVideo.pause();
      }
    };

    if ('IntersectionObserver' in window) {
      const plansIo = new IntersectionObserver(
        (entries) => {
          plansVisible = entries.some((e) => e.isIntersecting);
          syncPlansVideo();
        },
        { rootMargin: '20px 0px', threshold: 0.02 }
      );
      plansIo.observe(ambientBandEl);
    } else {
      plansVisible = true;
      syncPlansVideo();
    }
    document.addEventListener('visibilitychange', syncPlansVideo);
  }

  /* ============================================================
     BUSCADOR INSTANTÁNEO (VIDEOS + PLANES)
     ============================================================ */
  const searchShell = document.getElementById('searchShell');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchInput = document.getElementById('globalSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchDropdown = document.getElementById('searchDropdown');
  const searchCountLabel = document.getElementById('searchCountLabel');
  const searchResultsList = document.getElementById('searchResultsList');
  const searchSeeAllBtn = document.getElementById('searchSeeAllBtn');

  const norm = (str) =>
    (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  function renderSearchDropdown(rawQuery = '') {
    if (!searchResultsList || !searchCountLabel) return;
    const q = norm(rawQuery.trim());

    const matchedVideos = q
      ? VIDEOS.filter((v) => norm(`${v.title} ${v.category} ${v.subtitle}`).includes(q))
      : VIDEOS.slice(0, 5);

    const matchedPlans = q
      ? DURATION_PLANS.map((p, idx) => ({ ...p, idx })).filter((p) =>
          norm(`plan precio edicion basica avanzada ${p.label} ${p.tag} ${p.basicPrice} ${p.advancedPrice}`).includes(q)
        )
      : [];

    const total = matchedVideos.length + matchedPlans.length;
    searchCountLabel.textContent = q
      ? `${total} RESULTADO${total === 1 ? '' : 'S'}`
      : 'SUGERENCIAS DESTACADAS';

    if (total === 0) {
      searchResultsList.innerHTML =
        '<div class="search-empty">No encontramos videos o planes con ese término. Prueba con "inmobiliaria", "terreno", "fitness" o "plan".</div>';
      return;
    }

    const videoHtml = matchedVideos
      .slice(0, 6)
      .map(
        (v) => `
          <button type="button" class="search-item" data-search-video="${v.id}">
            <img class="search-item__img" src="${v.poster}" alt="${v.title}" width="44" height="56" loading="lazy" decoding="async" />
            <div>
              <div class="search-item__name">${v.title}</div>
              <div class="search-item__meta">${v.category.toUpperCase()}</div>
            </div>
            <span class="search-item__price">Ver HD</span>
          </button>
        `
      )
      .join('');

    const planHtml = matchedPlans
      .map(
        (p) => `
          <button type="button" class="search-item" data-search-plan="${p.idx}">
            <div class="search-item__badge">PLAN</div>
            <div>
              <div class="search-item__name">Edición · ${p.label}</div>
              <div class="search-item__meta">${p.tag.toUpperCase()}</div>
            </div>
            <span class="search-item__price">Bs. ${p.basicPrice}–${p.advancedPrice}</span>
          </button>
        `
      )
      .join('');

    searchResultsList.innerHTML = videoHtml + planHtml;
  }

  function openSearchDropdown() {
    if (!searchDropdown) return;
    renderSearchDropdown(searchInput ? searchInput.value : '');
    searchDropdown.hidden = false;
    if (searchToggleBtn) searchToggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSearchDropdown() {
    if (searchDropdown) searchDropdown.hidden = true;
    if (searchToggleBtn) searchToggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (searchToggleBtn) {
    searchToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (searchDropdown && !searchDropdown.hidden) {
        closeSearchDropdown();
      } else {
        openSearchDropdown();
        if (searchInput) setTimeout(() => searchInput.focus(), 20);
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('focus', openSearchDropdown);
    searchInput.addEventListener('input', () => {
      if (searchClearBtn) searchClearBtn.hidden = searchInput.value.length === 0;
      openSearchDropdown();
    });
  }

  if (searchClearBtn && searchInput) {
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchClearBtn.hidden = true;
      renderSearchDropdown('');
      searchInput.focus();
    });
  }

  if (searchSeeAllBtn) {
    searchSeeAllBtn.addEventListener('click', closeSearchDropdown);
  }

  if (searchResultsList) {
    const videoMap = new Map(VIDEOS.map((v) => [v.id, v]));
    searchResultsList.addEventListener('click', (e) => {
      const vidBtn = e.target.closest('[data-search-video]');
      if (vidBtn) {
        const item = videoMap.get(vidBtn.dataset.searchVideo);
        closeSearchDropdown();
        if (item) openLightbox(item);
        return;
      }
      const planBtn = e.target.closest('[data-search-plan]');
      if (planBtn) {
        selectedDurationIdx = Number(planBtn.dataset.searchPlan);
        renderDurationState();
        closeSearchDropdown();
        if (planesSectionEl) planesSectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (searchShell && !searchShell.contains(e.target)) {
      closeSearchDropdown();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchDropdown && !searchDropdown.hidden) {
      closeSearchDropdown();
      if (searchInput) searchInput.blur();
    }
  });
})();

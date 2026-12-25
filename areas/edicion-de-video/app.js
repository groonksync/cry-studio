(() => {
  'use strict';

  const WHATSAPP_NUMBER = '59169109766';

  const waUrl = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  /* ============================================================
     DETECCIÓN ADAPTATIVA (teléfonos modestos / internet lento)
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
      poster: '/media/imagenes/miniaturas/urbanizacion-laurita-poster-sm.jpg?v=20261203a',
      posterFull: '/media/imagenes/portadas/urbanizacion-laurita-poster.jpg?v=20261203a',
      lite: '/media/videos/lite/urbanizacion-laurita-lite.mp4?v=20261203a',
      full: '/media/videos/hd/urbanizacion-laurita.mp4?v=20261203a'
    },
    {
      id: 'urbanizacion-virginia',
      title: 'Urbanización Virginia',
      category: 'Inmobiliaria & Urbanizaciones',
      subtitle: 'Recorrido aéreo con trazado de lotes, motion 3D y color cinematográfico',
      poster: '/media/imagenes/miniaturas/urbanizacion-virginia-poster-sm.jpg?v=20261203a',
      posterFull: '/media/imagenes/portadas/urbanizacion-virginia-poster.jpg?v=20261203a',
      lite: '/media/videos/lite/urbanizacion-virginia-lite.mp4?v=20261203a',
      full: '/media/videos/hd/urbanizacion-virginia.mp4?v=20261203a'
    },
    {
      id: 'cuadro-12',
      title: 'Departamento de Lujo',
      category: 'Condominios & Torres',
      subtitle: 'Exclusividad 240 m², garajes y vista panorámica',
      poster: '/media/imagenes/miniaturas/cuadro-12-poster-sm.jpg',
      posterFull: '/media/imagenes/portadas/cuadro-12-poster.jpg',
      lite: '/media/videos/lite/cuadro-12-lite.mp4',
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
      lite: '/media/videos/lite/cuadro-9-lite.mp4',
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
      lite: '/media/videos/lite/cuadro-11-lite.mp4',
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
     3. TARJETAS DE ENFOQUE POR RUBRO
     ============================================================ */
  const PITCH_CARDS = [
    {
      metric: 'PLANAR 3D + DRON',
      sector: 'Desarrollo Inmobiliario & Loteos',
      quote: 'Delimitación aérea en 3D y planos de hectáreas listos para pauta en Meta Ads sin depender de renders lentos.',
      ref: 'RUBRO BIENES RAÍCES · ZONA NORTE'
    },
    {
      metric: 'ACESCCT · ROTOSCOPÍA',
      sector: 'Torre de Departamentos & Lujo',
      quote: 'Rotoscopía limpia detrás del orador, amenidades integradas en cámara y color fiel que proyecta el valor real del m².',
      ref: 'TICKET RESIDENCIAL EXCLUSIVO'
    },
    {
      metric: 'FAIRLIGHT -14 LUFS',
      sector: 'Marcas Fitness, Estilo & Retail',
      quote: 'Ritmo ágil de retención, audio limpio sin ruido de ambiente y entregas ordenadas para no frenar campañas.',
      ref: 'CONTENIDO COMERCIAL RECURRENTE'
    }
  ];

  /* ============================================================
     4. PLANES DE EDICIÓN Y ADICIONALES (PRECIOS REALES EN Bs.)
     ============================================================ */
  const DURATION_PLANS = [
    {
      id: 'hasta-30',
      label: 'Hasta 30 seg',
      tag: 'Reels / TikToks de impacto rápido',
      basicPrice: 120,
      advancedPrice: 220
    },
    {
      id: '31-a-60',
      label: '31 a 60 seg',
      tag: 'Formato ideal para anuncios y ventas',
      basicPrice: 180,
      advancedPrice: 320,
      popular: true
    },
    {
      id: '61-a-90',
      label: '61 a 90 seg',
      tag: 'Explicaciones completas y demostraciones',
      basicPrice: 250,
      advancedPrice: 430
    },
    {
      id: '91-a-120',
      label: '91 a 120 seg',
      tag: 'Producción extensa e inmobiliaria',
      basicPrice: 320,
      advancedPrice: 550
    }
  ];

  const BASIC_ITEMS = [
    { lead: 'Material listo:', text: 'envías tus tomas de video y guion' },
    { lead: 'Montaje profesional', text: 'en DaVinci Resolve Studio' },
    { lead: 'Música y sonido:', text: 'pista acorde al ritmo + SFX base' },
    { lead: 'Títulos y subtítulos', text: 'dinámicos para mayor retención' },
    { lead: 'Balance de color', text: 'y ajuste limpio de exposición' },
    { lead: '2 revisiones incluidas', text: 'sobre el mismo guion' }
  ];

  const ADVANCED_ITEMS = [
    { lead: 'Dirección de ritmo:', text: 'estructuramos tus tomas y guion' },
    { lead: 'Color cine y audio:', text: 'LUTs (.cube), speed ramps y Fairlight' },
    { lead: 'Motion 3D en Fusion:', text: 'señaladores y textos flotantes' },
    { lead: '1 terreno animado:', text: 'marcado y trazado aéreo profesional' },
    { lead: 'Contenido con IA:', text: 'hasta 2 videos + 1 locución comercial' },
    { lead: '2 revisiones incluidas', text: 'sin costo adicional' }
  ];

  const EXTRAS = [
    { title: 'Video extra con IA', detail: 'Escena o apoyo visual generado', price: '+Bs. 50' },
    { title: 'Terreno adicional', detail: 'Trazado y delimitación extra', price: '+Bs. 80' },
    { title: 'Revisión extra (3ra+)', detail: 'Básica Bs. 30 · Avanzada Bs. 60', price: '+Bs. 30 / 60' },
    { title: 'Cada +30 seg extras', detail: 'Extensión de duración del video', price: '+Bs. 60 / 100' }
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
  const syncHeader = () => {
    if (!siteHeader || !heroEl) return;
    const darkSpan = heroEl.offsetHeight + (marcasEl ? marcasEl.offsetHeight : 0);
    const threshold = Math.max(240, darkSpan - 72);
    siteHeader.classList.toggle('is-scrolled', window.scrollY > threshold);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* ============================================================
     LIGHTBOX HD CON AUDIO
     ============================================================ */
  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxClose = document.getElementById('lightboxClose');

  /* ============================================================
     CARRUSEL DE VIDEOS + CARGA PEREZOSA ADAPTATIVA
     ============================================================ */
  const reelTrack = document.getElementById('reelTrack');
  const reelPrev = document.getElementById('reelPrev');
  const reelNext = document.getElementById('reelNext');
  let activeAudioCard = null;
  let paused = false;
  let isPointerDown = false;
  let startX = 0;
  let startScroll = 0;
  let didDrag = false;

  const stopAllReelAudio = () => {
    if (!activeAudioCard) return;
    const vid = activeAudioCard.querySelector('video');
    const btn = activeAudioCard.querySelector('.reel__mute');
    if (vid) vid.muted = true;
    if (btn) {
      btn.classList.remove('is-unmuted');
      btn.innerHTML = ICON_MUTED;
      btn.setAttribute('aria-label', 'Activar audio');
    }
    activeAudioCard = null;
  };

  function ensureVideoMounted(card, item) {
    const media = card.querySelector('.reel__media');
    let vid = media.querySelector('video');
    if (!vid) {
      vid = document.createElement('video');
      vid.className = 'reel__video';
      vid.src = item.lite;
      vid.poster = item.poster;
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.preload = 'metadata';
      vid.addEventListener('canplay', () => vid.classList.add('is-ready'), { once: true });
      media.insertBefore(vid, media.querySelector('.reel__scrim'));
    }
    return vid;
  }

  function openLightbox(item) {
    stopAllReelAudio();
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
     HERO OPCIÓN 04: INMERSIVO + TIRA LATERAL + VIDEO DESENFOCADO DE FONDO
     ============================================================ */
  const imPlayer = document.getElementById('imPlayer');
  const imPoster = document.getElementById('imPoster');
  const imPlayerVideo = document.getElementById('imPlayerVideo');
  const imPlayerTag = document.getElementById('imPlayerTag');
  const imPlayerTitle = document.getElementById('imPlayerTitle');
  const imPlayBtn = document.getElementById('imPlayBtn');
  const imProgressTrack = document.getElementById('imProgressTrack');
  const imProgressFill = document.getElementById('imProgressFill');
  const imTimeLabel = document.getElementById('imTimeLabel');
  const imExpandBtn = document.getElementById('imExpandBtn');
  const imFullBtn = document.getElementById('imFullBtn');
  const imCounter = document.getElementById('imCounter');
  const imRail = document.getElementById('imRail');
  const imRailUp = document.getElementById('imRailUp');
  const imRailDown = document.getElementById('imRailDown');
  const heroWaCta = document.getElementById('heroWaCta');
  const heroFeaturedMute = document.getElementById('heroFeaturedMute');
  const heroAmbientGhost = document.getElementById('heroAmbientGhost');
  const heroAmbientPoster = document.getElementById('heroAmbientPoster');
  const heroAmbientVideo = document.getElementById('heroAmbientVideo');
  const heroInfo = document.getElementById('heroInfo');
  const heroCategory = document.getElementById('heroCategory');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');

  const ICON_PLAY =
    '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  const ICON_PAUSE =
    '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';

  let activeIdx = 0;
  let featuredUnmuted = false;
  let userPaused = false;
  let lastPosterSrc = '';
  let hasMountedInitial = false;
  const railButtons = [];

  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  };

  function syncPlayUi() {
    if (!imPlayBtn) return;
    const isPlaying = Boolean(imPlayerVideo && !imPlayerVideo.paused);
    imPlayBtn.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
    imPlayBtn.setAttribute('aria-label', isPlaying ? 'Pausar video' : 'Reproducir video');
  }

  function syncFeaturedMuteUi() {
    if (!heroFeaturedMute) return;
    heroFeaturedMute.classList.toggle('is-unmuted', featuredUnmuted);
    heroFeaturedMute.innerHTML = featuredUnmuted ? ICON_SOUND : ICON_MUTED;
    heroFeaturedMute.setAttribute('aria-label', featuredUnmuted ? 'Silenciar audio' : 'Activar audio');
  }

  function buildRail() {
    if (!imRail) return;
    const frag = document.createDocumentFragment();
    railButtons.length = 0;

    VIDEOS.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `im-thumb${idx === 0 ? ' is-active' : ''}`;
      btn.dataset.idx = String(idx);
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.setAttribute('aria-label', `${item.title} — ${item.category}`);
      btn.innerHTML = `
        <span class="im-thumb__media">
          <img class="im-thumb__img" src="${item.poster}" alt="${item.title}" decoding="async" />
          <span class="im-thumb__dot" aria-hidden="true"></span>
        </span>
        <span class="im-thumb__label">${item.title}</span>
      `;
      btn.addEventListener('click', () => setActiveVideo(idx));
      railButtons.push(btn);
      frag.appendChild(btn);
    });

    imRail.innerHTML = '';
    imRail.appendChild(frag);
  }

  function centerActiveThumb(idx) {
    if (!imRail || !railButtons[idx]) return;
    const btn = railButtons[idx];
    const isHorizontal = window.matchMedia('(max-width: 820px)').matches;
    if (isHorizontal) {
      const left = btn.offsetLeft - imRail.clientWidth / 2 + btn.offsetWidth / 2;
      imRail.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    } else {
      const top = btn.offsetTop - imRail.clientHeight / 2 + btn.offsetHeight / 2;
      imRail.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  function mountAmbientBackground(item) {
    const posterSrc = item.posterFull || item.poster;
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

    lastPosterSrc = posterSrc;
    hasMountedInitial = true;

    if (!heroAmbientVideo || verySlow) return;
    heroAmbientVideo.classList.remove('is-ready');
    heroAmbientVideo.src = item.lite;
    heroAmbientVideo.poster = posterSrc;
    heroAmbientVideo.muted = true;
    heroAmbientVideo.loop = true;
    heroAmbientVideo.playsInline = true;
    heroAmbientVideo.addEventListener('canplay', () => heroAmbientVideo.classList.add('is-ready'), { once: true });
    heroAmbientVideo.load();
    heroAmbientVideo.play().catch(() => {});
  }

  function mountHeroVideo(item) {
    if (imPoster) {
      imPoster.src = item.poster;
      imPoster.alt = item.title;
    }
    if (imProgressFill) imProgressFill.style.width = '0%';
    if (imTimeLabel) imTimeLabel.textContent = '0:00';
    userPaused = false;

    if (!imPlayerVideo || verySlow) return;
    imPlayerVideo.classList.remove('is-ready');
    imPlayerVideo.src = item.lite;
    imPlayerVideo.poster = item.poster;
    imPlayerVideo.muted = !featuredUnmuted;
    imPlayerVideo.loop = false;
    imPlayerVideo.playsInline = true;
    imPlayerVideo.preload = 'auto';
    imPlayerVideo.addEventListener('canplay', () => imPlayerVideo.classList.add('is-ready'), { once: true });
    imPlayerVideo.load();
    imPlayerVideo.play().then(syncPlayUi).catch(syncPlayUi);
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

    railButtons.forEach((btn, idx) => {
      const isAct = idx === activeIdx;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    if (hasMountedInitial) centerActiveThumb(activeIdx);

    mountAmbientBackground(item);
    mountHeroVideo(item);

    if (heroInfo) {
      heroInfo.classList.remove('is-entering');
      void heroInfo.offsetWidth;
      heroInfo.classList.add('is-entering');
    }
    if (heroCategory) heroCategory.textContent = item.category;
    if (heroTitle) renderKineticTitle(heroTitle, item.title);
    if (heroDesc) heroDesc.textContent = item.subtitle;
    if (imPlayerTag) imPlayerTag.textContent = item.category;
    if (imPlayerTitle) imPlayerTitle.textContent = item.title;
    if (imCounter) {
      const cur = String(activeIdx + 1).padStart(2, '0');
      const tot = String(VIDEOS.length).padStart(2, '0');
      imCounter.innerHTML = `<strong>${cur}</strong> / ${tot}`;
    }
    if (heroWaCta) {
      heroWaCta.href = waUrl(`Hola CRY Studio, vi el video "${item.title}" en su portafolio y deseo cotizar una edición similar.`);
    }
  }

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const openCurrentHd = () => {
    if (imPlayerVideo) {
      featuredUnmuted = false;
      imPlayerVideo.muted = true;
      syncFeaturedMuteUi();
    }
    openLightbox(VIDEOS[activeIdx]);
  };

  if (imPlayerVideo) {
    imPlayerVideo.addEventListener('play', syncPlayUi);
    imPlayerVideo.addEventListener('pause', syncPlayUi);
    imPlayerVideo.addEventListener('timeupdate', () => {
      if (imPlayerVideo.duration && isFinite(imPlayerVideo.duration)) {
        const pct = Math.min(100, (imPlayerVideo.currentTime / imPlayerVideo.duration) * 100);
        if (imProgressFill) imProgressFill.style.width = `${pct}%`;
        if (imProgressTrack) imProgressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
        if (imTimeLabel) imTimeLabel.textContent = `${fmtTime(imPlayerVideo.currentTime)} / ${fmtTime(imPlayerVideo.duration)}`;
      }
    });
    imPlayerVideo.addEventListener('ended', () => {
      const searchOpen = document.getElementById('searchDropdown') && !document.getElementById('searchDropdown').hidden;
      const canAdvance =
        !reduceMotion &&
        !paused &&
        !userPaused &&
        !featuredUnmuted &&
        !document.hidden &&
        lightbox.hidden &&
        !searchOpen &&
        window.scrollY < 420;
      if (canAdvance) {
        setActiveVideo(activeIdx + 1);
      } else {
        imPlayerVideo.currentTime = 0;
        imPlayerVideo.play().catch(() => {});
      }
    });
    imPlayerVideo.addEventListener('click', () => {
      if (didDrag) return;
      if (imPlayerVideo.paused) {
        userPaused = false;
        imPlayerVideo.play().catch(() => {});
      } else {
        userPaused = true;
        imPlayerVideo.pause();
      }
    });
  }

  if (imPlayBtn && imPlayerVideo) {
    syncPlayUi();
    imPlayBtn.addEventListener('click', () => {
      if (imPlayerVideo.paused) {
        userPaused = false;
        imPlayerVideo.play().catch(() => {});
      } else {
        userPaused = true;
        imPlayerVideo.pause();
      }
    });
  }

  if (imProgressTrack && imPlayerVideo) {
    imProgressTrack.addEventListener('click', (e) => {
      if (!imPlayerVideo.duration || !isFinite(imPlayerVideo.duration)) return;
      const rect = imProgressTrack.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      imPlayerVideo.currentTime = ratio * imPlayerVideo.duration;
    });
  }

  if (heroFeaturedMute) {
    syncFeaturedMuteUi();
    heroFeaturedMute.addEventListener('click', () => {
      featuredUnmuted = !featuredUnmuted;
      if (imPlayerVideo) {
        imPlayerVideo.muted = !featuredUnmuted;
        if (featuredUnmuted) imPlayerVideo.play().catch(() => {});
      }
      syncFeaturedMuteUi();
    });
  }

  if (imExpandBtn) imExpandBtn.addEventListener('click', openCurrentHd);
  if (imFullBtn) imFullBtn.addEventListener('click', openCurrentHd);
  if (reelPrev) reelPrev.addEventListener('click', () => setActiveVideo(activeIdx - 1));
  if (reelNext) reelNext.addEventListener('click', () => setActiveVideo(activeIdx + 1));
  if (imRailUp) imRailUp.addEventListener('click', () => setActiveVideo(activeIdx - 1));
  if (imRailDown) imRailDown.addEventListener('click', () => setActiveVideo(activeIdx + 1));

  // Swipe táctil sobre el reproductor principal
  if (imPlayer) {
    imPlayer.addEventListener('mouseenter', () => { paused = true; });
    imPlayer.addEventListener('mouseleave', () => { paused = false; });

    imPlayer.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('.im-progress')) return;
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
    const searchOpen = document.getElementById('searchDropdown') && !document.getElementById('searchDropdown').hidden;
    if ((lightbox && !lightbox.hidden) || searchOpen || window.scrollY > 420) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (e.key === 'ArrowDown') e.preventDefault();
      setActiveVideo(activeIdx + 1);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (e.key === 'ArrowUp') e.preventDefault();
      setActiveVideo(activeIdx - 1);
    }
  });

  // Pausar video de fondo y principal cuando el Hero sale de pantalla
  if (heroEl && 'IntersectionObserver' in window) {
    const heroVisObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          if (heroAmbientVideo && heroAmbientVideo.src) heroAmbientVideo.play().catch(() => {});
          if (imPlayerVideo && !userPaused) imPlayerVideo.play().catch(() => {});
        } else {
          if (heroAmbientVideo) heroAmbientVideo.pause();
          if (imPlayerVideo) imPlayerVideo.pause();
        }
      });
    }, { threshold: 0.08 });
    heroVisObs.observe(heroEl);
  }

  const mobileBar = document.querySelector('.mobile-pillar-bar');
  if (mobileBar) mobileBar.scrollLeft = 0;

  buildRail();
  setActiveVideo(0);

  /* ============================================================
     RENDER MARCAS (LOOP INFINITO CONTINUO SIN HUECOS EN ULTRAWIDE)
     ============================================================ */
  const brandTrack = document.getElementById('brandTrack');
  if (brandTrack) {
    const half = [...BRANDS, ...BRANDS, ...BRANDS];
    const items = [...half, ...half];
    brandTrack.innerHTML = items
      .map(
        (b) =>
          `<div class="brand-tile"><img class="${b.cls || ''}" src="${b.src}" alt="${b.name}" loading="lazy" decoding="async" /></div>`
      )
      .join('');
  }

  /* ============================================================
     RENDER ENFOQUE / AUTORIDAD POR RUBRO
     ============================================================ */
  const pitchCards = document.getElementById('pitchCards');
  if (pitchCards) {
    pitchCards.innerHTML = PITCH_CARDS.map(
      (c) => `
        <article class="pitch-card">
          <div class="pitch-card__top">
            <span class="pitch-card__tag">${c.metric}</span>
            <span class="pitch-card__check">${ICON_CHECK}</span>
          </div>
          <h3>${c.sector}</h3>
          <p>${c.quote}</p>
          <span class="mono-label pitch-card__ref">${c.ref}</span>
        </article>
      `
    ).join('');
  }

  /* ============================================================
     RENDER PLANES DE EDICIÓN + ADICIONALES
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
  if (extrasGrid) {
    extrasGrid.innerHTML = EXTRAS.map(
      (ex) => `
        <div class="extra-row">
          <div class="extra-row__info">
            <span class="extra-row__title">${ex.title}</span>
            <span class="extra-row__detail">${ex.detail}</span>
          </div>
          <strong class="extra-row__price">${ex.price}</strong>
        </div>
      `
    ).join('');
  }

  let selectedDurationIdx = 1; // 31 a 60 seg por defecto

  function renderDurationState() {
    const plan = DURATION_PLANS[selectedDurationIdx];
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

    if (basicCta) {
      const basicLabel = basicCta.querySelector('.plan-cta__text');
      const labelText = `Solicitar Básica · Bs. ${plan.basicPrice}`;
      if (basicLabel) {
        basicLabel.textContent = labelText;
      } else {
        basicCta.textContent = labelText;
      }
      basicCta.href = waUrl(
        `Hola CRY Studio, quiero contratar *Edición Básica* (${plan.label} - Bs. ${plan.basicPrice}). Tengo mis tomas listas para empezar.`
      );
      basicCta.target = '_blank';
      basicCta.rel = 'noopener noreferrer';
    }
    if (advancedCta) {
      const advLabel = advancedCta.querySelector('.plan-cta__text');
      const labelText = `Solicitar Avanzada · Bs. ${plan.advancedPrice}`;
      if (advLabel) {
        advLabel.textContent = labelText;
      } else {
        advancedCta.textContent = labelText;
      }
      advancedCta.href = waUrl(
        `Hola CRY Studio, quiero contratar *Edición Avanzada* (${plan.label} - Bs. ${plan.advancedPrice}). Tengo mis tomas listas para empezar.`
      );
      advancedCta.target = '_blank';
      advancedCta.rel = 'noopener noreferrer';
    }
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
     VIDEO AMBIENTAL DESENFOCADO EN PLANES (YELLOW LAVA)
     ============================================================ */
  const plansSectionEl = document.getElementById('planes');
  const plansAmbientVideo = document.getElementById('plansAmbientVideo');
  if (plansSectionEl && plansAmbientVideo && !verySlow) {
    let plansVideoLoaded = false;
    const startPlansVideo = () => {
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
    };

    if ('IntersectionObserver' in window) {
      const plansIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startPlansVideo();
            } else if (plansVideoLoaded) {
              plansAmbientVideo.pause();
            }
          });
        },
        { rootMargin: '160px 0px' }
      );
      plansIo.observe(plansSectionEl);
    } else {
      startPlansVideo();
    }
  }

  /* ============================================================
     BUSCADOR INSTANTÁNEO ESTILO CARRY (VIDEOS + PLANES)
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
            <img class="search-item__img" src="${v.poster}" alt="${v.title}" loading="lazy" />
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
    searchSeeAllBtn.addEventListener('click', () => {
      closeSearchDropdown();
    });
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
        const planesEl = document.getElementById('planes');
        if (planesEl) planesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  /* ============================================================
     REPRODUCTOR HORIZONTAL 16:9 (CARÁTULA + PLAY DIRECTO)
     ============================================================ */
  const cinemaPlayer = document.getElementById('cinemaPlayer');
  const cinemaVideo = document.getElementById('cinemaVideo');
  const cinemaPlayBtn = document.getElementById('cinemaPlayBtn');
  if (cinemaPlayer && cinemaVideo && cinemaPlayBtn) {
    const startCinemaVideo = () => {
      cinemaPlayer.classList.add('is-playing');
      cinemaVideo.controls = true;
      cinemaVideo.play().catch(() => {});
    };

    cinemaPlayBtn.addEventListener('click', startCinemaVideo);
    cinemaVideo.addEventListener('ended', () => {
      cinemaPlayer.classList.remove('is-playing');
      cinemaVideo.controls = false;
      cinemaVideo.currentTime = 0;
    });
  }
})();

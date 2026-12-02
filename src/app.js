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
      poster: './media/imagenes/miniaturas/urbanizacion-laurita-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/urbanizacion-laurita-poster.jpg',
      lite: './media/videos/lite/urbanizacion-laurita-lite.mp4',
      full: './media/videos/hd/urbanizacion-laurita.mp4'
    },
    {
      id: 'cuadro-12',
      title: 'Departamento de Lujo',
      category: 'Condominios & Torres',
      subtitle: 'Exclusividad 240 m², garajes y vista panorámica',
      poster: './media/imagenes/miniaturas/cuadro-12-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-12-poster.jpg',
      lite: './media/videos/lite/cuadro-12-lite.mp4',
      full: './media/videos/hd/cuadro-12.mp4'
    },
    {
      id: 'cuadro-7',
      title: 'Terreno 13.000 m²',
      category: 'Inmobiliaria & Loteos',
      subtitle: 'Tracking 3D, delimitación de perímetro y visualización con dron',
      poster: './media/imagenes/miniaturas/cuadro-7-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-7-poster.jpg',
      lite: './media/videos/lite/cuadro-7-lite.mp4',
      full: './media/videos/hd/cuadro-7.mp4'
    },
    {
      id: 'cuadro-9',
      title: 'Propiedad Comercial',
      category: 'Inversiones Inmobiliarias',
      subtitle: 'Motion graphics 3D, visualización de avenidas y plusvalía',
      poster: './media/imagenes/miniaturas/cuadro-9-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-9-poster.jpg',
      lite: './media/videos/lite/cuadro-9-lite.mp4',
      full: './media/videos/hd/cuadro-9.mp4'
    },
    {
      id: 'cuadro-13',
      title: 'Sport Fit',
      category: 'Fitness & Humor Viral',
      subtitle: 'Edición ágil de alta retención, efectos sonoros y dinamismo',
      poster: './media/imagenes/miniaturas/cuadro-13-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-13-poster.jpg',
      lite: './media/videos/lite/cuadro-13-lite.mp4',
      full: './media/videos/hd/cuadro-13.mp4'
    },
    {
      id: 'cuadro-6',
      title: 'Promo Comercial',
      category: 'Comercio & Retail',
      subtitle: 'Gancho directo, ritmo acelerado y llamado a la acción',
      poster: './media/imagenes/miniaturas/cuadro-6-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-6-poster.jpg',
      lite: './media/videos/lite/cuadro-6-lite.mp4',
      full: './media/videos/hd/cuadro-6.mp4'
    },
    {
      id: 'cuadro-11',
      title: 'Casa en Venta',
      category: 'Inmobiliaria & Casas',
      subtitle: 'Recorrido dinámico de propiedad con agente en cámara',
      poster: './media/imagenes/miniaturas/cuadro-11-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-11-poster.jpg',
      lite: './media/videos/lite/cuadro-11-lite.mp4',
      full: './media/videos/hd/cuadro-11.mp4'
    },
    {
      id: 'cuadro-10',
      title: 'Santa Cruz Inmobiliaria',
      category: 'Storytelling & Contenido',
      subtitle: 'Narrativa con orador, subtítulos dinámicos e identidad cruceña',
      poster: './media/imagenes/miniaturas/cuadro-10-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-10-poster.jpg',
      lite: './media/videos/lite/cuadro-10-lite.mp4',
      full: './media/videos/hd/cuadro-10.mp4'
    },
    {
      id: 'cuadro-3',
      title: 'Chino Barber',
      category: 'Estilo & Lifestyle',
      subtitle: 'Cortes dinámicos, speed ramps y diseño sonoro',
      poster: './media/imagenes/miniaturas/cuadro-3-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-3-poster.jpg',
      lite: './media/videos/lite/cuadro-3-lite.mp4',
      full: './media/videos/hd/cuadro-3.mp4'
    },
    {
      id: 'cuadro-8',
      title: 'Loteo Campestre',
      category: 'Desarrollo Inmobiliario',
      subtitle: 'Toma aérea cinematográfica, tipografía y escala de terreno',
      poster: './media/imagenes/miniaturas/cuadro-8-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-8-poster.jpg',
      lite: './media/videos/lite/cuadro-8-lite.mp4',
      full: './media/videos/hd/cuadro-8.mp4'
    },
    {
      id: 'cuadro-4',
      title: 'NOVAFIT',
      category: 'Entrenamiento & Energía',
      subtitle: 'Colorización cinematográfica y ritmo publicitario',
      poster: './media/imagenes/miniaturas/cuadro-4-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-4-poster.jpg',
      lite: './media/videos/lite/cuadro-4-lite.mp4',
      full: './media/videos/hd/cuadro-4.mp4'
    },
    {
      id: 'cuadro-2',
      title: 'Zambranos',
      category: 'Comercial & Marca',
      subtitle: 'Storytelling visual y retención para redes',
      poster: './media/imagenes/miniaturas/cuadro-2-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-2-poster.jpg',
      lite: './media/videos/lite/cuadro-2-lite.mp4',
      full: './media/videos/hd/cuadro-2.mp4'
    },
    {
      id: 'cuadro-5',
      title: 'Yoja Hair Lounge',
      category: 'Belleza & Estética',
      subtitle: 'Acabado visual limpio y estética de marca',
      poster: './media/imagenes/miniaturas/cuadro-5-poster-sm.jpg',
      posterFull: './media/imagenes/portadas/cuadro-5-poster.jpg',
      lite: './media/videos/lite/cuadro-5-lite.mp4',
      full: './media/videos/hd/cuadro-5.mp4'
    }
  ];

  /* ============================================================
     2. MARCAS
     ============================================================ */
  const BRANDS = [
    { name: 'Century 21 Home', src: './media/logos/century21-home.png' },
    { name: 'RE/MAX', src: './media/logos/remax.png', cls: 'brand-logo--remax' },
    { name: 'Century 21', src: './media/logos/c21.png' },
    { name: 'Urbanización Rosario', src: './media/logos/urbanizacion-rosario.png' },
    { name: 'Sport Fit', src: './media/logos/sportfit.png' },
    { name: 'NOVAFIT', src: './media/logos/novafit.png' },
    { name: 'KORUM FIT', src: './media/logos/korum-fit.png' },
    { name: 'Sync Creative', src: './media/logos/logo-degradado.png' }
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

  const PLAN_FEATURES = [
    { text: 'Montaje profesional en DaVinci Resolve Studio', tiers: ['basic', 'advanced'], icon: null },
    { text: 'Música acorde al ritmo + efectos de sonido base', tiers: ['basic', 'advanced'], icon: null },
    { text: 'Títulos limpios o subtítulos dinámicos', tiers: ['basic', 'advanced'], icon: null },
    { text: 'Balance de color y ajuste de exposición', tiers: ['basic', 'advanced'], icon: null },
    { text: 'Hasta 2 revisiones incluidas sin costo', tiers: ['basic', 'advanced'], icon: null },
    { text: 'Color cinematográfico (.cube) y audio Fairlight', tiers: ['advanced'], icon: 'pro' },
    { text: 'Motion Graphics 3D en Fusion + 1 terreno', tiers: ['advanced'], icon: 'pro' },
    { text: 'Hasta 2 videos + 1 locución comercial IA', tiers: ['advanced'], icon: 'ai' }
  ];

  const EXTRAS = [
    { desc: 'Video extra generado con IA', price: '+Bs. 50', icon: 'ai' },
    { desc: 'Marcado y trazado de terreno adicional', price: '+Bs. 80', icon: 'pro' },
    { desc: 'Revisión adicional (3ra en adelante)', price: '+Bs. 30 / 60', icon: null },
    { desc: 'Extensión cada +30 seg extras', price: '+Bs. 60 / 100', icon: null }
  ];

  const ICON_MUTED =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
  const ICON_SOUND =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const ICON_CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5.5 12.5 4.2 4.2 8.8-9.2"/></svg>';
  const ICON_INFO =
    '<svg class="plans-feature-icon plans-feature-icon--pro" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 4.8a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 12 6.8Zm1.6 10.4h-3.2v-1.5h.85v-4.1h-.85v-1.5h2.35v5.6h.85Z"/></svg>';
  const ICON_AI =
    '<svg class="plans-feature-icon plans-feature-icon--ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 4-1 3-3 1 3 1 1 3 1-3 3-1-3-1-1-3Z"/><path d="M4 20 14 10"/><path d="M6.5 7.5 8 8l.5 1.5L9 8l1.5-.5L9 7l-.5-1.5L8 7l-1.5.5Z"/></svg>';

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
     HERO VERTICAL PROTAGONISTA + CARRUSEL (SIN ZOOM)
     ============================================================ */
  const heroFeaturedCard = document.getElementById('heroFeaturedCard');
  const heroFeaturedGhost = document.getElementById('heroFeaturedGhost');
  const heroFeaturedLayer = document.getElementById('heroFeaturedLayer');
  const heroFeaturedPoster = document.getElementById('heroFeaturedPoster');
  const heroFeaturedVideo = document.getElementById('heroFeaturedVideo');
  const heroFeaturedMute = document.getElementById('heroFeaturedMute');
  const heroAmbientGhost = document.getElementById('heroAmbientGhost');
  const heroAmbientPoster = document.getElementById('heroAmbientPoster');
  const heroAmbientVideo = document.getElementById('heroAmbientVideo');
  const heroInfo = document.getElementById('heroInfo');
  const heroCategory = document.getElementById('heroCategory');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');

  let activeIdx = 0;
  let featuredUnmuted = false;
  let lastPosterSrc = '';
  let hasMountedInitial = false;

  function syncFeaturedMuteUi() {
    if (!heroFeaturedMute) return;
    heroFeaturedMute.classList.toggle('is-unmuted', featuredUnmuted);
    heroFeaturedMute.innerHTML = featuredUnmuted ? ICON_SOUND : ICON_MUTED;
    heroFeaturedMute.setAttribute('aria-label', featuredUnmuted ? 'Silenciar audio' : 'Activar audio');
  }

  function mountFeaturedVideo(item) {
    if (!heroFeaturedPoster || !heroFeaturedVideo) return;
    const posterSrc = item.posterFull || item.poster;
    const animateTransition = hasMountedInitial && lastPosterSrc && lastPosterSrc !== posterSrc;

    if (animateTransition) {
      if (heroFeaturedGhost) heroFeaturedGhost.src = lastPosterSrc;
      if (heroAmbientGhost) heroAmbientGhost.src = lastPosterSrc;
    } else {
      if (heroFeaturedGhost) heroFeaturedGhost.src = posterSrc;
      if (heroAmbientGhost) heroAmbientGhost.src = posterSrc;
    }

    heroFeaturedPoster.src = posterSrc;
    heroFeaturedPoster.alt = item.title;
    heroFeaturedVideo.classList.remove('is-ready');

    if (heroAmbientPoster) {
      heroAmbientPoster.src = posterSrc;
      if (animateTransition) {
        heroAmbientPoster.classList.remove('is-fading');
        void heroAmbientPoster.offsetWidth;
        heroAmbientPoster.classList.add('is-fading');
      }
    }
    if (heroAmbientVideo) {
      heroAmbientVideo.classList.remove('is-ready');
    }

    if (animateTransition && heroFeaturedCard && heroFeaturedLayer) {
      heroFeaturedCard.classList.remove('is-transitioning');
      void heroFeaturedLayer.offsetWidth;
      heroFeaturedCard.classList.add('is-transitioning');
      heroFeaturedLayer.addEventListener(
        'animationend',
        () => heroFeaturedCard.classList.remove('is-transitioning'),
        { once: true }
      );
    }

    lastPosterSrc = posterSrc;
    hasMountedInitial = true;

    if (verySlow) {
      heroFeaturedVideo.pause();
      if (heroAmbientVideo) heroAmbientVideo.pause();
      return;
    }

    heroFeaturedVideo.src = slowNet ? item.lite : item.full;
    heroFeaturedVideo.poster = posterSrc;
    heroFeaturedVideo.muted = !featuredUnmuted;
    heroFeaturedVideo.loop = false;
    heroFeaturedVideo.playsInline = true;
    const onReady = () => heroFeaturedVideo.classList.add('is-ready');
    heroFeaturedVideo.addEventListener('canplay', onReady, { once: true });
    heroFeaturedVideo.load();
    heroFeaturedVideo.play().catch(() => {});

    if (heroAmbientVideo) {
      heroAmbientVideo.src = item.lite;
      heroAmbientVideo.poster = posterSrc;
      heroAmbientVideo.muted = true;
      heroAmbientVideo.loop = true;
      heroAmbientVideo.playsInline = true;
      const onAmbientReady = () => heroAmbientVideo.classList.add('is-ready');
      heroAmbientVideo.addEventListener('canplay', onAmbientReady, { once: true });
      heroAmbientVideo.load();
      heroAmbientVideo.play().catch(() => {});
    }
  }

  if (heroFeaturedMute && heroFeaturedVideo) {
    syncFeaturedMuteUi();
    heroFeaturedMute.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAllReelAudio();
      featuredUnmuted = !featuredUnmuted;
      heroFeaturedVideo.muted = !featuredUnmuted;
      if (featuredUnmuted) heroFeaturedVideo.play().catch(() => {});
      syncFeaturedMuteUi();
    });
  }

  if (heroFeaturedCard) {
    heroFeaturedCard.addEventListener('click', () => {
      if (heroFeaturedVideo) {
        featuredUnmuted = false;
        heroFeaturedVideo.muted = true;
        syncFeaturedMuteUi();
      }
      openLightbox(VIDEOS[activeIdx]);
    });
    heroFeaturedCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(VIDEOS[activeIdx]);
      }
    });
  }

  function renderDeckCards() {
    if (!reelTrack) return;
    stopAllReelAudio();
    reelTrack.classList.remove('is-focusing');

    const frag = document.createDocumentFragment();
    const visibleCount = VIDEOS.length - 1;

    for (let offset = 1; offset <= visibleCount; offset++) {
      const idx = (activeIdx + offset) % VIDEOS.length;
      const item = VIDEOS[idx];
      const card = document.createElement('figure');
      card.className = 'reel__card';
      card.dataset.videoId = item.id;
      card.dataset.videoIndex = String(idx);
      card.style.setProperty('--stagger', `${Math.min(offset - 1, 7) * 35}ms`);
      card.innerHTML = `
        <div class="reel__media">
          <img class="reel__poster" src="${item.poster}" alt="${item.title}" ${offset <= 5 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
          <div class="reel__scrim"></div>
        </div>
        <figcaption class="reel__caption">
          <span class="reel__cat-sm">${item.category}</span>
          <b class="reel__title">${item.title}</b>
        </figcaption>
      `;

      card.addEventListener('mouseenter', () => {
        paused = true;
        reelTrack.classList.add('is-focusing');
      });
      card.addEventListener('mouseleave', () => {
        paused = false;
        reelTrack.classList.remove('is-focusing');
      });

      card.addEventListener('click', () => {
        if (didDrag) return;
        setActiveVideo(idx);
      });

      frag.appendChild(card);

      if (!verySlow && offset <= 7) {
        const vid = ensureVideoMounted(card, item);
        vid.play().catch(() => {});
      }
    }

    reelTrack.innerHTML = '';
    reelTrack.appendChild(frag);
    reelTrack.scrollLeft = 0;
  }

  function setActiveVideo(nextIdx) {
    activeIdx = ((nextIdx % VIDEOS.length) + VIDEOS.length) % VIDEOS.length;
    const item = VIDEOS[activeIdx];

    mountFeaturedVideo(item);

    if (heroInfo) {
      heroInfo.classList.remove('is-entering');
      void heroInfo.offsetWidth;
      heroInfo.classList.add('is-entering');
    }
    if (heroCategory) heroCategory.textContent = item.category;
    if (heroTitle) heroTitle.textContent = item.title;
    if (heroDesc) heroDesc.textContent = item.subtitle;

    renderDeckCards();
  }

  if (reelPrev) reelPrev.addEventListener('click', () => setActiveVideo(activeIdx - 1));
  if (reelNext) reelNext.addEventListener('click', () => setActiveVideo(activeIdx + 1));

  if (reelTrack) {
    reelTrack.addEventListener('mouseenter', () => { paused = true; });
    reelTrack.addEventListener('mouseleave', () => {
      paused = false;
      reelTrack.classList.remove('is-focusing');
    });
  }

  setActiveVideo(0);

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroFeaturedVideo) {
    heroFeaturedVideo.addEventListener('ended', () => {
      const searchOpen = document.getElementById('searchDropdown') && !document.getElementById('searchDropdown').hidden;
      const canAdvance =
        !reduceMotion &&
        !paused &&
        !featuredUnmuted &&
        !document.hidden &&
        lightbox.hidden &&
        !searchOpen &&
        window.scrollY < 420;

      if (canAdvance) {
        setActiveVideo(activeIdx + 1);
      } else {
        heroFeaturedVideo.currentTime = 0;
        heroFeaturedVideo.play().catch(() => {});
      }
    });
  }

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
     RENDER PLANES DE EDICIÓN — PANEL INTERACTIVO DIVIDIDO
     ============================================================ */
  const durationTabs = document.getElementById('durationTabs');
  const activeDurationHint = document.getElementById('activeDurationHint');
  const basicPriceEl = document.getElementById('basicPrice');
  const advancedPriceEl = document.getElementById('advancedPrice');
  const planTierSelector = document.getElementById('planTierSelector');
  const planFeatureList = document.getElementById('planFeatureList');
  const planDetailsEyebrow = document.getElementById('planDetailsEyebrow');
  const planDetailsContext = document.getElementById('planDetailsContext');
  const planMainCta = document.getElementById('planMainCta');

  let selectedDurationIdx = 1; // 31 a 60 seg por defecto
  let selectedTier = 'advanced'; // Edición Avanzada seleccionada por defecto

  const getFeatureIcon = (kind) => {
    if (kind === 'pro') return ICON_INFO;
    if (kind === 'ai') return ICON_AI;
    return '';
  };

  function renderPlanPanel() {
    const plan = DURATION_PLANS[selectedDurationIdx];

    if (planTierSelector) {
      planTierSelector.querySelectorAll('.plan-tier').forEach((card) => {
        const isSelected = card.dataset.tier === selectedTier;
        card.classList.toggle('is-selected', isSelected);
        card.setAttribute('aria-checked', String(isSelected));
      });
    }

    if (planFeatureList) {
      if (selectedTier === 'extras') {
        if (planDetailsEyebrow) planDetailsEyebrow.textContent = 'ADICIONALES OPCIONALES';
        if (planDetailsContext) planDetailsContext.textContent = 'Combinables con cualquier plan';
        planFeatureList.innerHTML =
          EXTRAS.map(
            (ex) => `
              <li class="plans-checklist__item is-included">
                <span class="plans-checklist__label">
                  ${getFeatureIcon(ex.icon)}
                  <span>${ex.desc}</span>
                </span>
                <span class="plans-checklist__right">
                  <strong class="plans-checklist__price">${ex.price}</strong>
                  <span class="plans-check is-active" aria-hidden="true">${ICON_CHECK}</span>
                </span>
              </li>
            `
          ).join('') +
          `<li class="plans-checklist__note">Envías tus tomas y guion; sumamos exactamente los módulos que tu proyecto necesite.</li>`;
      } else {
        const tierLabel = selectedTier === 'advanced' ? 'Edición Avanzada' : 'Edición Básica';
        if (planDetailsEyebrow) planDetailsEyebrow.textContent = 'QUÉ INCLUYE';
        if (planDetailsContext) planDetailsContext.textContent = `${tierLabel} · ${plan.label}`;

        planFeatureList.innerHTML = PLAN_FEATURES.map((feat) => {
          const included = feat.tiers.includes(selectedTier);
          return `
            <li class="plans-checklist__item ${included ? 'is-included' : 'is-muted'}">
              <span class="plans-checklist__label">
                ${getFeatureIcon(feat.icon)}
                <span>${feat.text}</span>
              </span>
              <span class="plans-check ${included ? 'is-active' : ''}" aria-label="${included ? 'Incluido' : 'Disponible en Edición Avanzada'}">${ICON_CHECK}</span>
            </li>
          `;
        }).join('');
      }
    }

    if (planMainCta) {
      const ctaTextEl = planMainCta.querySelector('.plan-panel-cta__text');
      let labelText = '';
      let waMessage = '';

      if (selectedTier === 'advanced') {
        labelText = `Solicitar Edición Avanzada · Bs. ${plan.advancedPrice}`;
        waMessage = `Hola CRY Studio, quiero contratar *Edición Avanzada* (${plan.label} - Bs. ${plan.advancedPrice}). Tengo mis tomas listas para empezar.`;
      } else if (selectedTier === 'basic') {
        labelText = `Solicitar Edición Básica · Bs. ${plan.basicPrice}`;
        waMessage = `Hola CRY Studio, quiero contratar *Edición Básica* (${plan.label} - Bs. ${plan.basicPrice}). Tengo mis tomas listas para empezar.`;
      } else {
        labelText = 'Personalizar plan con adicionales';
        waMessage = `Hola CRY Studio, quiero cotizar un plan (${plan.label}) con adicionales a medida.`;
      }

      if (ctaTextEl) {
        ctaTextEl.textContent = labelText;
      } else {
        planMainCta.textContent = labelText;
      }
      planMainCta.href = waUrl(waMessage);
      planMainCta.target = '_blank';
      planMainCta.rel = 'noopener noreferrer';
    }
  }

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
    if (basicPriceEl) basicPriceEl.textContent = plan.basicPrice;
    if (advancedPriceEl) advancedPriceEl.textContent = plan.advancedPrice;

    renderPlanPanel();
  }

  if (planTierSelector) {
    planTierSelector.addEventListener('click', (e) => {
      const card = e.target.closest('.plan-tier');
      if (!card || !card.dataset.tier) return;
      selectedTier = card.dataset.tier;
      renderPlanPanel();
    });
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
     VIDEO AMBIENTAL DESENFOCADO EN PLANES (SPORT FIT / CUADRO 13)
     ============================================================ */
  const plansSectionEl = document.getElementById('planes');
  const plansAmbientVideo = document.getElementById('plansAmbientVideo');
  if (plansSectionEl && plansAmbientVideo && !verySlow) {
    let plansVideoLoaded = false;
    const startPlansVideo = () => {
      if (!plansVideoLoaded) {
        plansVideoLoaded = true;
        plansAmbientVideo.src = './media/videos/lite/cuadro-13-lite.mp4';
        plansAmbientVideo.poster = './media/imagenes/portadas/cuadro-13-poster.jpg';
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
})();

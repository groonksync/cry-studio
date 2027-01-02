/* ============================================================
   CRY STUDIO — Controlador de Catálogo, Carrusel 3D y Visor
   100% compatible con CSP script-src 'self'
   ============================================================ */
(() => {
  const tplFonts = document.getElementById('invTemplateFonts');
  if (tplFonts && tplFonts.media !== 'all') tplFonts.media = 'all';

  const TEMPLATES = window.CRY_TEMPLATES || [];
  const PRICING = window.CRY_PRICING || [];
  const WA_PHONE = window.CRY_WA_PHONE || '59169109766';
  const waUrl = (msg) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  // Enlaces WhatsApp globales
  document.querySelectorAll('[data-wa]').forEach((el) => {
    const msg = el.getAttribute('data-wa') || 'Hola CRY Studio, deseo información sobre invitaciones digitales.';
    el.setAttribute('href', waUrl(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // Estado: iniciar siempre en índice 0 en XV años para mostrar Lidia XV Rojo Vino en primer lugar al centro
  let carouselCat = 'xv';
  let gridCat = 'xv';
  let activeIndex = 0;

  // Animación tipográfica carácter por carácter en el título del Hero (igual a Edición de Video)
  const heroTitleEl = document.getElementById('invHeroTitle');
  if (heroTitleEl && !heroTitleEl.dataset.charReady) {
    heroTitleEl.dataset.charReady = '1';
    const raw = (heroTitleEl.textContent || '').trim();
    heroTitleEl.textContent = '';
    let idxChar = 0;
    raw.split(/\s+/).forEach((word, wi, arr) => {
      const wSpan = document.createElement('span');
      wSpan.className = 'inv-title-word';
      for (const ch of word) {
        const cSpan = document.createElement('span');
        cSpan.className = 'inv-title-char';
        cSpan.style.setProperty('--ci', String(idxChar++));
        cSpan.textContent = ch;
        wSpan.appendChild(cSpan);
      }
      heroTitleEl.appendChild(wSpan);
      if (wi < arr.length - 1) heroTitleEl.appendChild(document.createTextNode(' '));
    });
  }

  // Controlador de auto-demo en vivo dentro de la tarjeta central del carrusel
  let autoTimers = [];
  let autoCleanups = [];
  let heroInView = true;

  function stopCarouselAutoDemo() {
    autoTimers.forEach((t) => clearTimeout(t));
    autoTimers = [];
    autoCleanups.forEach((fn) => { try { fn(); } catch {} });
    autoCleanups = [];
  }

  function triggerTapPulse(tapEl, topPct = 52) {
    if (!tapEl) return;
    tapEl.style.top = `${topPct}%`;
    tapEl.classList.remove('is-tapping');
    void tapEl.offsetWidth;
    tapEl.classList.add('is-tapping');
  }

  function silenceDocumentAudio(doc) {
    if (!doc) return;
    try {
      doc.querySelectorAll('audio, video').forEach((m) => {
        m.muted = true;
        m.volume = 0;
        if (m.tagName === 'AUDIO') m.pause();
      });
    } catch {}
  }

  function startCarouselAutoDemo(centerSlide, tpl) {
    stopCarouselAutoDemo();
    if (!centerSlide || !tpl || !heroInView || document.hidden || (viewer && !viewer.hidden)) return;
    const screen = centerSlide.querySelector('.inv-slide__screen');
    if (!screen) return;

    const liveWrap = document.createElement('div');
    liveWrap.className = 'inv-slide-live-wrap';
    const tapEl = document.createElement('span');
    tapEl.className = 'inv-auto-tap';
    const badgeEl = document.createElement('span');
    badgeEl.className = 'inv-slide__live-badge';
    badgeEl.innerHTML = '<i></i>Demo en vivo';
    screen.appendChild(liveWrap);
    screen.appendChild(tapEl);
    screen.appendChild(badgeEl);

    const rectW = centerSlide.clientWidth || 248;
    const scale = rectW / 390;

    if (tpl.liveUrl) {
      const mountIframeTour = () => {
        if (!liveWrap.isConnected) return;
        liveWrap.innerHTML = '';
        liveWrap.classList.remove('is-ready');
        const iframe = document.createElement('iframe');
        iframe.className = 'inv-slide-live-frame';
        iframe.style.transform = `scale(${scale.toFixed(4)})`;
        iframe.style.height = `${Math.round((centerSlide.clientHeight || 394) / scale)}px`;
        iframe.src = `${tpl.liveUrl}?autopreview=1&t=${Date.now()}`;
        iframe.setAttribute('tabindex', '-1');
        iframe.setAttribute('aria-hidden', 'true');
        liveWrap.appendChild(iframe);

        autoCleanups.push(() => {
          try { iframe.src = 'about:blank'; } catch {}
        });

        iframe.addEventListener('load', () => {
          let doc = null;
          let win = null;
          try {
            doc = iframe.contentDocument;
            win = iframe.contentWindow;
          } catch {}
          if (!doc || !win) return;

          // Silenciar audio en el preview automático del Hero
          try {
            const origPlay = win.HTMLMediaElement && win.HTMLMediaElement.prototype.play;
            if (origPlay) {
              win.HTMLMediaElement.prototype.play = function () {
                this.muted = true;
                this.volume = 0;
                return Promise.resolve();
              };
            }
          } catch {}
          silenceDocumentAudio(doc);

          autoTimers.push(setTimeout(() => {
            liveWrap.classList.add('is-ready');
          }, 260));

          if (tpl.id === 'jairo-xv') {
            // Simulación humana pausada para Jairo XV (Caballero Real):
            // 1) Toca la placa ÁBREME -> 2) Espera la entrada completa del caballero + título + 1.2s ->
            // 3) Recorre cada sección esperando que las transiciones terminen completas + pausa de lectura
            let tourStarted = false;
            const runJairoScroll = () => {
              if (tourStarted || !liveWrap.isConnected) return;
              tourStarted = true;
              const scrollStops = [540, 1220, 1980, 2760, 3560];
              const heroHoldMs = 4500;
              const stepGapMs = 4300;

              scrollStops.forEach((y, i) => {
                autoTimers.push(setTimeout(() => {
                  try { win.scrollTo({ top: y, behavior: 'smooth' }); } catch {}
                }, heroHoldMs + i * stepGapMs));
              });

              autoTimers.push(setTimeout(() => {
                if (heroInView && !document.hidden && (!viewer || viewer.hidden)) mountIframeTour();
              }, heroHoldMs + scrollStops.length * stepGapMs + 2200));
            };

            doc.addEventListener('jairoCartaAbierta', runJairoScroll, { once: true });

            autoTimers.push(setTimeout(() => {
              triggerTapPulse(tapEl, 61);
              const openBtn = doc.getElementById('carta-open-btn') || doc.getElementById('envelope-wrapper');
              if (openBtn) {
                openBtn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
              }
              silenceDocumentAudio(doc);
              autoTimers.push(setTimeout(runJairoScroll, 1400));
            }, 1500));
          } else if (tpl.id === 'lidia-xv' || tpl.id === 'valeria-xv') {
            // Simulación humana pausada: tocar sello -> esperar apertura completa del sobre
            // + transición completa de textos de portada + 1.2s de pausa antes de desplazar cada sección
            let tourStarted = false;
            const runScrollSequence = () => {
              if (tourStarted || !liveWrap.isConnected) return;
              tourStarted = true;
              const scrollStops = [440, 1020, 1660, 2320, 2980];
              // Esperar 4.2s tras abrirse el sobre (3.0s animación caligráfica del hero + 1.2s lectura)
              const heroHoldMs = 4200;
              const stepGapMs = 4200; // ~1.0s scroll + ~2.0s transiciones GSAP + ~1.2s pausa

              scrollStops.forEach((y, i) => {
                autoTimers.push(setTimeout(() => {
                  try { win.scrollTo({ top: y, behavior: 'smooth' }); } catch {}
                }, heroHoldMs + i * stepGapMs));
              });

              autoTimers.push(setTimeout(() => {
                if (heroInView && !document.hidden && (!viewer || viewer.hidden)) mountIframeTour();
              }, heroHoldMs + scrollStops.length * stepGapMs + 2200));
            };

            doc.addEventListener('sobreSelloAbierto', runScrollSequence, { once: true });

            autoTimers.push(setTimeout(() => {
              triggerTapPulse(tapEl, 53);
              const sealBtn = doc.querySelector('.seal-button, #sobre-sello button');
              if (sealBtn) sealBtn.click();
              silenceDocumentAudio(doc);
              // Respaldo por si el evento ya ocurrió o prefers-reduced-motion está activo
              autoTimers.push(setTimeout(runScrollSequence, 3300));
            }, 1400));
          } else {
            // Estela Libro 3D: esperar carga -> tocar portada -> esperar apertura completa + 1.2s -> pasar 5 páginas pausadamente
            autoTimers.push(setTimeout(() => {
              triggerTapPulse(tapEl, 76);
              const cover = doc.getElementById('libroTapa');
              if (cover) cover.click();
              silenceDocumentAudio(doc);
            }, 1600));

            for (let p = 0; p < 5; p++) {
              autoTimers.push(setTimeout(() => {
                triggerTapPulse(tapEl, 86);
                const next = doc.getElementById('btnNext');
                if (next) next.click();
                silenceDocumentAudio(doc);
              }, 5200 + p * 4000));
            }

            autoTimers.push(setTimeout(() => {
              if (heroInView && !document.hidden && (!viewer || viewer.hidden)) mountIframeTour();
            }, 5200 + 5 * 4000 + 2200));
          }
        }, { once: true });
      };

      autoTimers.push(setTimeout(mountIframeTour, 320));
    } else if (window.CRYEngines && typeof window.CRYEngines.mountLiveDemo === 'function') {
      // Auto-tour humano pausado para las demás plantillas basadas en CRYEngines
      const mountEngineTour = () => {
        if (!liveWrap.isConnected) return;
        liveWrap.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'inv-slide-live-engine';
        box.style.transform = `scale(${scale.toFixed(4)})`;
        box.style.height = `${Math.round((centerSlide.clientHeight || 394) / scale)}px`;
        liveWrap.appendChild(box);
        const destroy = window.CRYEngines.mountLiveDemo(box, tpl, { lang: 'es' });
        if (typeof destroy === 'function') autoCleanups.push(destroy);
        autoTimers.push(setTimeout(() => liveWrap.classList.add('is-ready'), 160));

        autoTimers.push(setTimeout(() => {
          triggerTapPulse(tapEl, 56);
          const trigger = box.querySelector('button, [data-open], .env-seal, .book-cover-btn');
          if (trigger) trigger.click();
        }, 1600));

        const stops = [340, 740, 1180];
        stops.forEach((y, i) => {
          autoTimers.push(setTimeout(() => {
            const scroller = box.querySelector('.tpl-body, .tpl-scroll, .inv-demo-scroll') || box;
            try { scroller.scrollTo({ top: y, behavior: 'smooth' }); } catch {}
          }, 5000 + i * 3800));
        });

        autoTimers.push(setTimeout(() => {
          if (heroInView && !document.hidden && (!viewer || viewer.hidden)) mountEngineTour();
        }, 5000 + stops.length * 3800 + 2000));
      };
      autoTimers.push(setTimeout(mountEngineTour, 360));
    }
  }

  const getByCat = (cat) => (cat === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.category === cat));

  // DOM
  const ambientGlow = document.getElementById('invAmbientGlow');
  const activeTitle = document.getElementById('invActiveTitle');
  const activePalette = document.getElementById('invActivePalette');
  const heroOpenDemo = document.getElementById('invHeroOpenDemo');
  const carouselViewport = document.getElementById('invCarouselViewport');
  const prevBtn = document.getElementById('invPrevBtn');
  const nextBtn = document.getElementById('invNextBtn');
  const dock = document.getElementById('invDock');
  const invGrid = document.getElementById('invGrid');
  const invGridSub = document.getElementById('invGridSub');
  const pricingGrid = document.getElementById('invPricingGrid');

  function makeWaMessage(tpl) {
    const catName = tpl.category === 'xv' ? 'XV años' : tpl.category === 'bautizo' ? 'Bautizo' : 'Boda';
    return `Hola CRY Studio, me encantó la invitación digital ${tpl.name} (${tpl.paletteLabel}) para ${catName}. ¿Me brindan información para personalizarla?`;
  }

  /* ---------------- CARRUSEL 3D EN ESCENA ---------------- */
  function renderCarousel() {
    const items = getByCat(carouselCat);
    if (!items.length) return;
    if (activeIndex >= items.length) activeIndex = 0;
    if (activeIndex < 0) activeIndex = items.length - 1;

    carouselViewport.innerHTML = '';
    dock.innerHTML = '';

    items.forEach((tpl, idx) => {
      const slide = document.createElement('button');
      slide.type = 'button';
      slide.className = 'inv-slide';
      slide.setAttribute('aria-label', `Ver ${tpl.name}`);
      slide.innerHTML = `
        <div class="inv-slide__screen">
          ${window.CRYEngines.renderMiniScreen(tpl, 'cover')}
        </div>
      `;

      // Cálculo circular para rotación infinita suave
      const len = items.length;
      let delta = idx - activeIndex;
      if (delta > len / 2) delta -= len;
      if (delta < -len / 2) delta += len;

      const abs = Math.abs(delta);
      let tx = delta * 148;
      let tz = -abs * 115;
      let ry = delta * -22;
      let scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7;
      let opacity = abs === 0 ? 1 : abs === 1 ? 0.82 : abs === 2 ? 0.42 : 0;
      let zIndex = 20 - abs;

      if (window.innerWidth <= 720) {
        tx = delta * 104;
        tz = -abs * 90;
        ry = delta * -18;
      }

      slide.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
      slide.style.opacity = String(opacity);
      slide.style.zIndex = String(zIndex);
      slide.style.pointerEvents = abs <= 2 ? 'auto' : 'none';
      if (abs === 0) slide.classList.add('is-center');

      slide.addEventListener('click', () => {
        if (idx === activeIndex) {
          openDemo(tpl.id);
        } else {
          activeIndex = idx;
          renderCarousel();
        }
      });
      carouselViewport.appendChild(slide);

      // Dock pill
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'inv-dock__pill' + (idx === activeIndex ? ' is-active' : '');
      pill.setAttribute('role', 'tab');
      pill.setAttribute('aria-selected', String(idx === activeIndex));
      pill.setAttribute('aria-label', tpl.name);
      pill.innerHTML = `<span class="inv-dock__dot" style="background:${tpl.dotColor}"></span><span class="inv-dock__label">${tpl.shortName}</span>`;
      pill.addEventListener('click', () => {
        activeIndex = idx;
        renderCarousel();
      });
      dock.appendChild(pill);
    });

    // Actualizar pie limpio del carrusel (sin cuadro técnico) y lanzar auto-demo en la tarjeta central
    const active = items[activeIndex];
    ambientGlow.style.background = `radial-gradient(circle at 62% 48%, ${active.glowColor} 0%, rgba(7, 7, 7, 0) 64%)`;
    activeTitle.textContent = active.name;
    activePalette.textContent = active.paletteLabel;
    heroOpenDemo.onclick = () => openDemo(active.id);

    const centerSlide = carouselViewport.querySelector('.inv-slide.is-center');
    startCarouselAutoDemo(centerSlide, active);
  }

  prevBtn.addEventListener('click', () => {
    const items = getByCat(carouselCat);
    activeIndex = (activeIndex - 1 + items.length) % items.length;
    renderCarousel();
  });

  nextBtn.addEventListener('click', () => {
    const items = getByCat(carouselCat);
    activeIndex = (activeIndex + 1) % items.length;
    renderCarousel();
  });

  // Swipe táctil en carrusel
  let touchStartX = 0;
  carouselViewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  carouselViewport.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextBtn.click();
      else prevBtn.click();
    }
  }, { passive: true });

  // Switchers del hero
  document.querySelectorAll('#escena .inv-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      carouselCat = btn.dataset.cat;
      activeIndex = 0;
      document.querySelectorAll('#escena .inv-cat-btn').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderCarousel();
    });
  });

  /* ---------------- CUADRÍCULA DE CATÁLOGO (TRIPLE MÓVIL) ---------------- */
  function renderGrid() {
    const items = getByCat(gridCat);
    invGridSub.textContent =
      gridCat === 'xv'
        ? 'Personaliza fotos, colores y música para tus XV años.'
        : gridCat === 'bautizo'
        ? 'Diseños tiernos y elegantes para el bautizo.'
        : gridCat === 'boda'
        ? 'Diseños atemporales con confirmación y pase QR.'
        : 'XV años, bautizos y bodas listos para personalizar.';

    const eyeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
    const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.87-9.92 9.87Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>';

    invGrid.innerHTML = items
      .map(
        (tpl) => `
      <article class="inv-card" data-id="${tpl.id}">
        <div class="inv-card__stage" role="button" tabindex="0" aria-label="Abrir demo ${tpl.name}">
          <span class="inv-card__cat-pill">${tpl.category === 'xv' ? 'XV Años' : tpl.category === 'bautizo' ? 'Bautizo' : 'Boda'}</span>
          <div class="inv-card__flat">${window.CRYEngines.renderMiniScreen(tpl, 'cover')}</div>
        </div>
        <div class="inv-card__body">
          <div class="inv-card__palette">
            <span class="inv-dock__dot" style="background:${tpl.dotColor}"></span>
            <span>${tpl.paletteLabel}</span>
          </div>
          <h3 class="inv-card__title">${tpl.name}</h3>
          <p class="inv-card__desc">${tpl.desc}</p>
          <div class="inv-card__actions">
            <button type="button" class="inv-btn inv-btn--primary js-open-demo" data-id="${tpl.id}">${eyeIcon}<span>Ver demo</span></button>
            <a class="inv-btn inv-btn--outline" href="${waUrl(makeWaMessage(tpl))}" target="_blank" rel="noopener noreferrer">${waIcon}<span>Lo quiero</span></a>
          </div>
        </div>
      </article>`
      )
      .join('');

    invGrid.querySelectorAll('.js-open-demo').forEach((btn) => {
      btn.addEventListener('click', () => openDemo(btn.dataset.id));
    });
    invGrid.querySelectorAll('.inv-card__stage').forEach((st) => {
      const id = st.closest('.inv-card').dataset.id;
      st.addEventListener('click', () => openDemo(id));
      st.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDemo(id);
        }
      });
    });
  }

  document.querySelectorAll('#catalogo .inv-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      gridCat = btn.dataset.cat;
      document.querySelectorAll('#catalogo .inv-cat-btn').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderGrid();
    });
  });

  /* ---------------- PLANES DE PRECIOS EN BOLIVIA ---------------- */
  function renderPricing() {
    const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
    pricingGrid.innerHTML = PRICING.map(
      (p) => `
      <article class="inv-price-card${p.featured ? ' is-featured' : ''}${p.highlightGold ? ' is-gold' : ''}">
        <span class="inv-price-card__badge">${p.badge}</span>
        <h3 class="inv-price-card__name">${p.name}</h3>
        <div class="inv-price-card__amount">
          <span>${p.currency}</span>
          <strong>${p.price}</strong>
          <small>pago único</small>
        </div>
        <p class="inv-price-card__desc">${p.desc}</p>
        <ul class="inv-price-card__list">
          ${p.features.map((f) => `<li>${checkIcon}<span>${f}</span></li>`).join('')}
        </ul>
        <a class="inv-btn ${p.highlightGold ? 'inv-btn--wa' : p.featured ? 'inv-btn--primary' : 'inv-btn--outline'}" href="${waUrl(p.waMsg)}" target="_blank" rel="noopener noreferrer">
          <span>${p.highlightGold ? 'Quiero el Paquete Completo' : 'Elegir ' + p.name}</span>
        </a>
      </article>`
    ).join('');
  }

  /* ---------------- VISOR INTERACTIVO FULLSCREEN ---------------- */
  const viewer = document.getElementById('demoViewer');
  const dvBackdrop = document.getElementById('demoViewerBackdrop');
  const dvDot = document.getElementById('dvDot');
  const dvBadge = document.getElementById('dvBadge');
  const dvName = document.getElementById('dvName');
  const dvStage = document.getElementById('dvStage');
  const dvCanvas = document.getElementById('dvCanvas');
  const dvWaBtn = document.getElementById('dvWaBtn');
  const dvCloseBtn = document.getElementById('dvCloseBtn');
  const dvDeviceMobile = document.getElementById('dvDeviceMobile');
  const dvDeviceDesktop = document.getElementById('dvDeviceDesktop');
  const dvLangBtn = document.getElementById('dvLangBtn');
  const dvLangLabel = document.getElementById('dvLangLabel');
  const dvReplayBtn = document.getElementById('dvReplayBtn');
  const dvReplayLabel = document.getElementById('dvReplayLabel');

  let currentDemoTpl = null;
  let currentLang = 'es';
  let cleanupDemo = null;

  function mountCurrentDemo() {
    if (!currentDemoTpl) return;
    if (typeof cleanupDemo === 'function') {
      cleanupDemo();
      cleanupDemo = null;
    }
    if (currentDemoTpl.liveUrl) {
      dvCanvas.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.className = 'dv-live-iframe';
      iframe.src = `${currentDemoTpl.liveUrl}?demo=${Date.now()}`;
      iframe.title = currentDemoTpl.name;
      iframe.setAttribute('allow', 'autoplay; fullscreen');
      dvCanvas.appendChild(iframe);
      cleanupDemo = () => {
        iframe.src = 'about:blank';
        iframe.remove();
      };
      return;
    }
    cleanupDemo = window.CRYEngines.mountLiveDemo(dvCanvas, currentDemoTpl, {
      lang: currentLang,
      onToggleLang: (nextLang) => {
        currentLang = nextLang;
        if (dvLangLabel) dvLangLabel.textContent = currentLang === 'es' ? 'ES / EN' : 'EN / ES';
      }
    });
  }

  function openDemo(id) {
    const tpl = TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    stopCarouselAutoDemo();
    currentDemoTpl = tpl;
    currentLang = 'es';
    if (dvLangLabel) dvLangLabel.textContent = 'ES / EN';
    if (dvLangBtn) dvLangBtn.hidden = tpl.id === 'jairo-xv';
    if (dvReplayLabel) dvReplayLabel.textContent = tpl.engine === 'libro-3d' ? 'Cerrar libro' : 'Cerrar sobre';
    if (dvDot) {
      dvDot.style.background = tpl.dotColor || '#9b203c';
      dvDot.style.color = tpl.dotColor || '#9b203c';
    }
    dvBadge.textContent = `${tpl.category === 'xv' ? 'XV AÑOS' : tpl.category === 'bautizo' ? 'BAUTIZO' : 'BODA'} · ${tpl.paletteLabel.toUpperCase()}`;
    dvName.textContent = tpl.name;
    dvWaBtn.href = waUrl(makeWaMessage(tpl));
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';

    // Todas las invitaciones se abren por defecto en formato Teléfono (430px), con opción a Escritorio en la barra superior
    setDevice('mobile');
    mountCurrentDemo();

    const url = new URL(window.location.href);
    url.searchParams.set('demo', tpl.id);
    window.history.replaceState({}, '', url);
  }

  function closeDemo() {
    viewer.hidden = true;
    document.body.style.overflow = '';
    if (typeof cleanupDemo === 'function') {
      cleanupDemo();
      cleanupDemo = null;
    }
    dvCanvas.innerHTML = '';
    const url = new URL(window.location.href);
    url.searchParams.delete('demo');
    window.history.replaceState({}, '', url);
    const items = getByCat(carouselCat);
    const centerSlide = carouselViewport.querySelector('.inv-slide.is-center');
    if (centerSlide && items[activeIndex]) startCarouselAutoDemo(centerSlide, items[activeIndex]);
  }

  function setDevice(mode) {
    dvStage.classList.toggle('is-mobile', mode === 'mobile');
    dvStage.classList.toggle('is-desktop', mode === 'desktop');
    dvDeviceMobile.classList.toggle('is-active', mode === 'mobile');
    dvDeviceDesktop.classList.toggle('is-active', mode === 'desktop');
    dvDeviceMobile.setAttribute('aria-selected', String(mode === 'mobile'));
    dvDeviceDesktop.setAttribute('aria-selected', String(mode === 'desktop'));
  }

  dvDeviceMobile.addEventListener('click', () => setDevice('mobile'));
  dvDeviceDesktop.addEventListener('click', () => setDevice('desktop'));
  dvLangBtn.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    if (dvLangLabel) dvLangLabel.textContent = currentLang === 'es' ? 'ES / EN' : 'EN / ES';
    if (currentDemoTpl) {
      const liveFrame = dvCanvas.querySelector('.dv-live-iframe');
      if (liveFrame && liveFrame.contentDocument) {
        const langBtn = liveFrame.contentDocument.querySelector(`[data-idioma-opcion="${currentLang}"], [data-lang="${currentLang}"], .idioma__btn[data-lang="${currentLang}"]`);
        if (langBtn) langBtn.click();
        return;
      }
      dvCanvas.querySelectorAll('[data-es][data-en]').forEach((el) => {
        el.textContent = currentLang === 'es' ? el.dataset.es : el.dataset.en;
      });
    }
  });
  dvReplayBtn.addEventListener('click', mountCurrentDemo);
  dvCloseBtn.addEventListener('click', closeDemo);
  dvBackdrop.addEventListener('click', closeDemo);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !viewer.hidden) closeDemo();
    if (viewer.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      if (e.key === 'ArrowLeft') prevBtn.click();
      else nextBtn.click();
    }
  });

  window.addEventListener('resize', () => {
    renderCarousel();
  }, { passive: true });

  /* ---------------- ANIMACIÓN 4 PASOS: PASES CON QR ---------------- */
  const qrScenes = [...document.querySelectorAll('#qrFlow .qr-scene')];
  const qrSteps = [...document.querySelectorAll('#qrStepsList .qr-step')];
  const qrPauseBtn = document.getElementById('qrPauseBtn');
  const qrPauseIcon = document.getElementById('qrPauseIcon');
  const qrPauseLabel = document.getElementById('qrPauseLabel');
  const qrsTypedName = document.getElementById('qrsTypedName');
  const qrsSeats = document.getElementById('qrsSeats');
  const qrsTable = document.getElementById('qrsTable');
  const qrsCreateBtn = document.getElementById('qrsCreateBtn');
  const qrsTap1 = document.getElementById('qrsTap1');
  const qrsWaBubble = document.getElementById('qrsWaBubble');
  const qrsConfirmBtn = document.getElementById('qrsConfirmBtn');
  const qrsTap3 = document.getElementById('qrsTap3');
  const qrsValidCard = document.getElementById('qrsValidCard');
  const tryQrDemoBtn = document.getElementById('invTryQrDemo');

  if (tryQrDemoBtn) {
    tryQrDemoBtn.addEventListener('click', () => openDemo('esmeralda-bautizo'));
  }

  if (qrScenes.length && qrSteps.length) {
    const STEP_MS = 4600;
    let qrIdx = 0;
    let qrPaused = false;
    let qrTimer = null;
    let typeTimer = null;
    let innerTimers = [];

    const clearInner = () => {
      if (typeTimer) clearInterval(typeTimer);
      innerTimers.forEach((t) => clearTimeout(t));
      innerTimers = [];
    };

    const runScene = (step) => {
      clearInner();
      qrIdx = step;

      qrScenes.forEach((sc, i) => sc.classList.toggle('is-active', i === step));
      qrSteps.forEach((btn, i) => {
        const active = i === step;
        btn.classList.toggle('is-active', active);
        const bar = btn.querySelector('.qr-step__bar i');
        if (bar) {
          bar.style.transition = 'none';
          bar.style.transform = 'scaleX(0)';
          if (active && !qrPaused) {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                bar.style.transition = `transform ${STEP_MS}ms linear`;
                bar.style.transform = 'scaleX(1)';
              });
            });
          }
        }
      });

      if (step === 0) {
        const word = 'Familia García';
        let c = 0;
        if (qrsTypedName) qrsTypedName.textContent = '';
        if (qrsSeats) qrsSeats.textContent = '—';
        if (qrsTable) qrsTable.textContent = '—';
        if (qrsCreateBtn) qrsCreateBtn.classList.remove('is-pressed');
        if (qrsTap1) qrsTap1.classList.remove('is-tap');
        typeTimer = setInterval(() => {
          c++;
          if (qrsTypedName) qrsTypedName.textContent = word.slice(0, c);
          if (c >= word.length) {
            clearInterval(typeTimer);
            innerTimers.push(setTimeout(() => { if (qrsSeats) qrsSeats.textContent = '4'; }, 240));
            innerTimers.push(setTimeout(() => { if (qrsTable) qrsTable.textContent = '7'; }, 480));
            innerTimers.push(setTimeout(() => {
              if (qrsTap1) { qrsTap1.classList.remove('is-tap'); void qrsTap1.offsetWidth; qrsTap1.classList.add('is-tap'); }
              if (qrsCreateBtn) qrsCreateBtn.classList.add('is-pressed');
            }, 980));
          }
        }, 90);
      } else if (step === 1) {
        if (qrsWaBubble) {
          qrsWaBubble.classList.remove('is-sent');
          innerTimers.push(setTimeout(() => qrsWaBubble.classList.add('is-sent'), 280));
        }
      } else if (step === 2) {
        if (qrsConfirmBtn) qrsConfirmBtn.classList.remove('is-pressed');
        if (qrsTap3) qrsTap3.classList.remove('is-tap');
        innerTimers.push(setTimeout(() => {
          if (qrsTap3) { qrsTap3.classList.remove('is-tap'); void qrsTap3.offsetWidth; qrsTap3.classList.add('is-tap'); }
          if (qrsConfirmBtn) qrsConfirmBtn.classList.add('is-pressed');
        }, 1200));
      } else if (step === 3) {
        if (qrsValidCard) {
          qrsValidCard.classList.remove('is-show');
          innerTimers.push(setTimeout(() => qrsValidCard.classList.add('is-show'), 1450));
        }
      }
    };

    const startCycle = () => {
      if (qrTimer) clearInterval(qrTimer);
      if (qrPaused) return;
      qrTimer = setInterval(() => runScene((qrIdx + 1) % qrScenes.length), STEP_MS);
    };

    qrSteps.forEach((btn) => {
      btn.addEventListener('click', () => {
        runScene(Number(btn.dataset.step));
        startCycle();
      });
    });

    if (qrPauseBtn) {
      qrPauseBtn.addEventListener('click', () => {
        qrPaused = !qrPaused;
        qrPauseBtn.setAttribute('aria-pressed', String(qrPaused));
        qrPauseIcon.textContent = qrPaused ? '▶' : 'II';
        qrPauseLabel.textContent = qrPaused ? 'Reanudar animación' : 'Pausar animación';
        if (qrPaused) {
          if (qrTimer) clearInterval(qrTimer);
          const bar = qrSteps[qrIdx].querySelector('.qr-step__bar i');
          if (bar) bar.style.transition = 'none';
        } else {
          runScene(qrIdx);
          startCycle();
        }
      });
    }

    // Pausar ciclo QR automáticamente cuando sale de pantalla (0% GPU desperdiciado)
    const qrFlowEl = document.getElementById('qrFlow');
    if (qrFlowEl && 'IntersectionObserver' in window) {
      let inView = false;
      const qrIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          if (!inView) {
            if (qrTimer) clearInterval(qrTimer);
            clearInner();
          } else if (!qrPaused) {
            runScene(qrIdx);
            startCycle();
          }
        });
      }, { threshold: 0.18 });
      qrIo.observe(qrFlowEl);
    } else {
      runScene(0);
      startCycle();
    }
  }

  // Inicialización + control GPU del video gris ambiental y pausa del auto-tour fuera de pantalla
  const heroSec = document.getElementById('escena');
  if (heroSec && 'IntersectionObserver' in window) {
    const hObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        heroInView = en.isIntersecting;
        if (!heroInView) {
          stopCarouselAutoDemo();
        } else {
          const items = getByCat(carouselCat);
          const centerSlide = carouselViewport.querySelector('.inv-slide.is-center');
          if (centerSlide && items[activeIndex]) startCarouselAutoDemo(centerSlide, items[activeIndex]);
        }
      });
    }, { threshold: 0.15 });
    hObs.observe(heroSec);
  }

  const invAmbVid = document.getElementById('invAmbientVideo');
  if (invAmbVid && invAmbVid.dataset.src) {
    let ambInView = false;
    const syncInvAmb = () => {
      if (ambInView && !document.hidden) {
        if (!invAmbVid.src) {
          invAmbVid.src = invAmbVid.dataset.src;
          invAmbVid.addEventListener('canplay', () => invAmbVid.classList.add('is-ready'), { once: true });
        }
        invAmbVid.play().catch(() => {});
      } else if (invAmbVid.src) {
        invAmbVid.pause();
      }
    };
    if ('IntersectionObserver' in window) {
      const vObs = new IntersectionObserver((entries) => {
        ambInView = entries.some((en) => en.isIntersecting);
        syncInvAmb();
      }, { rootMargin: '120px 0px', threshold: 0.01 });
      vObs.observe(invAmbVid.closest('.inv-ambient-band') || invAmbVid);
    } else {
      ambInView = true;
      syncInvAmb();
    }
    document.addEventListener('visibilitychange', syncInvAmb);
  }

  renderCarousel();
  renderGrid();
  renderPricing();

  // Deep link (?demo=estela-xv)
  const initialDemo = new URLSearchParams(window.location.search).get('demo');
  if (initialDemo) openDemo(initialDemo);
})();

/* ============================================================
   CRY STUDIO — Interactividad para Diseño Web & Sistemas
   ============================================================ */
(() => {
  const WA_PHONE = '59169109766';
  const waUrl = (msg) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  // Enlaces WhatsApp globales (con validación segura)
  document.querySelectorAll('[data-wa]').forEach((el) => {
    const msg = el.getAttribute('data-wa') || 'Hola CRY Studio, quiero información.';
    el.setAttribute('href', waUrl(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // Video ambiental fluido de fondo en Diseño Web (con ahorro en pestaña inactiva)
  const webAmbientVideo = document.getElementById('webAmbientVideo');
  if (webAmbientVideo) {
    const markReady = () => webAmbientVideo.classList.add('is-ready');
    if (webAmbientVideo.readyState >= 2) {
      markReady();
    } else {
      webAmbientVideo.addEventListener('canplay', markReady, { once: true });
    }
    const syncWebVideo = () => {
      if (document.hidden) webAmbientVideo.pause();
      else webAmbientVideo.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', syncWebVideo);
    syncWebVideo();
  }

  /* ------------------------------------------------------------
     1. DISEÑO WEB — Filtros + Modal Multidispositivo (PC / Tablet / Móvil)
     ------------------------------------------------------------ */
  const WEB_PROJECTS = {
    'cry-electronics': {
      title: 'CRY Electronics',
      subtitle: 'Elaborado por CRY Studio · Catálogo amplio',
      url: 'https://cryelectronics.vercel.app',
      detailImg: '/media/proyectos/web/cry-electronics-detalle.jpg',
      detailCaption: 'Sección real de catálogo diseñada para comparar productos y precios.',
      desc: 'Un sitio web pensado para negocios que venden varios productos y necesitan presentar precios, colores, garantías y detalles técnicos de forma simple y ordenada.',
      points: [
        'Ideal para tiendas con amplio catálogo de productos',
        'Cada artículo guía al cliente directo a consultarte por WhatsApp',
        'Adaptado para verse limpio y rápido en celular, tablet y computadora'
      ],
      waMsg: 'Hola CRY Studio, vi el proyecto CRY Electronics y quiero cotizar una página web similar para mis productos.'
    },
    'cry-bo': {
      title: 'CRY.bo',
      subtitle: 'Elaborado por CRY Studio · Tienda de marca',
      url: 'https://cry-bo.vercel.app',
      detailImg: '/media/proyectos/web/cry-bo-detalle.jpg',
      detailCaption: 'Vitrina destacada creada para resaltar diseño, calidad y valor de marca.',
      desc: 'Un sitio web elaborado para marcas con colecciones seleccionadas que buscan verse profesionales, modernas y transmitir confianza desde el primer vistazo.',
      points: [
        'Ideal para marcas y tiendas que venden por imagen y calidad',
        'Vitrina de productos destacados con navegación simple y sin distracciones',
        'Experiencia fluida y cómoda para clientes que compran desde el celular'
      ],
      waMsg: 'Hola CRY Studio, vi el proyecto CRY.bo y quiero cotizar una página web con un estilo limpio similar para mi marca.'
    }
  };

  const ICON_CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

  const webFilterTabs = document.getElementById('webFilterTabs');
  const webProjectGrid = document.getElementById('webProjectGrid');
  const webPrevBtn = document.getElementById('webPrev');
  const webNextBtn = document.getElementById('webNext');

  function updateWebCarouselControls() {
    if (!webProjectGrid || !webPrevBtn || !webNextBtn) return;
    const maxScroll = Math.max(0, webProjectGrid.scrollWidth - webProjectGrid.clientWidth);
    const atStart = webProjectGrid.scrollLeft <= 4;
    const atEnd = webProjectGrid.scrollLeft >= maxScroll - 4;
    webPrevBtn.classList.toggle('is-dimmed', atStart);
    webNextBtn.classList.toggle('is-dimmed', atEnd);
  }

  if (webProjectGrid && webPrevBtn && webNextBtn) {
    const scrollStep = () => {
      const firstCard = webProjectGrid.querySelector('.web-card:not([hidden])');
      return firstCard ? firstCard.getBoundingClientRect().width + 24 : 560;
    };

    webPrevBtn.addEventListener('click', () => {
      webProjectGrid.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    });

    webNextBtn.addEventListener('click', () => {
      webProjectGrid.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    });

    webProjectGrid.addEventListener('scroll', updateWebCarouselControls, { passive: true });
    window.addEventListener('resize', updateWebCarouselControls, { passive: true });
    updateWebCarouselControls();
  }

  if (webFilterTabs && webProjectGrid) {
    webFilterTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.duration-tab');
      if (!btn) return;
      const filter = btn.dataset.filter || 'all';

      webFilterTabs.querySelectorAll('.duration-tab').forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      webProjectGrid.querySelectorAll('.web-card, .web-case, .web-clean-card').forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
      webProjectGrid.scrollTo({ left: 0, behavior: 'smooth' });
      requestAnimationFrame(updateWebCarouselControls);
    });
  }

  const previewModal = document.getElementById('webPreviewModal');
  const previewFrame = document.getElementById('webPreviewFrame');
  const previewTitle = document.getElementById('webPreviewTitle');
  const previewSubtitle = document.getElementById('webPreviewSubtitle');
  const previewQuote = document.getElementById('webPreviewQuote');
  const previewClose = document.getElementById('webPreviewClose');
  const previewStage = document.getElementById('webPreviewStage');
  const deviceToggle = document.getElementById('webDeviceToggle');
  const asideTitle = document.getElementById('webAsideTitle');
  const asideDesc = document.getElementById('webAsideDesc');
  const asideImg = document.getElementById('webAsideImg');
  const asideImgCaption = document.getElementById('webAsideImgCaption');
  const asidePoints = document.getElementById('webAsidePoints');
  const asideCta = document.getElementById('webAsideCta');

  function setDeviceMode(mode) {
    if (!previewStage || !deviceToggle) return;
    previewStage.classList.remove('is-desktop', 'is-tablet', 'is-mobile');
    previewStage.classList.add(`is-${mode}`);

    deviceToggle.querySelectorAll('.duration-tab').forEach((btn) => {
      const active = btn.dataset.device === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function openWebPreview(projectId) {
    const project = WEB_PROJECTS[projectId];
    if (!project || !previewModal || !previewFrame) return;

    if (previewTitle) previewTitle.textContent = project.title;
    if (previewSubtitle) previewSubtitle.textContent = project.subtitle;
    if (previewQuote) previewQuote.href = waUrl(project.waMsg);

    if (asideTitle) asideTitle.textContent = project.title;
    if (asideDesc) asideDesc.textContent = project.desc;
    if (asideImg) {
      asideImg.src = project.detailImg;
      asideImg.alt = `Detalle del catálogo de ${project.title}`;
    }
    if (asideImgCaption) asideImgCaption.textContent = project.detailCaption;
    if (asidePoints) {
      asidePoints.textContent = '';
      project.points.forEach((pt) => {
        const li = document.createElement('li');
        li.insertAdjacentHTML('afterbegin', ICON_CHECK);
        const span = document.createElement('span');
        span.textContent = pt;
        li.appendChild(span);
        asidePoints.appendChild(li);
      });
    }
    if (asideCta) asideCta.href = waUrl(project.waMsg);

    setDeviceMode('desktop');
    previewFrame.src = project.url;
    previewModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeWebPreview() {
    if (!previewModal || !previewFrame) return;
    previewModal.hidden = true;
    previewFrame.src = 'about:blank';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-preview-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openWebPreview(trigger.dataset.previewProject);
    });
  });

  // Selector rápido Escritorio / Celular dentro de cada tarjeta limpia de Casos Reales
  document.querySelectorAll('.web-card__mode-switch').forEach((sw) => {
    sw.addEventListener('click', (e) => {
      const btn = e.target.closest('.web-mode-btn');
      if (!btn) return;
      e.stopPropagation();
      const card = sw.closest('.web-clean-card, .web-case, .web-card');
      const mode = btn.dataset.cardMode || 'desktop';
      if (card) card.setAttribute('data-view', mode);
      sw.querySelectorAll('.web-mode-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
    });
  });

  // Preguntas clave interactivas: filtros por categoría + acordeón exclusivo suave
  const faqTabs = document.getElementById('webFaqTabs');
  const faqList = document.getElementById('webFaqList');
  if (faqList) {
    const items = Array.from(faqList.querySelectorAll('.web-acc-item'));
    items.forEach((item) => {
      const btn = item.querySelector('.web-acc-trigger');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          const ob = other.querySelector('.web-acc-trigger');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    if (faqTabs) {
      faqTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.web-faq-tab');
        if (!tab) return;
        const cat = tab.dataset.faqCat || 'all';
        faqTabs.querySelectorAll('.web-faq-tab').forEach((t) => {
          const on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', String(on));
        });
        let firstShown = null;
        items.forEach((item) => {
          const match = cat === 'all' || item.dataset.faqItem === cat;
          item.hidden = !match;
          item.classList.remove('is-open');
          const b = item.querySelector('.web-acc-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
          if (match && !firstShown) firstShown = item;
        });
        if (firstShown) {
          firstShown.classList.add('is-open');
          const b = firstShown.querySelector('.web-acc-trigger');
          if (b) b.setAttribute('aria-expanded', 'true');
        }
      });
    }
  }

  if (deviceToggle) {
    deviceToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.duration-tab');
      if (!btn || !btn.dataset.device) return;
      setDeviceMode(btn.dataset.device);
    });
  }

  if (previewClose) previewClose.addEventListener('click', closeWebPreview);
  if (previewModal) {
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) closeWebPreview();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && previewModal && !previewModal.hidden) {
      closeWebPreview();
    }
  });

  /* ------------------------------------------------------------
     2. DESARROLLO DE SISTEMAS — Selector interactivo de módulos
     ------------------------------------------------------------ */
  const sysModuleTabs = document.getElementById('sysModuleTabs');
  const sysWindowUrl = document.getElementById('sysWindowUrl');
  const sysCaptionTitle = document.getElementById('sysCaptionTitle');
  const sysCaptionDesc = document.getElementById('sysCaptionDesc');

  const SYS_META = {
    dashboard: {
      url: 'cry-core.app / resumen-ejecutivo',
      title: 'Panel Ejecutivo & Métricas en Vivo',
      desc: 'Indicadores clave, flujo de ingresos y trazabilidad de operaciones en una sola pantalla limpia y rápida.'
    },
    operaciones: {
      url: 'cry-core.app / ventas-inventario',
      title: 'Control de Ventas, Sucursales e Inventario',
      desc: 'Stock en tiempo real por sucursal, alertas de reposición y seguimiento centralizado de pedidos.'
    },
    cobranza: {
      url: 'cry-core.app / cobranza-alertas',
      title: 'Cobranza, Comprobantes y Avisos Automáticos',
      desc: 'Seguimiento de cartera, emisión de comprobantes en PDF y notificaciones automáticas por WhatsApp.'
    }
  };

  if (sysModuleTabs) {
    sysModuleTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.duration-tab');
      if (!btn || !btn.dataset.sysView) return;
      const view = btn.dataset.sysView;

      sysModuleTabs.querySelectorAll('.duration-tab').forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll('[data-sys-panel]').forEach((panel) => {
        const active = panel.dataset.sysPanel === view;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });

      const meta = SYS_META[view];
      if (meta) {
        if (sysWindowUrl) sysWindowUrl.textContent = meta.url;
        if (sysCaptionTitle) sysCaptionTitle.textContent = meta.title;
        if (sysCaptionDesc) sysCaptionDesc.textContent = meta.desc;
      }
    });
  }
})();

/* ============================================================
   CRY STUDIO — Interactividad para Diseño Web & Sistemas
   ============================================================ */
(() => {
  const WA_PHONE = '59169109766';
  const waUrl = (msg) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;

  // Enlaces WhatsApp globales
  document.querySelectorAll('[data-wa]').forEach((el) => {
    el.setAttribute('href', waUrl(el.getAttribute('data-wa')));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  /* ------------------------------------------------------------
     1. DISEÑO WEB — Filtros + Modal de Vista Previa en Vivo
     ------------------------------------------------------------ */
  const webFilterTabs = document.getElementById('webFilterTabs');
  const webProjectGrid = document.getElementById('webProjectGrid');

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

      webProjectGrid.querySelectorAll('.web-card').forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  }

  const previewModal = document.getElementById('webPreviewModal');
  const previewFrame = document.getElementById('webPreviewFrame');
  const previewTitle = document.getElementById('webPreviewTitle');
  const previewDomain = document.getElementById('webPreviewDomain');
  const previewExternal = document.getElementById('webPreviewExternal');
  const previewClose = document.getElementById('webPreviewClose');
  const previewViewport = document.getElementById('webPreviewViewport');
  const deviceToggle = document.getElementById('webDeviceToggle');

  function setDeviceMode(mode) {
    if (!previewViewport || !deviceToggle) return;
    previewViewport.classList.toggle('is-mobile', mode === 'mobile');
    deviceToggle.querySelectorAll('.duration-tab').forEach((btn) => {
      const active = btn.dataset.device === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function openWebPreview(url, title, domain) {
    if (!previewModal || !previewFrame) return;
    if (previewTitle) previewTitle.textContent = title || 'Vista previa';
    if (previewDomain) previewDomain.textContent = domain || url;
    if (previewExternal) previewExternal.href = url;
    setDeviceMode('desktop');
    previewFrame.src = url;
    previewModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeWebPreview() {
    if (!previewModal || !previewFrame) return;
    previewModal.hidden = true;
    previewFrame.src = 'about:blank';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-preview-url]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openWebPreview(
        trigger.dataset.previewUrl,
        trigger.dataset.previewTitle,
        trigger.dataset.previewDomain
      );
    });
  });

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

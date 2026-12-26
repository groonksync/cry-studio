/* ============================================================
   CRY STUDIO — Widget Flotante de WhatsApp con Notificación "1"
   y Cuadro de Mensaje Editable Contextual en los 5 Módulos
   ============================================================ */
(() => {
  const WA_PHONE = '59169109766';
  const path = window.location.pathname.toLowerCase();

  const CONTEXTS = [
    {
      match: (p) => p.includes('invitaciones'),
      label: 'Invitaciones Digitales',
      greeting: '¿Te gustó alguna invitación para XV años, bautizo o boda? Escríbenos y te la personalizamos.',
      defaultMsg: 'Hola CRY Studio, estoy interesado en una invitación digital interactiva. ¿Me brindan información para personalizarla?'
    },
    {
      match: (p) => p.includes('/web') || p.includes('diseno-web'),
      label: 'Diseño Web',
      greeting: '¿Listo para tener tu sitio web profesional desde Bs. 500 pago único? Cuéntanos sobre tu negocio.',
      defaultMsg: 'Hola CRY Studio, estoy interesado en el servicio de diseño y creación de páginas web. ¿Me pueden brindar información?'
    },
    {
      match: (p) => p.includes('google-one') || p.includes('ia-pro'),
      label: 'Google One AI Pro',
      greeting: '¿Quieres activar 5 TB en Google Drive y Gemini Pro directo en tu propio Gmail? Te activamos en minutos.',
      defaultMsg: 'Hola CRY Studio, quiero activar Google One AI Pro (5 TB + Gemini Pro) en Bolivia. ¿Cómo empezamos?'
    },
    {
      match: (p) => p.includes('sistemas'),
      label: 'Desarrollo de Sistemas',
      greeting: '¿Necesitas un sistema web, panel administrativo o automatización a medida para tu empresa?',
      defaultMsg: 'Hola CRY Studio, estoy interesado en desarrollar un sistema web a medida para mi negocio. ¿Podemos coordinar?'
    },
    {
      match: () => true,
      label: 'Edición de Video',
      greeting: '¿Estás interesado en nuestras ediciones de video para Reels, TikTok o inmobiliaria? Escríbenos aquí.',
      defaultMsg: 'Hola CRY Studio, estoy interesado en sus servicios de edición de video profesional. ¿Me pueden enviar información y precios?'
    }
  ];

  const ctx = CONTEXTS.find((c) => c.match(path)) || CONTEXTS[CONTEXTS.length - 1];

  // Auto-centrar la pestaña activa en la barra móvil en los 5 módulos
  const mobileBar = document.querySelector('.mobile-pillar-bar');
  const activeMobilePill = mobileBar ? mobileBar.querySelector('.mobile-pillar-link.is-active') : null;
  if (mobileBar && activeMobilePill) {
    requestAnimationFrame(() => {
      const targetLeft =
        activeMobilePill.offsetLeft - (mobileBar.clientWidth - activeMobilePill.offsetWidth) / 2;
      mobileBar.scrollLeft = Math.max(0, targetLeft);
    });
  }

  // ============================================================
  // SKELETON LOADER GLOBAL DETALLADO (5 MÓDULOS · SALIDA SUAVE ~320MS)
  // ============================================================
  const initCrySkeletons = () => {
    const bootTs = performance.now();
    const MIN_VISIBLE_MS = 320;
    const hosts = document.querySelectorAll('[data-skel-host]');

    hosts.forEach((host) => {
      let done = false;
      const markReady = (immediate = false) => {
        if (done || host.classList.contains('is-skel-ready')) return;
        done = true;
        const elapsed = performance.now() - bootTs;
        const wait = immediate ? 0 : Math.max(0, MIN_VISIBLE_MS - elapsed);
        if (wait <= 12) {
          requestAnimationFrame(() => host.classList.add('is-skel-ready'));
        } else {
          setTimeout(() => host.classList.add('is-skel-ready'), Math.round(wait));
        }
      };

      const mode = host.getAttribute('data-skel-host') || 'media';
      if (mode === 'iframe') {
        const iframe = host.querySelector('iframe');
        if (iframe) {
          iframe.addEventListener('load', () => markReady(true));
        }
        return;
      }

      if (mode === 'dom' || mode === 'page') {
        const targetId = host.getAttribute('data-skel-target');
        const checkReady = () => {
          const el = targetId ? document.getElementById(targetId) : null;
          const domOk = !targetId || Boolean(el && el.children.length > 0);
          const priImgs = Array.from(host.querySelectorAll('img[fetchpriority="high"], img[loading="eager"]')).filter(
            (img) => !img.closest('.cry-skel-layer')
          );
          const imgsOk = priImgs.every((img) => img.complete && img.naturalWidth > 0);
          if (domOk && (imgsOk || priImgs.length === 0)) {
            markReady(false);
            return true;
          }
          return false;
        };

        if (!checkReady()) {
          const mo = new MutationObserver(() => {
            if (checkReady()) mo.disconnect();
          });
          mo.observe(host, { childList: true, subtree: true });
          host.querySelectorAll('img[fetchpriority="high"], img[loading="eager"]').forEach((img) => {
            if (img.closest('.cry-skel-layer')) return;
            img.addEventListener('load', checkReady, { once: true });
            img.addEventListener('error', checkReady, { once: true });
          });
          setTimeout(() => {
            mo.disconnect();
            markReady(false);
          }, 1500);
        }
        return;
      }

      // Modo media: espera a las imágenes reales dentro del host
      const imgs = Array.from(host.querySelectorAll('img')).filter((img) => !img.closest('.cry-skel-layer'));
      if (imgs.length === 0) {
        markReady(false);
        return;
      }

      let pending = 0;
      const doneOne = () => {
        pending -= 1;
        if (pending <= 0) markReady(false);
      };

      imgs.forEach((img) => {
        if (img.complete && img.naturalWidth > 0) return;
        pending += 1;
        img.addEventListener('load', doneOne, { once: true });
        img.addEventListener('error', doneOne, { once: true });
      });

      if (pending === 0) {
        markReady(false);
      } else {
        setTimeout(() => markReady(false), 1600);
      }
    });

    // Reactivar skeleton al abrir o cambiar el iframe del modal de Diseño Web
    const previewFrame = document.getElementById('webPreviewFrame');
    if (previewFrame) {
      const frameHost = previewFrame.closest('[data-skel-host="iframe"]');
      if (frameHost) {
        document.querySelectorAll('[data-preview-project]').forEach((btn) => {
          btn.addEventListener('click', () => {
            frameHost.classList.remove('is-skel-ready');
            setTimeout(() => frameHost.classList.add('is-skel-ready'), 2400);
          });
        });
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCrySkeletons, { once: true });
  } else {
    initCrySkeletons();
  }

  // ============================================================
  // COREOGRAFÍA GLOBAL AL SCROLL (TEXTOS, ÍCONOS, CUADROS Y BOTONES)
  // ============================================================
  const initCryScrollReveal = () => {
    const groups = document.querySelectorAll('[data-cry-reveal]');
    if (!groups.length) return;

    const revealGroup = (g) => {
      if (g.classList.contains('is-cry-in')) return;
      g.classList.add('is-cry-in');
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              revealGroup(en.target);
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
      );
      groups.forEach((g) => {
        const rect = g.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          requestAnimationFrame(() => revealGroup(g));
        } else {
          io.observe(g);
        }
      });
    } else {
      groups.forEach(revealGroup);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCryScrollReveal, { once: true });
  } else {
    initCryScrollReveal();
  }

  const floatBtn = document.querySelector('.cry-wa-float-pill, .wa-float, .g1-wa-float-pill, .sd-wa-float-pill');
  if (!floatBtn) return;

  // Añadir capa interna de destello diagonal (Light Sweep) sin recortar el badge "1"
  if (!floatBtn.querySelector('.wa-sweep')) {
    const sweep = document.createElement('span');
    sweep.className = 'wa-sweep';
    sweep.setAttribute('aria-hidden', 'true');
    floatBtn.insertBefore(sweep, floatBtn.firstChild);
  }

  // Añadir badge de notificación "1"
  if (!floatBtn.querySelector('.wa-float__badge')) {
    const badge = document.createElement('span');
    badge.className = 'wa-float__badge';
    badge.textContent = '1';
    badge.setAttribute('aria-label', '1 mensaje nuevo');
    floatBtn.appendChild(badge);
  }

  // Crear cuadro flotante de mensaje editable
  const box = document.createElement('div');
  box.className = 'cry-wa-box';
  box.id = 'cryWaBox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Enviar mensaje por WhatsApp a CRY Studio');
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `
    <div class="cry-wa-box__head">
      <div class="cry-wa-box__brand">
        <span class="cry-wa-box__avatar">C</span>
        <div>
          <strong>CRY™ Studio</strong>
          <small><i class="cry-wa-box__dot"></i>En línea · ${ctx.label}</small>
        </div>
      </div>
      <button type="button" class="cry-wa-box__close" id="cryWaClose" aria-label="Cerrar ventana">×</button>
    </div>

    <div class="cry-wa-box__body">
      <div class="cry-wa-box__bubble">
        <p>${ctx.greeting}</p>
        <span>Ahora</span>
      </div>

      <label class="cry-wa-box__label" for="cryWaInput">Tu mensaje (puedes editarlo):</label>
      <textarea class="cry-wa-box__input" id="cryWaInput" rows="3"></textarea>
    </div>

    <div class="cry-wa-box__foot">
      <a class="cry-wa-box__send" id="cryWaSend" href="#" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.87-9.92 9.87Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
        <span>Enviar por WhatsApp</span>
      </a>
    </div>
  `;

  document.body.appendChild(box);

  const input = box.querySelector('#cryWaInput');
  const sendLink = box.querySelector('#cryWaSend');
  const closeBtn = box.querySelector('#cryWaClose');
  const badge = floatBtn.querySelector('.wa-float__badge');

  input.value = ctx.defaultMsg;

  const updateSendUrl = () => {
    const text = (input.value || '').trim() || ctx.defaultMsg;
    sendLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
  };
  updateSendUrl();
  input.addEventListener('input', updateSendUrl);

  let isOpen = false;
  const setOpen = (open) => {
    isOpen = open;
    box.classList.toggle('is-open', open);
    box.setAttribute('aria-hidden', String(!open));
    floatBtn.classList.toggle('is-open', open);
    if (open && badge) {
      badge.classList.add('is-read');
      setTimeout(() => input.focus(), 220);
    }
  };

  // Interceptar clic para abrir el cuadro animado en lugar de navegar directo
  floatBtn.addEventListener('click', (e) => {
    e.preventDefault();
    setOpen(!isOpen);
  });

  closeBtn.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) setOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!isOpen) return;
    if (!box.contains(e.target) && !floatBtn.contains(e.target)) {
      setOpen(false);
    }
  });
})();

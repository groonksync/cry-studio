/* ==========================================================================
   MOTOR DE ANIMACIONES — ESTELA PREMIUM
   - Canvas de destellos estelares + rastro de chispas del cursor
   - Reloj analógico de torre en tiempo real
   - Cuenta regresiva 3D Flip-Clock en vivo
   - Observadores de revelado tinta y levitación RSVP
   ========================================================================== */

(function () {
  const CFG = window.INVITACION_CONFIG || {};

  /* ------------------------------------------------------------------------
     1. CANVAS DE DESTELLOS ESTELARES + RASTRO DEL CURSOR
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('destellos');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let dpr = 1;
    let pausaCanvas = false;

    const esMovil = () => window.innerWidth < 641;
    const estrellas = [];
    const chispas = [];

    function redimensionar() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const objetivo = esMovil() ? 18 : 42;
      while (estrellas.length < objetivo) {
        estrellas.push(crearEstrella(true));
      }
      if (estrellas.length > objetivo) {
        estrellas.length = objetivo;
      }
    }

    function crearEstrella(inicial) {
      return {
        x: Math.random() * W,
        y: inicial ? Math.random() * H : H + 12,
        r: 0.9 + Math.random() * 2.1,
        vy: -(0.14 + Math.random() * 0.34),
        vx: (Math.random() - 0.5) * 0.18,
        fase: Math.random() * Math.PI * 2,
        velFase: 0.015 + Math.random() * 0.025,
        cruz: Math.random() > 0.55
      };
    }

    function dibujarEstrella(x, y, r, alpha, cruz) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = '#f1f4f7';
      if (cruz) {
        ctx.beginPath();
        ctx.moveTo(x, y - r * 2.6);
        ctx.quadraticCurveTo(x, y, x + r * 2.6, y);
        ctx.quadraticCurveTo(x, y, x, y + r * 2.6);
        ctx.quadraticCurveTo(x, y, x - r * 2.6, y);
        ctx.quadraticCurveTo(x, y, x, y - r * 2.6);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    let ultimoRastro = 0;
    window.addEventListener('pointermove', (e) => {
      if (esMovil()) return;
      const ahora = performance.now();
      if (ahora - ultimoRastro < 48) return;
      ultimoRastro = ahora;
      if (chispas.length > 26) return;
      chispas.push({
        x: e.clientX + (Math.random() - 0.5) * 8,
        y: e.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.65,
        vy: -0.35 - Math.random() * 0.5,
        r: 1.1 + Math.random() * 1.5,
        vida: 1
      });
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      pausaCanvas = document.hidden;
    });

    function animarCanvas() {
      requestAnimationFrame(animarCanvas);
      if (pausaCanvas) return;

      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < estrellas.length; i++) {
        const s = estrellas[i];
        s.x += s.vx;
        s.y += s.vy;
        s.fase += s.velFase;
        if (s.y < -14) {
          estrellas[i] = crearEstrella(false);
          continue;
        }
        if (s.x < -12) s.x = W + 12;
        if (s.x > W + 12) s.x = -12;
        const alpha = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(s.fase));
        dibujarEstrella(s.x, s.y, s.r, alpha, s.cruz);
      }

      for (let i = chispas.length - 1; i >= 0; i--) {
        const c = chispas[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vida -= 0.028;
        if (c.vida <= 0) {
          chispas.splice(i, 1);
          continue;
        }
        dibujarEstrella(c.x, c.y, c.r * c.vida, c.vida * 0.85, true);
      }
    }

    redimensionar();
    window.addEventListener('resize', redimensionar);
    requestAnimationFrame(animarCanvas);
  }

  /* ------------------------------------------------------------------------
     2. RELOJ ANALÓGICO DE LA TORRE (#relojTorre)
     ------------------------------------------------------------------------ */
  const relojTorre = document.getElementById('relojTorre');
  function actualizarRelojTorre() {
    if (!relojTorre) return;
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;

    relojTorre.style.setProperty('--reloj-s', `${(s * 6).toFixed(2)}deg`);
    relojTorre.style.setProperty('--reloj-m', `${(m * 6).toFixed(2)}deg`);
    relojTorre.style.setProperty('--reloj-h', `${(h * 30).toFixed(2)}deg`);
  }
  actualizarRelojTorre();
  setInterval(actualizarRelojTorre, 250);

  /* ------------------------------------------------------------------------
     3. CUENTA REGRESIVA FLIP-CLOCK 3D (#flipGrid)
     ------------------------------------------------------------------------ */
  const flipGrid = document.getElementById('flipGrid');
  if (flipGrid) {
    const fechaCfg = CFG.fecha || {};
    let objetivoMs = Date.parse(fechaCfg.isoEvento || '2026-12-21T17:00:00-06:00');
    const ahoraInit = Date.now();
    if ((!objetivoMs || objetivoMs <= ahoraInit) && fechaCfg.demoCuentaRegresivaActiva !== false) {
      const diasFuturos = Number(fechaCfg.diasDemoFuturos) || 42;
      objetivoMs = ahoraInit + diasFuturos * 86400000 + 5 * 3600000 + 27 * 60000 + 34000;
    }

    const bloques = {
      d: Array.from(flipGrid.querySelectorAll('[data-unit="d"] .flip')),
      h: Array.from(flipGrid.querySelectorAll('[data-unit="h"] .flip')),
      m: Array.from(flipGrid.querySelectorAll('[data-unit="m"] .flip')),
      s: Array.from(flipGrid.querySelectorAll('[data-unit="s"] .flip'))
    };

    const previos = { d: '', h: '', m: '', s: '' };

    function pintarUnidad(clave, cadena) {
      const cartas = bloques[clave];
      const anterior = previos[clave];
      cartas.forEach((carta, idx) => {
        const ch = cadena[idx] || '0';
        const span = carta.querySelector('.flip__num');
        if (anterior && anterior[idx] !== ch) {
          carta.classList.remove('cambiando');
          void carta.offsetWidth;
          carta.classList.add('cambiando');
        }
        if (span) span.textContent = ch;
      });
      previos[clave] = cadena;
    }

    function actualizarCuenta() {
      const diff = Math.max(0, Math.floor((objetivoMs - Date.now()) / 1000));
      const d = Math.min(999, Math.floor(diff / 86400));
      const h = Math.floor((diff % 86400) / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;

      pintarUnidad('d', String(d).padStart(3, '0'));
      pintarUnidad('h', String(h).padStart(2, '0'));
      pintarUnidad('m', String(m).padStart(2, '0'));
      pintarUnidad('s', String(s).padStart(2, '0'));
    }

    actualizarCuenta();
    setInterval(actualizarCuenta, 1000);
  }

  /* ------------------------------------------------------------------------
     4. OBSERVADORES DE SCROLL: REVELADO TINTA + LEVITACIÓN RSVP
     ------------------------------------------------------------------------ */
  const introConfirmar = document.getElementById('confirmarIntro');
  const cardConfirmar = document.getElementById('paseConfirmar');

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target === cardConfirmar) {
            setTimeout(() => cardConfirmar.classList.add('flotando'), 650);
          }
        }
      });
    }, { threshold: 0.22 });

    if (introConfirmar) obs.observe(introConfirmar);
    if (cardConfirmar) obs.observe(cardConfirmar);
  } else {
    if (introConfirmar) introConfirmar.classList.add('visible');
    if (cardConfirmar) cardConfirmar.classList.add('visible', 'flotando');
  }
})();

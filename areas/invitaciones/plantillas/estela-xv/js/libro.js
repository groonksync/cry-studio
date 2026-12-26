/* ==========================================================================
   MOTOR DEL LIBRO 3D — ESTELA PREMIUM
   Soporta:
   - Escritorio (>= 641px): Pliego abierto a doble página (380x620 x 2 escalado)
   - Móvil (< 641px): Página única centrada y escalada al viewport (html.libro-una)
   - Apertura de tapa 3D (1.7s), giro de hojas con z-index dinámico
   - Navegación por clic, botones, teclado, arrastre táctil/mouse,
     scroll vertical sincronizado y auto-avance de 7s con anillo SVG
   ========================================================================== */

(function () {
  const CFG = window.INVITACION_CONFIG || {};
  const AUTO_MS = (CFG.libro && CFG.libro.autoAvanceMs) || 7000;

  const html = document.documentElement;
  const pista = document.getElementById('libroPista');
  const libro = document.getElementById('libro');
  const plano = document.getElementById('libroPlano');
  const tapa = document.getElementById('libroTapa');
  const hojas = Array.from(document.querySelectorAll('.hoja'));
  const paginas = Array.from(document.querySelectorAll('.pagina'));
  const mando = document.getElementById('libroMando');
  const contador = document.getElementById('libroContador');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnAuto = document.getElementById('btnAuto');
  const iconoAuto = document.getElementById('iconoAuto');

  const PL_W = 380;
  const PL_H = 620;
  const TOTAL_HOJAS = hojas.length; // 10 hojas (0=tapa, 1..8 internas, 9=pág 17)
  const TOTAL_PAGS = 17;

  // Estado del libro:
  // En modo doble: step = 0 (cerrado), 1 (guarda + pág 1), 2 (pág 2-3), ..., 9 (pág 16-17)
  // En modo móvil (1 página): step = 0 (cerrado), 1..17 (pág 1..17)
  let esMovil = false;
  let pasoActual = 0;
  let abierto = false;
  let autoActivo = false;
  let autoTimer = null;
  let bloqueadoScrollSync = false;
  let scrollSyncTimeout = null;

  const ICO_PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="8 5 19 12 8 19 8 5"/></svg>';
  const ICO_PAUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="9" y1="6" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="18"/></svg>';
  const ICO_REPEAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>';

  function maxPaso() {
    return esMovil ? TOTAL_PAGS : 9;
  }

  function calcularLayout(sinAnimacion) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const nuevoMovil = vw < 641 || vh < 481;

    if (nuevoMovil !== esMovil) {
      // Convertir el paso actual al cambiar de breakpoint
      if (abierto) {
        if (nuevoMovil) {
          pasoActual = pasoActual <= 1 ? 1 : Math.min(TOTAL_PAGS, (pasoActual - 1) * 2);
        } else {
          pasoActual = pasoActual <= 1 ? 1 : Math.min(9, Math.floor(pasoActual / 2) + 1);
        }
      }
      esMovil = nuevoMovil;
    }

    html.classList.toggle('libro-una', esMovil);
    libro.classList.toggle('plano--doble', !esMovil);

    if (sinAnimacion) libro.classList.add('sin-transicion');

    const padX = esMovil ? 18 : 56;
    const padTop = esMovil ? 54 : 36;
    const padBot = esMovil ? 84 : 74;
    const dispW = Math.max(240, vw - padX * 2);
    const dispH = Math.max(360, vh - padTop - padBot);

    let escala;
    let x;
    let y;

    if (esMovil) {
      escala = Math.min(dispW / PL_W, dispH / PL_H);
      const anchoReal = PL_W * escala;
      const altoReal = PL_H * escala;
      x = (vw - anchoReal) / 2;
      y = padTop + (dispH - altoReal) / 2;
    } else {
      const anchoObj = PL_W * 2;
      escala = Math.min(dispW / anchoObj, dispH / PL_H, 1.14);
      const altoReal = PL_H * escala;
      y = padTop + (dispH - altoReal) / 2;
      // Cerrado: centrado como una sola tapa; abierto: lomo exactamente en vw/2
      x = abierto ? vw / 2 : (vw - PL_W * escala) / 2;
    }

    plano.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${escala.toFixed(5)})`;

    // Altura de la pista de scroll vinculada al libro cuando ya se abrió
    if (abierto) {
      const pasosScroll = maxPaso();
      const pxPorPaso = esMovil ? 320 : 560;
      pista.style.height = `${vh + pasosScroll * pxPorPaso}px`;
    } else {
      pista.style.height = `${vh}px`;
    }

    if (sinAnimacion) {
      void plano.offsetWidth;
      libro.classList.remove('sin-transicion');
    }
  }

  function aplicarHojas() {
    if (!esMovil) {
      // MODO DOBLE PLIEGO 3D REAL
      hojas.forEach((h, idx) => {
        h.style.display = '';
        const volteada = idx < pasoActual;
        h.classList.toggle('volteada', volteada);
        // Apilamiento realista: páginas sin voltear encima a la derecha; volteadas encima a la izquierda
        const z = volteada ? (10 + idx) : (40 - idx);
        h.style.zIndex = String(z);
        h.style.pointerEvents = (idx === pasoActual || idx === pasoActual - 1) ? 'auto' : 'none';
      });
    } else {
      // MODO MÓVIL: página única nítida con giro limpio
      hojas.forEach((h, idx) => {
        if (idx === 0) {
          h.style.display = '';
          h.classList.toggle('volteada', abierto);
          h.style.zIndex = abierto ? '2' : '50';
          h.style.pointerEvents = abierto ? 'none' : 'auto';
          return;
        }
        // En móvil mostramos cada cara individualmente como una hoja frontal nítida
        const pagFrente = idx * 2 - 1;
        const pagDorso = idx * 2;
        const esFrente = pasoActual === pagFrente;
        const esDorso = pasoActual === pagDorso;

        h.classList.remove('volteada');
        if (!abierto) {
          h.style.display = idx === 1 ? '' : 'none';
          h.style.zIndex = '10';
          return;
        }

        if (esFrente || esDorso) {
          h.style.display = '';
          h.style.zIndex = '30';
          h.style.pointerEvents = 'auto';
          const caraF = h.querySelector('.hoja__cara--frente');
          const caraD = h.querySelector('.hoja__cara--dorso');
          if (caraF) {
            caraF.style.display = esFrente ? '' : 'none';
            caraF.style.transform = 'none';
          }
          if (caraD) {
            caraD.style.display = esDorso ? '' : 'none';
            caraD.style.transform = 'none';
          }
        } else {
          h.style.display = 'none';
          h.style.pointerEvents = 'none';
        }
      });
    }

    // Restaurar transformaciones de caras al regresar a escritorio
    if (!esMovil) {
      hojas.forEach((h) => {
        const caraF = h.querySelector('.hoja__cara--frente');
        const caraD = h.querySelector('.hoja__cara--dorso');
        if (caraF) {
          caraF.style.display = '';
          caraF.style.transform = '';
        }
        if (caraD) {
          caraD.style.display = '';
          caraD.style.transform = '';
        }
      });
    }

    actualizarUI();
    activarHooksDePagina();
  }

  function paginasVisibles() {
    if (!abierto || pasoActual === 0) return [];
    if (esMovil) return [pasoActual];
    if (pasoActual === 1) return [1];
    const izq = (pasoActual - 1) * 2;
    const der = Math.min(TOTAL_PAGS, izq + 1);
    return izq === der ? [izq] : [izq, der];
  }

  function actualizarUI() {
    libro.classList.toggle('abierto', abierto);
    mando.classList.toggle('visible', abierto);
    contador.classList.toggle('visible', abierto);

    const visibles = paginasVisibles();
    if (visibles.length === 1) {
      contador.textContent = `${visibles[0]} / ${TOTAL_PAGS}`;
    } else if (visibles.length === 2) {
      contador.textContent = `${visibles[0]}-${visibles[1]} / ${TOTAL_PAGS}`;
    } else {
      contador.textContent = `1 / ${TOTAL_PAGS}`;
    }

    btnPrev.disabled = !abierto || pasoActual <= 1;
    btnNext.disabled = !abierto || pasoActual >= maxPaso();

    const enFinal = abierto && pasoActual >= maxPaso();
    if (enFinal) {
      detenerAuto();
      iconoAuto.innerHTML = ICO_REPEAT;
      btnAuto.setAttribute('aria-label', 'Volver al inicio del libro');
    } else {
      iconoAuto.innerHTML = autoActivo ? ICO_PAUSE : ICO_PLAY;
      btnAuto.setAttribute('aria-label', autoActivo ? 'Pausar avance automático' : 'Activar avance automático');
    }
  }

  function activarHooksDePagina() {
    const visibles = paginasVisibles();
    paginas.forEach((p) => {
      const num = Number(p.dataset.pag);
      const activa = visibles.includes(num);
      p.classList.toggle('activa', activa);

      // Disparar animación de pluma escribiendo el itinerario en página 12
      if (num === 12) {
        const prog = document.getElementById('programaLista');
        if (prog) {
          if (activa) {
            prog.classList.remove('escribiendo');
            void prog.offsetWidth;
            prog.classList.add('escribiendo');
          } else {
            prog.classList.remove('escribiendo');
          }
        }
      }
    });
  }

  function reiniciarAnillo() {
    btnAuto.style.setProperty('--auto-ms', `${AUTO_MS}ms`);
    btnAuto.classList.remove('auto-activo');
    void btnAuto.offsetWidth;
    if (autoActivo && pasoActual < maxPaso()) {
      btnAuto.classList.add('auto-activo');
    }
  }

  function iniciarAuto() {
    if (pasoActual >= maxPaso()) return;
    autoActivo = true;
    clearTimeout(autoTimer);
    actualizarUI();
    reiniciarAnillo();
    autoTimer = setTimeout(() => {
      if (!autoActivo) return;
      if (pasoActual < maxPaso()) {
        irAPaso(pasoActual + 1, { desdeAuto: true });
      } else {
        detenerAuto();
      }
    }, AUTO_MS);
  }

  function detenerAuto() {
    autoActivo = false;
    clearTimeout(autoTimer);
    btnAuto.classList.remove('auto-activo');
    if (pasoActual < maxPaso()) {
      iconoAuto.innerHTML = ICO_PLAY;
    }
  }

  function sincronizarScrollConPaso() {
    if (!abierto) return;
    bloqueadoScrollSync = true;
    clearTimeout(scrollSyncTimeout);
    const totalScrollable = Math.max(1, pista.offsetHeight - window.innerHeight);
    const frac = (pasoActual - 1) / Math.max(1, maxPaso() - 1);
    const targetY = Math.round(pista.offsetTop + frac * totalScrollable * 0.94);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    scrollSyncTimeout = setTimeout(() => {
      bloqueadoScrollSync = false;
    }, 650);
  }

  function irAPaso(nuevoPaso, opciones = {}) {
    const limitado = Math.max(1, Math.min(maxPaso(), nuevoPaso));
    if (!abierto) {
      abrirLibro();
      return;
    }
    if (limitado === pasoActual && !opciones.forzar) return;

    pasoActual = limitado;
    aplicarHojas();

    if (!opciones.desdeScroll) {
      sincronizarScrollConPaso();
    }

    if (opciones.desdeAuto) {
      if (pasoActual < maxPaso()) {
        iniciarAuto();
      } else {
        detenerAuto();
      }
    } else if (autoActivo) {
      // Si el usuario navegó manualmente, reinicia el reloj del auto-avance
      iniciarAuto();
    }
  }

  function abrirLibro() {
    if (abierto) return;
    abierto = true;
    pasoActual = 1;
    calcularLayout(false);
    aplicarHojas();

    // Notificar al módulo de interacciones para arrancar música
    window.dispatchEvent(new CustomEvent('libro:abierto'));

    // Iniciar auto-avance tras la apertura de la tapa (1.7s)
    setTimeout(() => {
      if (abierto && pasoActual < maxPaso()) {
        iniciarAuto();
      }
    }, 1500);
  }

  // Eventos de apertura de tapa
  tapa.addEventListener('click', abrirLibro);
  tapa.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      abrirLibro();
    }
  });

  // Botones de control inferior
  btnPrev.addEventListener('click', () => irAPaso(pasoActual - 1));
  btnNext.addEventListener('click', () => irAPaso(pasoActual + 1));
  btnAuto.addEventListener('click', () => {
    if (pasoActual >= maxPaso()) {
      irAPaso(1);
      iniciarAuto();
      return;
    }
    if (autoActivo) detenerAuto();
    else iniciarAuto();
  });

  // Teclado global (cuando no se está escribiendo en un campo)
  window.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
    if (document.querySelector('dialog[open]')) return;

    if (e.key === 'ArrowRight') {
      if (!abierto) abrirLibro();
      else irAPaso(pasoActual + 1);
    } else if (e.key === 'ArrowLeft' && abierto) {
      irAPaso(pasoActual - 1);
    }
  });

  // Arrastre horizontal táctil y con ratón para pasar páginas
  let dragStartX = 0;
  let dragStartY = 0;
  let arrastrando = false;

  libro.addEventListener('pointerdown', (e) => {
    if (!abierto) return;
    if (e.target.closest('button, a, textarea, input, select')) return;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    arrastrando = true;
  });

  libro.addEventListener('pointerup', (e) => {
    if (!arrastrando) return;
    arrastrando = false;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) irAPaso(pasoActual + 1);
      else irAPaso(pasoActual - 1);
    }
  });

  libro.addEventListener('pointercancel', () => {
    arrastrando = false;
  });

  // Pausar auto-avance si el usuario enfoca el buzón de deseos
  const mensajeInput = document.getElementById('mensajeInput');
  if (mensajeInput) {
    mensajeInput.addEventListener('focus', detenerAuto);
  }

  // Sincronización con scroll vertical en la pista del libro
  let scrollRaf = null;
  window.addEventListener('scroll', () => {
    if (!abierto || bloqueadoScrollSync) return;
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      const top = window.scrollY - pista.offsetTop;
      const maxScroll = Math.max(1, pista.offsetHeight - window.innerHeight);

      // Mostrar/ocultar controles flotantes del libro cuando se baja hacia #confirmar
      const enLibro = top < maxScroll + 160;
      mando.classList.toggle('visible', abierto && enLibro);
      contador.classList.toggle('visible', abierto && enLibro);

      if (top < 0 || top > maxScroll) return;
      const ratio = Math.max(0, Math.min(1, top / maxScroll));
      const pasoObjetivo = 1 + Math.round(ratio * (maxPaso() - 1));
      if (pasoObjetivo !== pasoActual) {
        pasoActual = pasoObjetivo;
        aplicarHojas();
        if (autoActivo) reiniciarAnillo();
      }
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    calcularLayout(true);
    aplicarHojas();
  });

  // Exponer API mínima para otros módulos
  window.LIBRO_API = {
    abrir: abrirLibro,
    irAPaso,
    detenerAuto,
    iniciarAuto
  };

  // Inicialización
  calcularLayout(true);
  aplicarHojas();
})();

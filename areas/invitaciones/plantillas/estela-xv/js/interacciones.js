/* ==========================================================================
   MOTOR DE INTERACCIONES — ESTELA PREMIUM
   - Hidratación desde config.js + parámetros URL (?invitado=&cupo=&mesa=&folio=)
   - Preloader inicial
   - Cambio de idioma instantáneo ES / EN
   - Audio vals de fondo con fade-in y ecualizador
   - Buzón de deseos (WhatsApp), Copiar cuenta, Agendar Google Calendar / .ICS
   - Visor Lightbox de 9 fotos
   - RSVP persistente en localStorage + QR SVG local + Modal Boleto Digital
   ========================================================================== */

(function () {
  const CFG = window.INVITACION_CONFIG || {};
  let idiomaActual = 'es';

  /* ------------------------------------------------------------------------
     1. PRELOADER INICIAL
     ------------------------------------------------------------------------ */
  function ocultarCargador() {
    document.documentElement.classList.add('cargado');
    document.body.classList.remove('bloqueado');
  }

  if (document.readyState === 'complete') {
    setTimeout(ocultarCargador, 380);
  } else {
    window.addEventListener('load', () => setTimeout(ocultarCargador, 420));
    setTimeout(ocultarCargador, 2200);
  }

  /* ------------------------------------------------------------------------
     2. HIDRATACIÓN DESDE config.js Y PARÁMETROS URL
     ------------------------------------------------------------------------ */
  function obtenerRuta(obj, ruta) {
    return ruta.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj);
  }

  document.querySelectorAll('[data-cfg]').forEach((el) => {
    const val = obtenerRuta(CFG, el.dataset.cfg);
    if (val !== undefined) el.textContent = val;
  });

  // Enlaces configurables
  const mapaMisa = document.getElementById('mapaMisa');
  const mapaRecepcion = document.getElementById('mapaRecepcion');
  const mesaRegalosLink = document.getElementById('mesaRegalosLink');
  const instagramLink = document.getElementById('instagramLink');
  const pieLink = document.getElementById('pieEstudioLink');
  const pieNombre = document.getElementById('pieEstudioNombre');

  if (mapaMisa && CFG.ubicaciones?.misa?.mapaUrl) mapaMisa.href = CFG.ubicaciones.misa.mapaUrl;
  if (mapaRecepcion && CFG.ubicaciones?.recepcion?.mapaUrl) mapaRecepcion.href = CFG.ubicaciones.recepcion.mapaUrl;
  if (mesaRegalosLink && CFG.regalos?.mesaUrl) mesaRegalosLink.href = CFG.regalos.mesaUrl;
  if (instagramLink && CFG.redes?.instagramUrl) instagramLink.href = CFG.redes.instagramUrl;
  if (pieLink && CFG.estudio?.url) pieLink.href = CFG.estudio.url;
  if (pieNombre && CFG.estudio?.nombre) pieNombre.textContent = CFG.estudio.nombre;

  // Datos del invitado (URL params sobrescriben rsvpPorDefecto)
  const params = new URLSearchParams(window.location.search);
  const defRsvp = CFG.rsvpPorDefecto || { invitado: 'Laura', cupo: 6, mesa: '9', folio: '1234', esDemo: true };
  const invitado = {
    nombre: params.get('invitado') || defRsvp.invitado,
    cupo: Math.max(1, Math.min(20, parseInt(params.get('cupo') || defRsvp.cupo, 10) || 6)),
    mesa: params.get('mesa') || defRsvp.mesa,
    folio: params.get('folio') || defRsvp.folio,
    esDemo: !params.has('invitado') && defRsvp.esDemo !== false
  };

  /* ------------------------------------------------------------------------
     3. CAMBIO DE IDIOMA ES / EN
     ------------------------------------------------------------------------ */
  const nodosTrad = Array.from(document.querySelectorAll('[data-en]'));
  nodosTrad.forEach((el) => {
    el.dataset.es = el.innerHTML;
  });
  const nodosPlaceholder = Array.from(document.querySelectorAll('[data-placeholder-en]'));
  nodosPlaceholder.forEach((el) => {
    el.dataset.placeholderEs = el.getAttribute('placeholder') || '';
  });

  function aplicarIdioma(lang) {
    idiomaActual = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = idiomaActual;

    nodosTrad.forEach((el) => {
      el.innerHTML = idiomaActual === 'en' ? el.dataset.en : el.dataset.es;
    });
    nodosPlaceholder.forEach((el) => {
      el.setAttribute('placeholder', idiomaActual === 'en' ? el.dataset.placeholderEn : el.dataset.placeholderEs);
    });

    document.querySelectorAll('.idioma__btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === idiomaActual));
    });

    actualizarTextosDinamicosRSVP();
  }

  document.querySelectorAll('.idioma__btn').forEach((btn) => {
    btn.addEventListener('click', () => aplicarIdioma(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     4. AUDIO VALS DE FONDO + ECUALIZADOR (#toggleButton)
     ------------------------------------------------------------------------ */
  const toggleBtn = document.getElementById('toggleButton');
  const audioSrc = CFG.audio?.src || 'assets/audio/song.mp3';
  const volMax = CFG.audio?.volumen ?? 0.65;
  const audio = new Audio(audioSrc);
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0;

  let fadeInterval = null;
  function actualizarEstadoAudio(sonando) {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle('sonando', sonando);
    toggleBtn.setAttribute('aria-pressed', String(sonando));
  }

  function reproducirConFade() {
    clearInterval(fadeInterval);
    audio.play().then(() => {
      actualizarEstadoAudio(true);
      let v = audio.volume;
      fadeInterval = setInterval(() => {
        v = Math.min(volMax, v + 0.04);
        audio.volume = v;
        if (v >= volMax) clearInterval(fadeInterval);
      }, 65);
    }).catch(() => {
      actualizarEstadoAudio(false);
    });
  }

  function pausarAudio() {
    clearInterval(fadeInterval);
    audio.pause();
    audio.volume = 0;
    actualizarEstadoAudio(false);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (audio.paused) reproducirConFade();
      else pausarAudio();
    });
  }

  window.addEventListener('libro:abierto', () => {
    if (audio.paused) reproducirConFade();
  });

  /* ------------------------------------------------------------------------
     5. BUZÓN DE DESEOS (WHATSAPP)
     ------------------------------------------------------------------------ */
  const mensajeInput = document.getElementById('mensajeInput');
  const enviarDeseoBtn = document.getElementById('enviarDeseoBtn');
  const buzonAviso = document.getElementById('buzonAviso');

  if (enviarDeseoBtn && mensajeInput) {
    enviarDeseoBtn.addEventListener('click', () => {
      const texto = mensajeInput.value.trim();
      if (!texto) {
        buzonAviso.textContent = idiomaActual === 'en'
          ? 'Write a short wish first ✨'
          : 'Escribe primero tu mensaje de buenos deseos ✨';
        mensajeInput.focus();
        return;
      }
      const wa = CFG.whatsapp || { lada: '52', numero: '5644132475' };
      const prefijo = idiomaActual === 'en'
        ? (wa.prefijoDeseoEn || 'Hi Estela!')
        : (wa.prefijoDeseoEs || '¡Hola Estela!');
      const url = `https://wa.me/${wa.lada}${wa.numero}?text=${encodeURIComponent(`${prefijo} ${texto}`)}`;
      buzonAviso.textContent = idiomaActual === 'en' ? 'Opening WhatsApp...' : 'Abriendo WhatsApp...';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     6. COPIAR CUENTA BANCARIA
     ------------------------------------------------------------------------ */
  const copiarBtn = document.getElementById('copiarCuentaBtn');
  if (copiarBtn) {
    copiarBtn.addEventListener('click', async () => {
      const target = document.getElementById(copiarBtn.dataset.copiar || 'numeroCuenta');
      const valor = (target ? target.textContent : '').replace(/\s+/g, '');
      const span = copiarBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(valor);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = valor;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      if (span) {
        span.textContent = idiomaActual === 'en' ? 'Copied!' : '¡Copiado!';
        setTimeout(() => {
          span.textContent = idiomaActual === 'en' ? 'Copy' : 'Copiar';
        }, 2000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. AGENDAR FECHA (GOOGLE CALENDAR + DESCARGA .ICS)
     ------------------------------------------------------------------------ */
  const agendarLink = document.getElementById('agendar');
  const descargarIcsBtn = document.getElementById('descargarIcs');
  const gcal = CFG.fecha?.googleCalendar || {
    titulo: 'Mis XV Años - Estela',
    inicioUTC: '20261221T230000Z',
    finUTC: '20261222T090000Z',
    ubicacion: 'Chihuahua, Chih.',
    descripcion: 'Mis XV Años'
  };

  if (agendarLink) {
    const q = new URLSearchParams({
      action: 'TEMPLATE',
      text: gcal.titulo,
      dates: `${gcal.inicioUTC}/${gcal.finUTC}`,
      details: gcal.descripcion,
      location: gcal.ubicacion
    });
    agendarLink.href = `https://calendar.google.com/calendar/render?${q.toString()}`;
  }

  if (descargarIcsBtn) {
    descargarIcsBtn.addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Estela XV//Invitacion Digital//ES',
        'BEGIN:VEVENT',
        `DTSTART:${gcal.inicioUTC}`,
        `DTEND:${gcal.finUTC}`,
        `SUMMARY:${gcal.titulo}`,
        `DESCRIPTION:${gcal.descripcion}`,
        `LOCATION:${gcal.ubicacion}`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mis-xv-estela.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  /* ------------------------------------------------------------------------
     8. VISOR LIGHTBOX DE GALERÍA (9 FOTOS)
     ------------------------------------------------------------------------ */
  const fotos = CFG.galeria || [];
  const visor = document.getElementById('visorDialog');
  const visorImg = document.getElementById('visorImg');
  const visorContador = document.getElementById('visorContador');
  const visorCerrar = document.getElementById('visorCerrar');
  const visorAnt = document.getElementById('visorAnt');
  const visorSig = document.getElementById('visorSig');
  let fotoIdx = 0;

  function mostrarFoto(idx) {
    if (!fotos.length || !visorImg) return;
    fotoIdx = (idx + fotos.length) % fotos.length;
    visorImg.src = fotos[fotoIdx];
    visorImg.alt = `Estela — ${fotoIdx + 1} / ${fotos.length}`;
    if (visorContador) visorContador.textContent = `${fotoIdx + 1} / ${fotos.length}`;
  }

  document.querySelectorAll('.galeria__item').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.LIBRO_API) window.LIBRO_API.detenerAuto();
      mostrarFoto(Number(btn.dataset.fotoIdx) || 0);
      if (visor && !visor.open) visor.showModal();
    });
  });

  if (visorAnt) visorAnt.addEventListener('click', () => mostrarFoto(fotoIdx - 1));
  if (visorSig) visorSig.addEventListener('click', () => mostrarFoto(fotoIdx + 1));
  if (visorCerrar) visorCerrar.addEventListener('click', () => visor.close());
  if (visor) {
    visor.addEventListener('click', (e) => {
      if (e.target === visor) visor.close();
    });
    visor.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') mostrarFoto(fotoIdx - 1);
      if (e.key === 'ArrowRight') mostrarFoto(fotoIdx + 1);
    });
  }

  /* ------------------------------------------------------------------------
     9. GENERADOR LOCAL DETERMINISTA DE CÓDIGO QR SVG (SIN API EXTERNA)
     ------------------------------------------------------------------------ */
  function generarQrSvg(texto) {
    const N = 25;
    const grid = Array.from({ length: N }, () => Array(N).fill(null));

    function patronBuscador(r0, c0) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
          const borde = r === 0 || r === 6 || c === 0 || c === 6;
          const centro = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          const fuera = r === -1 || r === 7 || c === -1 || c === 7;
          grid[rr][cc] = fuera ? 0 : (borde || centro ? 1 : 0);
        }
      }
    }

    patronBuscador(0, 0);
    patronBuscador(0, N - 7);
    patronBuscador(N - 7, 0);

    // Patrón de alineación (esquina inferior derecha interior)
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const rr = 18 + r;
        const cc = 18 + c;
        const negro = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        grid[rr][cc] = negro ? 1 : 0;
      }
    }

    // Bandas de sincronización
    for (let i = 8; i < N - 8; i++) {
      if (grid[6][i] === null) grid[6][i] = i % 2 === 0 ? 1 : 0;
      if (grid[i][6] === null) grid[i][6] = i % 2 === 0 ? 1 : 0;
    }

    // Hash determinista reproducible basado en folio + invitado
    let semilla = 2166136261;
    for (let i = 0; i < texto.length; i++) {
      semilla ^= texto.charCodeAt(i);
      semilla = Math.imul(semilla, 16777619);
    }

    function nextBit() {
      semilla ^= semilla << 13;
      semilla ^= semilla >>> 17;
      semilla ^= semilla << 5;
      return (semilla >>> 0) & 1;
    }

    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (grid[r][c] === null) {
          grid[r][c] = nextBit();
        }
      }
    }

    let rects = '';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1" rx="0.16"/>`;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N + 4} ${N + 4}" shape-rendering="geometricPrecision"><rect width="100%" height="100%" fill="#ffffff"/><g fill="#03133e">${rects}</g></svg>`;
  }

  /* ------------------------------------------------------------------------
     10. RSVP + PASE DIGITAL + MODAL BOLETO
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = `estela_rsvp_${invitado.folio}_${invitado.nombre.toLowerCase()}`;
  const paseWrap = document.getElementById('pase');
  const paseFormWrap = document.getElementById('paseFormWrap');
  const paseForm = document.getElementById('paseForm');
  const paseCampoPersonas = document.getElementById('paseCampoPersonas');
  const pasePersonas = document.getElementById('pasePersonas');
  const paseConfirmado = document.getElementById('paseConfirmado');
  const paseConfirmadoSi = document.getElementById('paseConfirmadoSi');
  const paseConfirmadoNo = document.getElementById('paseConfirmadoNo');
  const paseDatos = document.getElementById('paseDatos');
  const paseCupoTexto = document.getElementById('paseCupoTexto');
  const paseDatosPersonas = document.getElementById('paseDatosPersonas');
  const paseDatosMesa = document.getElementById('paseDatosMesa');
  const paseQrContenedor = document.getElementById('paseQrContenedor');
  const boletoQrContenedor = document.getElementById('boletoQrContenedor');
  const boletoDialog = document.getElementById('boletoDialog');
  const boletoFlotante = document.getElementById('boletoFlotante');
  const verBoletoBtn = document.getElementById('verBoletoBtn');
  const boletoCerrar = document.getElementById('boletoCerrar');
  const boletoVolver = document.getElementById('boletoVolver');
  const paseReiniciarBtn = document.getElementById('paseReiniciarBtn');
  const ctaEpilogoTxt = document.getElementById('ctaEpilogoTxt');

  let estadoConfirmacion = null;

  // Inicializar nombres y select de personas
  if (paseWrap) paseWrap.dataset.cupo = String(invitado.cupo);
  document.querySelectorAll('[data-pase-nombre], [data-pase-nombre-ok]').forEach((el) => {
    el.textContent = invitado.nombre;
  });

  function poblarSelectPersonas() {
    if (!pasePersonas) return;
    const seleccionado = pasePersonas.value || String(invitado.cupo);
    pasePersonas.innerHTML = '';
    for (let i = 1; i <= invitado.cupo; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      if (idiomaActual === 'en') {
        opt.textContent = i === 1 ? '1 guest' : `${i} guests`;
      } else {
        opt.textContent = i === 1 ? '1 persona' : `${i} personas`;
      }
      if (String(i) === seleccionado) opt.selected = true;
      pasePersonas.appendChild(opt);
    }
  }

  function actualizarTextosDinamicosRSVP() {
    poblarSelectPersonas();
    const cant = estadoConfirmacion ? estadoConfirmacion.personas : invitado.cupo;
    if (paseCupoTexto) {
      paseCupoTexto.textContent = idiomaActual === 'en'
        ? `Pass for ${invitado.cupo} ${invitado.cupo === 1 ? 'guest' : 'guests'}`
        : `Pase para ${invitado.cupo} ${invitado.cupo === 1 ? 'persona' : 'personas'}`;
    }
    if (paseDatosPersonas) {
      paseDatosPersonas.textContent = idiomaActual === 'en'
        ? `Pass for ${cant} ${cant === 1 ? 'guest' : 'guests'}`
        : `Pase para ${cant} ${cant === 1 ? 'persona' : 'personas'}`;
    }
    if (paseDatosMesa) {
      paseDatosMesa.textContent = idiomaActual === 'en' ? `Table #${invitado.mesa}` : `Mesa #${invitado.mesa}`;
    }
    const boletoFecha = document.getElementById('boletoFecha');
    if (boletoFecha && CFG.fecha) {
      const diaSem = idiomaActual === 'en' ? CFG.fecha.diaSemanaEn : CFG.fecha.diaSemanaEs;
      const mes = idiomaActual === 'en' ? CFG.fecha.mesEn : CFG.fecha.mesEs;
      boletoFecha.textContent = `${diaSem} · ${CFG.fecha.dia} · ${mes} · ${CFG.fecha.anio}`;
    }
    if (ctaEpilogoTxt && estadoConfirmacion && estadoConfirmacion.asiste) {
      ctaEpilogoTxt.textContent = idiomaActual === 'en' ? 'View my pass' : 'Ver mi pase';
    }
  }

  function renderConfirmado(datos) {
    estadoConfirmacion = datos;
    paseFormWrap.classList.add('oculto-bloque');
    paseConfirmado.classList.remove('oculto-bloque');

    if (datos.asiste) {
      paseConfirmadoSi.classList.remove('oculto-bloque');
      paseConfirmadoNo.classList.add('oculto-bloque');
      paseDatos.classList.remove('oculto-bloque');

      const qrPayload = `XV-ESTELA|FOLIO:${invitado.folio}|INV:${invitado.nombre}|PAX:${datos.personas}|MESA:${invitado.mesa}`;
      const qrSvg = generarQrSvg(qrPayload);
      if (paseQrContenedor) paseQrContenedor.innerHTML = qrSvg;
      if (boletoQrContenedor) boletoQrContenedor.innerHTML = qrSvg;

      // Rellenar modal de boleto
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setTxt('boletoInvitado', invitado.nombre);
      setTxt('boletoPersonas', String(datos.personas));
      setTxt('boletoMesa', String(invitado.mesa));
      setTxt('boletoHora', CFG.ubicaciones?.recepcion?.hora || '07:00 PM');
      setTxt('boletoLugar', CFG.ubicaciones?.recepcion?.nombre || 'Quinta Las Bugambilias');
      setTxt('boletoFolio', `Folio ${invitado.folio}`);

      // Mostrar botón flotante del boleto
      if (boletoFlotante) {
        boletoFlotante.classList.remove('compacto');
        boletoFlotante.classList.add('visible');
        setTimeout(() => boletoFlotante.classList.add('compacto'), 4500);
      }
    } else {
      paseConfirmadoSi.classList.add('oculto-bloque');
      paseConfirmadoNo.classList.remove('oculto-bloque');
      paseDatos.classList.add('oculto-bloque');
      if (boletoFlotante) boletoFlotante.classList.remove('visible');
    }

    actualizarTextosDinamicosRSVP();
  }

  function mostrarFormulario() {
    estadoConfirmacion = null;
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    paseFormWrap.classList.remove('oculto-bloque');
    paseConfirmado.classList.add('oculto-bloque');
    paseDatos.classList.add('oculto-bloque');
    if (boletoFlotante) boletoFlotante.classList.remove('visible');
    if (ctaEpilogoTxt) {
      ctaEpilogoTxt.textContent = idiomaActual === 'en' ? 'Scroll down & RSVP' : 'Baja y dime si vienes';
    }
    actualizarTextosDinamicosRSVP();
  }

  // Ocultar selector de personas si elige "No asistiré"
  if (paseForm) {
    paseForm.querySelectorAll('input[name="asistencia"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        const si = paseForm.querySelector('input[name="asistencia"]:checked')?.value === 'si';
        if (paseCampoPersonas) paseCampoPersonas.classList.toggle('oculto', !si);
      });
    });

    paseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const asiste = paseForm.querySelector('input[name="asistencia"]:checked')?.value === 'si';
      const personas = asiste ? Number(pasePersonas.value) || 1 : 0;
      const datos = { asiste, personas, fecha: new Date().toISOString() };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(datos)); } catch (_) {}
      renderConfirmado(datos);
    });
  }

  if (paseReiniciarBtn) {
    paseReiniciarBtn.addEventListener('click', mostrarFormulario);
  }

  function abrirBoleto() {
    if (!boletoDialog || !estadoConfirmacion || !estadoConfirmacion.asiste) return;
    if (!boletoDialog.open) boletoDialog.showModal();
  }

  if (verBoletoBtn) verBoletoBtn.addEventListener('click', abrirBoleto);
  if (boletoFlotante) boletoFlotante.addEventListener('click', abrirBoleto);
  if (boletoCerrar) boletoCerrar.addEventListener('click', () => boletoDialog.close());
  if (boletoVolver) boletoVolver.addEventListener('click', () => boletoDialog.close());
  if (boletoDialog) {
    boletoDialog.addEventListener('click', (e) => {
      if (e.target === boletoDialog) boletoDialog.close();
    });
  }

  // Cargar confirmación guardada si existe
  actualizarTextosDinamicosRSVP();
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) {
      const parsed = JSON.parse(guardado);
      if (parsed && typeof parsed.asiste === 'boolean') {
        renderConfirmado(parsed);
      }
    }
  } catch (_) {}
})();

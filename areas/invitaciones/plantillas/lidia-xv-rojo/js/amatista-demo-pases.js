/* MARK: PP.html de las demos del camino de $799 (amatista.invitame.top) — simulación del pase personalizado y del boleto.
   Igual que la demo EsmeraldaNew: la persona confirma cuántos asistirán (hasta data-cupo) y ve su pase con QR y
   mesa; si no asistirá, ve un agradecimiento. La respuesta no se puede cambiar. Es una demostración: no envía ni
   guarda nada (al recargar la página vuelve a empezar).
   Al confirmar que asiste, un boletito sale del QR y vuela al botón fijo que queda arriba de la bocina
   (.bocina-wrapper, #soundIcon o .music-toggle), que se despliega una vez con "Tu pase está aquí". Ese botón y "Ver mi boleto" abren el boleto
   (dialog#boleto): sale del botón que lo abrió, le cae el sello de "Pase confirmado" y lo cruza un reflejo. Se cierra
   con la equis, "Volver a la invitación", Esc o tocando fuera, y vuelve al botón fijo.
   Los datos del boleto no se escriben en el HTML: los del evento salen de la invitación ([data-pase-evento] o
   h1.evento, [data-pase-festejada] o el primer .nombre-principal, #dia/#mes/#anio y la última .ubicacion o .venue) y los del
   invitado, del pase (data-pase-nombre, las personas elegidas, data-pase-mesa y el QR, de cuyo nombre sale el folio).
   Si un dato falta, su renglón no sale.
   Lo usan los PP.html de las demos del camino de $799 de Invitaciones/Ventas/flowData.json que viven en este
   repositorio: INV/DEMOS/ Amatista, Alison, Melissa, Boda_Amatista, Boda_Alison, Boda_Melissa, Bautizo_Alison,
   Bautizo_Sebastian y Bautizo_Ernesto, y RSVP/Demos/ lidiaXVRojoDemo, lidiaDemo y lidiaBautizoDemo
   (MARK: PASE PERSONALIZADO / Pase personalizado de demostración); estilos en CSS/amatista-demo-pases.css. */
(function () {
    'use strict';

    var pase = document.getElementById('pase');
    if (!pase) return;

    // Íconos .icono-inv (personas, mesa, corazón): en Amatista y Melissa los pinta su propio script; Lidia no lo tiene,
    // así que se ponen aquí, desde la carpeta Iconos/ de la raíz (junto a la carpeta JS/ de este archivo)
    var raizSitio = ((document.currentScript && document.currentScript.src) || '').replace(/js\/amatista-demo-pases\.js.*$/i, '');
    if (raizSitio) {
        Array.prototype.forEach.call(pase.querySelectorAll('.icono-inv[data-icono]'), function (icono) {
            if (icono.style.maskImage || icono.style.webkitMaskImage) return;
            var mascara = 'url("' + raizSitio + 'assets/iconos/' + icono.getAttribute('data-icono') + '.png")';
            icono.style.webkitMaskImage = mascara;
            icono.style.maskImage = mascara;
        });
    }

    var reducirMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var paseForm = document.getElementById('paseForm');
    var paseCampoPersonas = document.getElementById('paseCampoPersonas');
    var pasePersonas = document.getElementById('pasePersonas');
    var paseEnviar = document.getElementById('paseEnviar');
    var paseMensaje = document.getElementById('paseMensaje');
    var cupo = parseInt(pase.getAttribute('data-cupo'), 10);
    if (!(cupo > 0 && cupo <= 30)) cupo = 2;

    var vistasPase = {
        confirmar: [document.getElementById('paseConfirmar')],
        confirmado: [document.getElementById('paseConfirmado'), document.getElementById('paseDatos')],
        cancelado: [document.getElementById('paseCancelado')]
    };

    // el texto de un elemento, sin lo aria-hidden: Lidia (motion.js) parte los títulos en letras dentro de una copia
    // aria-hidden y deja al lado el texto completo para lectores de pantalla; sin esto, saldría dos veces
    var textoDe = function (el) {
        if (!el) return '';
        var copia = el.cloneNode(true);
        Array.prototype.forEach.call(copia.querySelectorAll('[aria-hidden="true"]'), function (oculto) {
            oculto.parentNode.removeChild(oculto);
        });
        return copia.textContent.replace(/\s+/g, ' ').trim();
    };

    var textoPersonas = function (n) {
        return n + (n === 1 ? ' persona' : ' personas');
    };

    // MARK: Invitación clara u oscura
    // Si el texto de la invitación es más claro que su fondo (Boda_Amatista, Melissa), las tarjetas y el boleto pasan a
    // su versión oscura (.pase-oscuro en CSS/amatista-demo-pases.css). data-tema="claro|oscuro" en la sección lo fija.
    var luminancia = function (color) {
        if (!color) return NaN;
        var prueba = document.createElement('span');
        prueba.style.color = color;
        if (!prueba.style.color) return NaN;
        prueba.style.display = 'none';
        document.body.appendChild(prueba);
        var c = (getComputedStyle(prueba).color.match(/[\d.]+/g) || []).map(Number);
        prueba.parentNode.removeChild(prueba);
        if (c.length < 3) return NaN;
        var lineal = function (v) {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        };
        return 0.2126 * lineal(c[0]) + 0.7152 * lineal(c[1]) + 0.0722 * lineal(c[2]);
    };
    // Se mide otra vez al terminar de cargar y al confirmar: en el iPhone, en la primera visita (sin caché), este
    // script puede correr antes de que se aplique el CSS de la invitación y leer las variables vacías.
    var paseBoleto = document.getElementById('boleto');
    var paseBotonFijo = document.getElementById('boletoBoton');
    var aplicarTema = function () {
        var temaPase = pase.getAttribute('data-tema');
        var estiloPase = getComputedStyle(pase);
        var paseOscuro = temaPase
            ? temaPase === 'oscuro'
            : luminancia(estiloPase.getPropertyValue('--pase-tinta').trim()) >
                luminancia(estiloPase.getPropertyValue('--pase-fondo').trim());
        Array.prototype.forEach.call([pase, paseBoleto, paseBotonFijo], function (el) {
            if (el) el.classList.toggle('pase-oscuro', paseOscuro);
        });
    };
    aplicarTema();
    window.addEventListener('load', aplicarTema);

    // el nombre se escribe una vez (en la tarjeta de confirmar) y se copia a los demás lugares
    var nombres = pase.querySelectorAll('[data-pase-nombre]');
    var nombreInvitado = textoDe(nombres[0]);
    Array.prototype.forEach.call(nombres, function (el) { el.textContent = nombreInvitado; });

    // el cupo: la píldora y las opciones del selector (de 1 al cupo, con el cupo ya elegido)
    var pildora = pase.querySelector('[data-pase-cupo]');
    if (pildora) pildora.textContent = 'Pase para ' + textoPersonas(cupo);
    pasePersonas.innerHTML = '';
    for (var n = 1; n <= cupo; n++) {
        var opcion = new Option(textoPersonas(n), String(n));
        if (n === cupo) {
            opcion.selected = true;
            opcion.defaultSelected = true;
        }
        pasePersonas.add(opcion);
    }

    var tipoRespuesta = function () {
        var asiste = paseForm.elements.asistencia.value === 'si';
        paseCampoPersonas.hidden = !asiste;
        paseEnviar.textContent = asiste ? 'Confirmar asistencia' : 'Confirmar que no asistiré';
        paseMensaje.textContent = '';
    };

    var mostrarVistaPase = function (nombre, foco) {
        Object.keys(vistasPase).forEach(function (clave) {
            vistasPase[clave].forEach(function (el) {
                el.hidden = clave !== nombre;
                el.classList.remove('pase-aparece', 'show-p-y', 'active-p-y');
            });
        });
        vistasPase[nombre].forEach(function (el) {
            void el.offsetWidth; // reinicia la animación de aparición
            el.classList.add('pase-aparece');
        });
        // la página cambió de alto: se recolocan las apariciones al hacer scroll y el botón fijo
        window.dispatchEvent(new Event('resize'));
        window.dispatchEvent(new Event('scroll'));
        vistasPase[nombre][0].scrollIntoView({ behavior: reducirMovimiento ? 'auto' : 'smooth', block: 'center' });
        if (foco) {
            setTimeout(function () {
                try { foco.focus({ preventScroll: true }); } catch (e) { foco.focus(); }
            }, 600);
        }
    };

    Array.prototype.forEach.call(paseForm.elements.asistencia, function (radio) {
        radio.addEventListener('change', tipoRespuesta);
    });

    // MARK: EL BOLETO
    // Todo es una sola función con var: cualquier nombre nuevo debe ser único aquí dentro.
    var boleto = document.getElementById('boleto');
    var boletoBoton = document.getElementById('boletoBoton');
    var boletoListo = function () {};

    if (boleto && boletoBoton && typeof boleto.showModal === 'function') {
        // la bocina: .bocina-wrapper (Amatista, Alison, Melissa), la imagen #soundIcon (Boda_Amatista) o el botón
        // .music-toggle (Lidia)
        var bocina = document.querySelector('.bocina-wrapper') || document.getElementById('soundIcon') ||
            document.querySelector('.music-toggle');
        // el botón va junto a la bocina (en #fixed-items), así comparte su referencia de "fijo": en Melissa, en la vista
        // de celular de la computadora, los dos quedan dentro del marco escalado. El boleto va a <body>.
        ((bocina && bocina.closest('#fixed-items')) || document.body).appendChild(boletoBoton);
        document.body.appendChild(boleto);

        var escenaBoleto = boleto.querySelector('.boleto__escena');
        var avisoBoleto = boletoBoton.querySelector('.boleto-boton__texto > span');
        var abridor = null;                 // el botón que lo abrió: de ahí sale (y ahí vuelve si el fijo no está)
        var tPlegar = 0;

        var sinMovimiento = function () {
            return reducirMovimiento || typeof escenaBoleto.animate !== 'function';
        };

        var ponerEnBoleto = function (clave, valor) {
            var el = boleto.querySelector('[data-boleto="' + clave + '"]');
            if (!el) return;
            el.textContent = valor;
            var dato = el.closest('.boleto__dato');
            (dato || el).hidden = !valor;
        };

        // MARK: Botón fijo arriba de la bocina: mismo tamaño, centrado sobre ella, con una separación de un cuarto
        // de su lado. La píldora "Tu pase está aquí" abre hacia el lado donde cabe (bocina a la izquierda: a la
        // derecha; bocina a la derecha: a la izquierda); con la bocina al centro (Alison), o si no cabe, sale arriba.
        var colocarBoton = function () {
            if (!bocina || boletoBoton.hidden) return;
            var r = bocina.getBoundingClientRect();
            if (!r.width) return;
            // con la posición de su CSS (left/bottom) y su tamaño sin transformar: la bocina de Boda late (scale) y
            // en la vista de celular de Melissa todo está escalado; el rectángulo en pantalla sirve solo de respaldo
            var estilo = getComputedStyle(bocina);
            var fija = estilo.position === 'fixed';
            var lado = bocina.offsetWidth || r.width;
            var alto = bocina.offsetHeight || r.height;
            var izquierdaCss = parseFloat(estilo.left);
            var abajoCss = parseFloat(estilo.bottom);
            if (!fija || isNaN(izquierdaCss)) izquierdaCss = r.left + r.width / 2 - lado / 2;
            if (!fija || isNaN(abajoCss)) abajoCss = window.innerHeight - r.bottom;
            boletoBoton.style.setProperty('--lado-boleto', lado.toFixed(1) + 'px');
            boletoBoton.style.left = izquierdaCss.toFixed(1) + 'px';
            boletoBoton.style.bottom = (abajoCss + alto + lado * 0.25).toFixed(1) + 'px';

            // hacia dónde abre la píldora: con lo que se ve en pantalla
            var centro = r.left + r.width / 2;
            var izquierda = centro - r.width / 2;
            var derecha = centro + r.width / 2;
            boletoBoton.classList.remove('hacia-izquierda', 'arriba');
            var ancho = avisoBoleto ? avisoBoleto.scrollWidth : 0;    // con la bocina de un lado (padding incluido)
            var margen = 8;
            var cabeDerecha = izquierda + ancho <= window.innerWidth - margen;
            var cabeIzquierda = derecha - ancho >= margen;
            var prefiereIzquierda = centro > window.innerWidth / 2 + r.width;
            if (Math.abs(centro - window.innerWidth / 2) < r.width) {
                boletoBoton.classList.add('arriba');
            } else if (prefiereIzquierda ? cabeIzquierda : !cabeDerecha && cabeIzquierda) {
                boletoBoton.classList.add('hacia-izquierda');
            } else if (!cabeDerecha) {
                boletoBoton.classList.add('arriba');
            }
        };
        window.addEventListener('resize', colocarBoton);

        // MARK: Datos del boleto, leídos de la invitación
        var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre',
            'octubre', 'noviembre', 'diciembre'];
        var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

        // "Jueves 19 de Noviembre, 2026": el día de la semana se calcula de la fecha de la invitación
        // (#dia/#mes/#anio en Amatista, Alison y Boda; #dia-mes/#mes-evento/#anio-evento en Melissa)
        var fechaDelEvento = function () {
            var dia = textoDe(document.querySelector('[data-pase-dia], #dia, #dia-mes'));
            var mes = textoDe(document.querySelector('[data-pase-mes], #mes, #mes-evento'));
            var anio = textoDe(document.querySelector('[data-pase-anio], #anio, #anio-evento'));
            if (!dia || !mes) return '';
            mes = mes.charAt(0).toUpperCase() + mes.slice(1).toLowerCase();
            var iMes = MESES.indexOf(mes.toLowerCase());
            var semana = '';
            if (iMes >= 0 && /^\d{4}$/.test(anio)) {
                var f = new Date(parseInt(anio, 10), iMes, parseInt(dia, 10));
                if (!isNaN(f.getTime()) && f.getDate() === parseInt(dia, 10)) semana = DIAS[f.getDay()];
            }
            return (semana ? semana + ' ' : '') + dia + ' de ' + mes + (anio ? ', ' + anio : '');
        };

        // las ubicaciones: .ubicacion (Amatista, Alison, Boda, Melissa) o .venue (Lidia)
        var ubicacionesDelEvento = function () {
            var lista = document.querySelectorAll('.ubicacion');
            return lista.length ? lista : document.querySelectorAll('.venue');
        };

        // el lugar donde se presenta el pase: la última ubicación (la recepción)
        var lugarDelPase = function () {
            var ubicaciones = ubicacionesDelEvento();
            return ubicaciones.length ? ubicaciones[ubicaciones.length - 1] : null;
        };

        // nombre, rótulo y hora del lugar, según el modelo:
        //   con .lugar: el último .lugar es el nombre; el rótulo es su título h2/h3 (Melissa: "Recepción") o el .lugar
        //   de antes (Alison). Lidia (.venue): el nombre es su h3, el rótulo su .eyebrow ("La celebración") y la hora .time
        var datosDelLugar = function (lugar) {
            if (!lugar) return { nombre: '', rotulo: '', hora: '' };
            var lineas = lugar.querySelectorAll('.lugar');
            var hora = textoDe(lugar.querySelector('.hora, .time'));
            if (lineas.length) {
                var titulo = lugar.querySelector('h2, h3');
                return {
                    nombre: textoDe(lineas[lineas.length - 1]),
                    rotulo: titulo ? textoDe(titulo) : (lineas.length > 1 ? textoDe(lineas[0]) : ''),
                    hora: hora
                };
            }
            return { nombre: textoDe(lugar.querySelector('h3, h2')), rotulo: textoDe(lugar.querySelector('.eyebrow')), hora: hora };
        };

        // Si el modelo acomoda el encabezado distinto, se marca en el HTML: data-pase-evento (Alison: "Mis XV" es un h2
        // y el h1 es el apellido) y data-pase-festejada (en Boda, los tres h2 "Luis", "y", "Lizette": se juntan). Si
        // la invitación no tiene el texto del evento (Melissa), va en data-evento de la sección del pase.
        var llenarBoleto = function (personas) {
            var ubicaciones = ubicacionesDelEvento();
            var lugar = datosDelLugar(lugarDelPase());
            var evento = pase.getAttribute('data-evento') ||
                textoDe(document.querySelector('[data-pase-evento]') || document.querySelector('h1.evento'));
            var marcadas = document.querySelectorAll('[data-pase-festejada]');
            var festejada = marcadas.length
                ? Array.prototype.map.call(marcadas, textoDe).join(' ')
                : textoDe(document.querySelector('.nombre-principal'));
            ponerEnBoleto('evento', evento.replace(/[¡!]/g, '').trim());
            ponerEnBoleto('festejada', festejada);
            ponerEnBoleto('fecha', fechaDelEvento());
            ponerEnBoleto('invitado', nombreInvitado);
            ponerEnBoleto('personas', String(personas));
            ponerEnBoleto('mesa', textoDe(pase.querySelector('[data-pase-mesa]')));
            ponerEnBoleto('hora', lugar.hora);
            ponerEnBoleto('lugar', lugar.nombre);
            var rotuloLugar = boleto.querySelector('[data-boleto-rotulo="lugar"]');
            if (rotuloLugar) rotuloLugar.textContent = lugar.rotulo || (ubicaciones.length > 1 ? 'Recepción' : 'Lugar');
            var qr = pase.querySelector('.pase__qr img');
            var qrBoleto = boleto.querySelector('[data-boleto-qr]');
            if (qr && qrBoleto) {
                qrBoleto.src = qr.currentSrc || qr.src;
                qrBoleto.alt = qr.alt;
            }
            var folio = qr ? (qr.getAttribute('src').match(/([\w-]+)\.[a-z]+(?:\?|$)/i) || [])[1] : '';
            ponerEnBoleto('folio', folio ? 'Folio ' + folio : '');
        };

        // de dónde sale (o a dónde vuelve) el boleto: del centro del botón, chiquito e inclinado
        var desdeBoton = function (boton) {
            var r = escenaBoleto.getBoundingClientRect();
            var b = boton && boton.getClientRects().length ? boton.getBoundingClientRect() : null;
            if (!b || !b.width) return 'translateY(40px) scale(0.9)';
            return 'translate(' + Math.round(b.left + b.width / 2 - (r.left + r.width / 2)) + 'px, ' +
                Math.round(b.top + b.height / 2 - (r.top + r.height / 2)) + 'px) scale(0.12) rotate(-14deg)';
        };

        var plegarAviso = function () {
            clearTimeout(tPlegar);
            boletoBoton.classList.remove('desplegado');
        };

        var desplegarAviso = function () {
            if (boleto.open || boletoBoton.hidden) return;
            if (avisoBoleto) boletoBoton.style.setProperty('--ancho-aviso', avisoBoleto.scrollWidth + 'px');
            boletoBoton.classList.add('desplegado');
            clearTimeout(tPlegar);
            tPlegar = setTimeout(plegarAviso, 3200);
        };

        // el nombre del boleto va en un renglón sin meterse bajo el sello: si no cabe, se achica hasta 38 px; si ni así
        // ("Luis y Lizette"), va en dos renglones angostos, más grande. Se mide recién abierto, antes de que se mueva
        // (con medidas de diseño: offset*, que no cambian con las transformaciones).
        var ajustarFestejada = function () {
            var el = boleto.querySelector('[data-boleto="festejada"]');
            if (!el || el.hidden) return;
            el.style.fontSize = '';
            el.style.maxWidth = '';
            el.style.whiteSpace = 'nowrap';
            var disponible = el.clientWidth;
            var sello = boleto.querySelector('.boleto__sello');
            if (sello && el.offsetTop + el.offsetHeight > sello.offsetTop &&
                el.offsetTop < sello.offsetTop + sello.offsetHeight) {
                var centro = el.offsetLeft + el.offsetWidth / 2;
                disponible = Math.min(disponible, 2 * (sello.offsetLeft - 6 - centro));
            }
            var anchoTexto = function () {
                var rango = document.createRange();
                rango.selectNodeContents(el);
                return rango.getBoundingClientRect().width;
            };
            var base = parseFloat(getComputedStyle(el).fontSize);
            var tam = base;
            while (anchoTexto() > disponible && tam > 38) {
                tam -= 2;
                el.style.fontSize = tam + 'px';
            }
            if (anchoTexto() > disponible) {
                el.style.whiteSpace = 'normal';
                el.style.maxWidth = Math.max(disponible, 120) + 'px';
                el.style.fontSize = Math.min(base, 46) + 'px';
            }
        };

        var abrirBoleto = function (boton) {
            if (boleto.open) return;
            abridor = boton || null;
            plegarAviso();
            boleto.classList.remove('cerrando');
            boleto.showModal();
            ajustarFestejada();
            if (sinMovimiento()) return;
            escenaBoleto.animate([
                { transform: desdeBoton(boton), opacity: 0 },
                { opacity: 1, offset: 0.3 },
                { transform: 'none', opacity: 1 }
            ], { duration: 680, easing: 'cubic-bezier(.2, .85, .25, 1.06)' });
        };

        var cerrarBoleto = function () {
            if (!boleto.open || boleto.classList.contains('cerrando')) return;
            var listo = function () {
                boleto.classList.remove('cerrando');
                if (boleto.open) boleto.close();
            };
            if (sinMovimiento()) {
                listo();
                return;
            }
            if (escenaBoleto.getAnimations) escenaBoleto.getAnimations().forEach(function (a) { a.cancel(); });
            // vuelve al botón fijo (o, si no está, al que lo abrió)
            var hacia = !boletoBoton.hidden ? boletoBoton : abridor;
            boleto.classList.add('cerrando');
            var salida = escenaBoleto.animate([
                { transform: 'none', opacity: 1 },
                { opacity: 1, offset: 0.55 },
                { transform: desdeBoton(hacia), opacity: 0 }
            ], { duration: 340, easing: 'cubic-bezier(.5, 0, .75, 0)', fill: 'forwards' });
            var hecho = false;
            var terminar = function () {
                if (hecho) return;
                hecho = true;
                listo();
                salida.cancel();
            };
            salida.onfinish = terminar;
            setTimeout(terminar, 700);
        };

        // el botón fijo llega: un salto, dos ondas y "Tu pase está aquí"
        var llegaBoton = function () {
            boletoBoton.hidden = false;
            colocarBoton();
            boletoBoton.classList.remove('esperando');
            boletoBoton.classList.add('llega');
            setTimeout(function () { boletoBoton.classList.remove('llega'); }, 3800);
            setTimeout(desplegarAviso, sinMovimiento() ? 0 : 500);
        };

        // el boletito sale del QR del pase y vuela en curva hasta el botón fijo
        var volarAlBoton = function () {
            var qr = pase.querySelector('#paseConfirmado .pase__qr');
            boletoBoton.hidden = false;
            colocarBoton();
            if (sinMovimiento() || !qr || !qr.getClientRects().length) {
                llegaBoton();
                return;
            }
            boletoBoton.classList.add('esperando');     // ya ocupa su lugar, para medirlo
            var a = qr.getBoundingClientRect();
            var b = boletoBoton.getBoundingClientRect();
            var x0 = a.left + a.width / 2;
            // si la persona ya movió la página y el QR no se ve, sale del borde más cercano
            var y0 = Math.max(-30, Math.min(window.innerHeight + 30, a.top + a.height / 2));
            var x1 = b.left + b.width / 2;
            var y1 = b.top + b.height / 2;
            var cx = (x0 + x1) / 2 + (x1 < x0 ? -30 : 30);
            var cy = Math.min(y0, y1) - 150;            // la curva sube antes de bajar al botón
            var cuadros = [];
            for (var i = 0; i <= 14; i++) {
                var t = i / 14;
                var u = 1 - t;
                var x = u * u * x0 + 2 * u * t * cx + t * t * x1;
                var y = u * u * y0 + 2 * u * t * cy + t * t * y1;
                var escala = t < 0.18 ? 0.5 + 0.5 * t / 0.18 : 1 - 0.55 * (t - 0.18) / 0.82;
                cuadros.push({
                    transform: 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px) rotate(' +
                        ((x1 < x0 ? 24 : -24) * t).toFixed(1) + 'deg) scale(' + escala.toFixed(3) + ')'
                });
            }
            var boletito = document.createElement('span');
            boletito.className = 'boleto-vuelo';
            boletito.setAttribute('aria-hidden', 'true');
            document.body.appendChild(boletito);
            var vuelo = boletito.animate(cuadros, { duration: 950, easing: 'cubic-bezier(.45, 0, .3, 1)', fill: 'forwards' });
            var aterrizado = false;
            var aterrizar = function () {
                if (aterrizado) return;
                aterrizado = true;
                if (boletito.parentNode) boletito.parentNode.removeChild(boletito);
                llegaBoton();
            };
            vuelo.onfinish = aterrizar;
            setTimeout(aterrizar, 1600);
        };

        boletoListo = function (personas) {
            llenarBoleto(personas);
            // primero se ve el pase (su tarjeta aparece y el QR entra girando); luego sale el boletito
            setTimeout(volarAlBoton, sinMovimiento() ? 300 : 1400);
        };

        Array.prototype.forEach.call(document.querySelectorAll('[data-boleto-abrir]'), function (boton) {
            boton.addEventListener('click', function () { abrirBoleto(boton); });
        });
        Array.prototype.forEach.call(boleto.querySelectorAll('[data-boleto-cerrar]'), function (boton) {
            boton.addEventListener('click', cerrarBoleto);
        });
        // Esc: se cierra con su salida, no de golpe
        boleto.addEventListener('cancel', function (e) {
            e.preventDefault();
            cerrarBoleto();
        });
        // tocar fuera del boleto (el velo o el aire alrededor) lo cierra
        boleto.addEventListener('click', function (e) {
            if (e.target === boleto || e.target.classList.contains('boleto__caja')) cerrarBoleto();
        });

        // lo de atrás no se mueve: sin nada que desplazar dentro del diálogo, la rueda, el dedo y las teclas no
        // llegan a la página
        var hayQueDesplazar = function () { return boleto.scrollHeight > boleto.clientHeight + 1; };
        var frenar = function (e) {
            if (!hayQueDesplazar()) e.preventDefault();
        };
        boleto.addEventListener('wheel', frenar, { passive: false });
        boleto.addEventListener('touchmove', frenar, { passive: false });
        boleto.addEventListener('keydown', function (e) {
            var mueve = /^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End)$/.test(e.key) ||
                (e.key === ' ' && !(e.target.closest && e.target.closest('button, a')));
            if (mueve) frenar(e);
        });
    } else {
        // sin <dialog> (navegadores muy viejos) no hay boleto: tampoco sus botones
        Array.prototype.forEach.call(document.querySelectorAll('[data-boleto-abrir]'), function (boton) {
            boton.parentNode.removeChild(boton);
        });
        if (boleto && boleto.parentNode) boleto.parentNode.removeChild(boleto);
    }

    paseForm.addEventListener('submit', function (event) {
        event.preventDefault();
        aplicarTema();

        if (paseForm.elements.asistencia.value !== 'si') {
            mostrarVistaPase('cancelado', document.querySelector('#paseCancelado h3'));
            return;
        }

        var personas = parseInt(pasePersonas.value, 10);
        if (!personas) {
            paseMensaje.textContent = 'Selecciona cuántas personas asistirán (máximo ' + cupo + ').';
            pasePersonas.focus();
            return;
        }
        paseMensaje.textContent = '';
        document.getElementById('paseCantidad').textContent = 'Pase para ' + textoPersonas(personas);
        mostrarVistaPase('confirmado', document.querySelector('#paseConfirmado .pase__nombre'));
        boletoListo(personas);
    });

    pasePersonas.addEventListener('change', function () {
        paseMensaje.textContent = '';
    });

    tipoRespuesta();
})();

/* =========================================================
   IDIOMA (español / inglés)
   Kit: INV/docs/traduccion (guía completa en su README.md). Se copia TAL CUAL a <invitación>/data/idioma/idioma.js;
   lo único que puede cambiar de una invitación a otra es el bloque MARK: SOLO DE ESTA INVITACIÓN.

   Cómo funciona
   - El enlace dice el idioma con que abre: con ?lg=ENG, en inglés; con ?lg=ESP o sin lg, en español (sin importar
     mayúsculas). Los enlaces de antes, con ?idioma=en (o ?lang=en) y sin lg, siguen abriendo en inglés.
   - El selector ES | EN ([data-idioma]) cambia todo al momento y deja ?lg=ENG en la dirección: al recargar o
     compartir el enlace sigue en inglés; al volver a ES se quita. No se guarda nada en el teléfono.
   - El <title> y las etiquetas meta (description, og:title, og:description) se quedan en español: WhatsApp y las
     redes arman la vista previa del enlace leyendo el HTML sin correr scripts, y un .html es el mismo con ?lg=ENG o
     sin él.
   - Textos del HTML: el inglés va en el mismo elemento que el español.
       data-en="…"             su contenido; puede llevar etiquetas (<br>, <strong>, <span class='x'>…).
       data-en-<atributo>="…"  ese atributo: data-en-aria-label, data-en-alt, data-en-placeholder, data-en-title…
     Si el elemento tiene un ícono y un texto, data-en lleva solo el texto: cambia el texto y el ícono se queda.
     Si el script del modelo ya cambió un texto o un atributo, no se toca: lo traduce la tabla TEXTOS.
   - Textos que escribe el JavaScript del modelo (avisos, música, cuenta regresiva, botones del libro y del pase,
     alert y confirm…): tabla TEXTOS. Ya trae los de los modelos luxe (scroll y libro), los clásicos y las demos del
     camino de $799 (Amatista, Alison, Melissa y el Lidia de RSVP/Demos, con su pase de demostración); los de un
     script propio de la invitación van en el bloque SOLO DE ESTA INVITACIÓN.
   - Va al final del <body>, después de todo el contenido y ANTES de los scripts del modelo: lee los textos
     originales antes de que nadie los toque y, si toca inglés, los cambia antes de que el modelo los use.
   - Lo que sale de la invitación (el WhatsApp que recibe la familia, el evento del calendario, evento.ics, lo que
     se guarda en el panel de pases) queda en español.
   ========================================================= */
(function () {
    'use strict';

    var selector = document.querySelector('[data-idioma]');
    if (!selector) return;

    // MARK: SOLO DE ESTA INVITACIÓN
    // Casi siempre vacío. Solo si la invitación tiene un script propio que escribe textos
    // (INV/docs/traduccion/contrato-tecnico.md, «Scripts propios de la invitación»).
    var TEXTOS_PROPIOS = [
        // ['Texto en español que escribe su script', 'Its English text']
        // el programa: los nombres de const eventos, que escribe data/files/core.js
        ['Misa', 'Mass'],
        ['Cóctel', 'Cocktail Hour'],
        ['Cena', 'Dinner'],
        ['Vals', 'Waltz'],
        ['Baile', 'Dance'],
        ['Fin de la fiesta', 'End of the Party'],
        // las etiquetas del calendario, que también escribe data/files/core.js
        ['Calendario de Diciembre 2026; XV años de Lidia el día 21', 'December 2026 calendar; Lidia’s quinceañera on the 21st'],
        ['21 de diciembre, XV años de Lidia', 'December 21, Lidia’s quinceañera']
    ];
    var VIGILAR_TEXTO_PROPIO = '';          // selector CSS de los elementos cuyo texto cambia ese script
    var VIGILAR_ATRIBUTOS_PROPIO = '';      // y de los que cambia su aria-label, title, alt o placeholder
    var OCULTAR_CON_PROPIO = '';            // capa propia que, abierta, tapa la esquina del selector (adaptacion-visual.md)

    // MARK: TEXTOS QUE ESCRIBEN LOS MODELOS
    // [español, inglés]. {n} es un dato que se conserva tal cual (un número, la cuenta copiada, el folio…); si hay
    // varios, van en el mismo orden en los dos idiomas. Gana el primero que coincide: los más largos, antes, y los de
    // TEXTOS_PROPIOS (de esta invitación) antes que los del kit.
    // Si el JavaScript de un modelo cambia uno de estos textos, cámbialo aquí y en el kit.
    var TEXTOS = TEXTOS_PROPIOS.concat([
        // luxe (scroll y libro): data/luxe/luxe.js
        ['Reproducir música', 'Play music'],
        ['Pausar música', 'Pause music'],
        ['Ver foto {n}', 'View photo {n}'],
        ['Se copió: {n}', 'Copied: {n}'],
        ['No se pudo copiar. Anota el número: {n}', 'Could not copy it. Please write down the number: {n}'],
        ['Escribe tu mensaje aquí', 'Write your message here'],
        ['Escribe tu nombre', 'Write your name'],
        ['Abriendo el calendario de Apple…', 'Opening Apple Calendar…'],
        ['Abriendo Google Calendar…', 'Opening Google Calendar…'],
        ['¿Estás seguro de mandar esta confirmación de asistencia?', 'Are you sure you want to send your RSVP?'],
        ['¿Estás seguro de no asistir al evento?', 'Are you sure you will not attend the event?'],
        ['Día', 'Day'], ['Días', 'Days'], ['Hora', 'Hour'], ['Horas', 'Hours'],
        ['Minuto', 'Minute'], ['Minutos', 'Minutes'], ['Segundo', 'Second'], ['Segundos', 'Seconds'],
        // luxe: pase personalizado (PP.html)
        ['Confirmar asistencia', 'Confirm attendance'],
        ['Confirmar que no asistiré', 'Confirm I will not attend'],
        ['Selecciona cuántas personas asistirán (máximo {n}).', 'Select how many people will attend (up to {n}).'],
        ['Pase para {n} persona', 'Pass for {n} person'],
        ['Pase para {n} personas', 'Pass for {n} people'],
        ['Folio {n}', 'No. {n}'],
        ['Lugar', 'Venue'],
        ['Ver mi pase confirmado', 'View my confirmed pass'],
        ['Ver mi pase', 'View my pass'],
        ['Tu pase está aquí', 'Your pass is here'],
        // libro: data/luxe/libro.js
        ['Galería', 'Gallery'],
        ['Página siguiente', 'Next page'],
        ['Ir a confirmar asistencia', 'Go to RSVP'],
        ['Pasar las páginas automáticamente', 'Turn the pages automatically'],
        ['Pausar el paso automático de páginas', 'Pause automatic page turning'],
        ['Leer de nuevo desde el principio', 'Read again from the beginning'],
        // clásicos (Lidia, Esmeralda clásica…): su alert de copiar y sus confirm de asistencia son los de arriba
        // demos del camino de $799: el pase de demostración (JS/amatista-demo-pases.js) usa los del pase y estos
        ['{n} personas', '{n} people'],
        ['{n} persona', '{n} person'],
        ['Recepción', 'Reception'],
        // Melissa y el Lidia de RSVP/Demos: el día de la semana que calculan y el mes del calendario de Lidia
        ['Lunes', 'Monday'], ['Martes', 'Tuesday'], ['Miércoles', 'Wednesday'], ['Jueves', 'Thursday'],
        ['Viernes', 'Friday'], ['Sábado', 'Saturday'], ['Domingo', 'Sunday'],
        ['Enero', 'January'], ['Febrero', 'February'], ['Marzo', 'March'], ['Abril', 'April'], ['Mayo', 'May'],
        ['Junio', 'June'], ['Julio', 'July'], ['Agosto', 'August'], ['Septiembre', 'September'],
        ['Octubre', 'October'], ['Noviembre', 'November'], ['Diciembre', 'December'],
        // el Lidia de RSVP/Demos (data/files/core.js): cuenta regresiva, álbum, cuenta para regalos y buzón
        ['Pronto compartiremos la fecha.', 'We will share the date soon.'],
        ['¡Llegó el día de mis XV años!', 'My quinceañera is finally here!'],
        ['¡Llegó el día de nuestro sí!', 'Our wedding day is finally here!'],
        ['Mis XV años · Fotografía {n} de {n}', 'My quinceañera · Photo {n} of {n}'],
        ['{n} · Fotografía {n} de {n}', '{n} · Photo {n} of {n}'],
        ['{n} · Fotografía {n}', '{n} · Photo {n}'],
        ['Ampliar fotografía {n}', 'Enlarge photo {n}'],
        ['Cuenta copiada.', 'Account number copied.'],
        ['Seleccionamos la cuenta. Mantén pulsado para copiarla.', 'The account number is selected. Press and hold to copy it.'],
        ['Completa este campo.', 'Please fill out this field.'],
        // Melissa (data/files/script.js): las fotos del álbum
        ['Foto {n}', 'Photo {n}']
    ]);

    // Dónde escriben esos textos (selectores CSS). Lo que no exista en la página se ignora.
    var VIGILAR_TEXTO = [
        '#toast',                                           // luxe: avisos
        '#dialogo p',                                       // luxe: pregunta antes de mandar la confirmación
        '.cuenta__lbl',                                     // luxe del libro: Día/Días, Hora/Horas… cada segundo
        '#paseEnviar', '#paseMensaje', '#paseCantidad',     // luxe: pase personalizado
        '[data-libro-seguir]', '.mando__confirmar-texto > span',    // libro: ya confirmado, llevan al pase
        // «Pase Para 4 Personas» que escribe PHP en inv.php y Pase.php (?nh=): luxe, clásicos Lidia, clásicos Esmeralda
        '.pases .titulo', '#extra-info .subtitulo', '#gift-table > h2',
        // demos del camino de $799
        '[data-pase-cupo]', '#pasePersonas', '#pasePersonas option',      // pase de demostración: píldora y opciones
        '.itinerario .nombre', '.timeline-event h3',        // programa (sus nombres, en TEXTOS_PROPIOS de cada invitación)
        '#dia-semana', '#calendar-title', '#countdown-status', '#copy-status',     // Melissa y Lidia de RSVP/Demos
        VIGILAR_TEXTO_PROPIO
    ].filter(Boolean).join(', ');

    var VIGILAR_ATRIBUTOS = [
        '#toggleButton',                                    // luxe: botón de la música
        '.galeria figure',                                  // luxe: fotos de la galería
        '#libroAuto', '#libroSig',                          // libro: botones del mando
        '.pagina--continua',                                // libro: páginas que siguen la galería
        '[data-libro-seguir]',                              // libro: ya confirmado, llevan al pase
        // demos del camino de $799: Melissa y el Lidia de RSVP/Demos
        '#cards-container img', '.album-card', '#album-full',  // fotos del álbum y del visor
        '#music-toggle',                                    // Lidia: botón de la música
        '#calendar-grid', '#calendar-grid .selected',       // Lidia: calendario (su texto, en TEXTOS_PROPIOS)
        VIGILAR_ATRIBUTOS_PROPIO
    ].filter(Boolean).join(', ');

    var ATRIBUTOS = ['aria-label', 'title', 'alt', 'placeholder'];

    // Capas que, abiertas, tapan la esquina del selector: mientras se ven, el selector se esconde
    var OCULTAR_CON = [
        '.modal',                                           // clásicos: visor de fotos (su ✕ va arriba a la derecha)
        OCULTAR_CON_PROPIO
    ].filter(Boolean).join(', ');

    // Atributos data-en-… que pone un modelo y no son traducciones (libro.js marca páginas con data-en-pantalla)
    var NO_SON_TRADUCCIONES = ['data-en-pantalla'];

    // Textos con data-en que los scripts del modelo leen en español: el mes de la fecha (la cuenta regresiva, el
    // calendario y el boleto lo buscan en su lista de meses). Con ?lg=ENG se ponen en inglés cuando esos scripts ya
    // arrancaron, y al confirmar el pase vuelven un momento al español.
    var LEE_EL_MODELO = [
        '#mes',                                             // Amatista y Alison: #dia, #mes y #anio
        '#mes-evento'                                       // Melissa y Lidia de RSVP/Demos: #dia-mes, #mes-evento y #anio-evento
    ].join(', ');

    var DIAS = {
        es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
        en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    };
    var MESES = {
        es: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre',
            'Noviembre', 'Diciembre'],
        en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
            'November', 'December']
    };
    // las iniciales de los días del calendario del Lidia de RSVP/Demos (de lunes a domingo)
    var INICIALES = { es: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] };

    var raiz = document.documentElement;
    var opciones = selector.querySelectorAll('[data-idioma-opcion]');
    var actual = 'es';
    var cargada = false;                // true cuando ya corrieron los scripts del modelo
    var arrancado = false;              // true un momento después: ya corrió también lo que esperaba a DOMContentLoaded

    // MARK: UTILIDADES
    var cada = function (lista, fn) {
        Array.prototype.forEach.call(lista || [], fn);
    };

    var buscar = function (css) {
        if (!css) return [];
        try {
            return document.querySelectorAll(css);
        } catch (e) {
            return [];                  // un selector mal escrito en SOLO DE ESTA INVITACIÓN no rompe lo demás
        }
    };

    var limpio = function (texto) {
        return String(texto == null ? '' : texto).replace(/\s+/g, ' ').trim();
    };

    var textoDe = function (el) {
        return el ? limpio(el.textContent) : '';
    };

    // el texto sin lo aria-hidden (adornos y las letras de un título partido por motion.js)
    var textoVisible = function (el) {
        if (!el) return '';
        var copia = el.cloneNode(true);
        cada(copia.querySelectorAll('[aria-hidden="true"]'), function (oculto) {
            oculto.parentNode.removeChild(oculto);
        });
        return limpio(copia.textContent);
    };

    // en mayúsculas si el original lo estaba y el script lo pasó a mayúsculas («LUNES» → «MONDAY»). Solo cuando no
    // está escrito como en la tabla o en la página: «7:00 PM» vuelve a «7:00 p. m.», no a «7:00 P. M.»
    var comoEl = function (original, texto) {
        var letras = String(original).replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
        return letras.length > 1 && letras === letras.toUpperCase() ? texto.toUpperCase() : texto;
    };

    // El Lidia de RSVP/Demos: motion.js parte los títulos en letras para animarlos. Deja lo que se ve en
    // span.motion-visual (aria-hidden) y lo que lee el lector de pantalla en span.sr-only. Al cambiar de idioma se
    // cambian los dos: el título queda entero (ya sin partir), como se ve con el movimiento reducido.
    var partido = function (el) {
        var visual = el.querySelector(':scope > .motion-visual');
        var lector = el.querySelector(':scope > .sr-only');
        return visual && lector ? { visual: visual, lector: lector } : null;
    };

    var loLeeElModelo = function (el) {
        try {
            return el.matches(LEE_EL_MODELO);
        } catch (e) {
            return false;
        }
    };

    // el texto que se ve de un trozo de HTML (sin cargar sus imágenes: <template> no las pide)
    var plantilla = document.createElement('template');
    var textoDeHtml = function (html) {
        if (html == null) return '';
        if (!/[<&]/.test(html)) return limpio(html);
        plantilla.innerHTML = html;
        return limpio((plantilla.content || plantilla).textContent);
    };

    // solo escriben si cambia algo: así lo que vigila MutationObserver no se repite sin fin
    var ponerTexto = function (el, texto) {
        if (el && el.textContent !== texto) el.textContent = texto;
    };

    var ponerAtributo = function (el, nombre, valor) {
        if (!el) return;
        if (valor === null) {
            if (el.hasAttribute(nombre)) el.removeAttribute(nombre);
        } else if (el.getAttribute(nombre) !== valor) {
            el.setAttribute(nombre, valor);
        }
    };

    // los textos sueltos de un elemento (no los de sus etiquetas): el de un botón con ícono, por ejemplo
    var textosSueltos = function (el) {
        return Array.prototype.filter.call(el.childNodes, function (nodo) {
            return nodo.nodeType === 3 && /\S/.test(nodo.nodeValue);
        });
    };

    // cambia un texto conservando los espacios y saltos de línea de alrededor (separan el texto del ícono)
    var conEspacios = function (original, texto) {
        var m = /^(\s*)[\s\S]*?(\s*)$/.exec(original);
        return m[1] + texto + m[2];
    };

    var escapar = function (texto) {
        return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    };

    // 'Se copió: {n}' → /^Se copió:\s*(.*?)\s*$/i (también reconoce el aviso si el dato llegó vacío; sin distinguir
    // mayúsculas: «Pase Para 4 Personas» y «Pase para 4 personas» son el mismo texto). Con exacto, distinguiéndolas:
    // dice si el texto está escrito como en la tabla
    var patron = function (texto, exacto) {
        return new RegExp('^' + texto.split('{n}').map(function (parte) {
            return escapar(limpio(parte));
        }).join('\\s*(.*?)\\s*') + '$', exacto ? '' : 'i');
    };

    var PATRONES = TEXTOS.map(function (par) {
        return {
            es: patron(par[0]),
            en: patron(par[1]),
            exacto: { es: patron(par[0], true), en: patron(par[1], true) },
            textos: { es: par[0], en: par[1] }
        };
    });

    // un texto de TEXTOS escrito en el otro idioma, pasado al de ahora; null si no es uno de ellos o ya está bien
    var traducir = function (valor) {
        var otro = actual === 'en' ? 'es' : 'en';
        var texto = limpio(valor);
        for (var i = 0; i < PATRONES.length; i++) {
            var m = PATRONES[i][otro].exec(texto);
            if (m) {
                var dato = 0;
                var nuevo = PATRONES[i].textos[actual].replace(/\{n\}/g, function () {
                    dato += 1;
                    return m[dato] || '';
                });
                return PATRONES[i].exacto[otro].test(texto) ? nuevo : comoEl(texto, nuevo);
            }
        }
        return null;
    };

    // el texto de TEXTOS que corresponde a uno en español, en el idioma de ahora
    var enIdioma = function (es) {
        for (var i = 0; i < TEXTOS.length; i++) {
            if (TEXTOS[i][0] === es) return TEXTOS[i][actual === 'en' ? 1 : 0];
        }
        return es;
    };

    // MARK: TEXTOS FIJOS (data-en y data-en-<atributo>): se leen antes de que los scripts del modelo toquen nada
    var fijos = [];
    cada(document.querySelectorAll('*'), function (el) {
        var fijo = null;
        cada(el.attributes, function (a) {
            if (a.name !== 'data-en' && a.name.indexOf('data-en-') !== 0) return;
            if (NO_SON_TRADUCCIONES.indexOf(a.name) !== -1) return;
            fijo = fijo || { el: el, atributos: [] };
            if (a.name === 'data-en') {
                // con ícono u otras etiquetas y un inglés sin etiquetas: solo se cambian sus textos sueltos
                var sueltos = el.children.length && !/[<&]/.test(a.value) ? textosSueltos(el) : [];
                fijo.contenido = sueltos.length
                    ? { en: a.value, sueltos: sueltos.map(function (nodo) { return { nodo: nodo, es: nodo.nodeValue }; }) }
                    : { en: a.value, es: el.innerHTML };
            } else {
                var nombre = a.name.slice(8);
                fijo.atributos.push({ nombre: nombre, es: el.getAttribute(nombre), en: a.value });
            }
        });
        if (fijo) fijos.push(fijo);
    });

    // Una frase que animaciones.js partió en palabras (span.palabra) para que aparezcan una a una: el otro idioma se
    // reparte en esas mismas palabras, así su aparición sigue funcionando.
    var ponerEnPalabras = function (el, texto) {
        var palabras = el.querySelectorAll(':scope > .palabra');
        if (!palabras.length || /[<&]/.test(texto)) return false;
        var nuevas = limpio(texto).split(' ');
        var n = palabras.length;
        cada(palabras, function (span, i) {
            var desde = Math.round(i * nuevas.length / n);
            var hasta = Math.round((i + 1) * nuevas.length / n);
            ponerTexto(span, nuevas.slice(desde, hasta).join(' '));
        });
        return true;
    };

    var aplicarFijo = function (f, idioma) {
        var c = f.contenido;
        if (c && c.sueltos) {
            c.sueltos.forEach(function (s, i) {
                var valor = idioma === 'es' ? s.es : (i === 0 ? conEspacios(s.es, c.en) : '');
                if (s.nodo.nodeValue !== valor) s.nodo.nodeValue = valor;
            });
        } else if (c && !ponerEnPalabras(f.el, c[idioma])) {
            var letras = partido(f.el);                     // un título que motion.js partió en letras
            var caja = letras ? letras.visual : f.el;
            // solo si sigue diciendo lo que decía (en uno u otro idioma): si el script del modelo lo cambió, se deja
            var ahora = textoDe(caja);
            if (ahora === textoDeHtml(c.es) || ahora === textoDeHtml(c.en)) {
                var valor = c[idioma];
                if (/[<&]/.test(valor)) {
                    if (caja.innerHTML !== valor) caja.innerHTML = valor;
                } else {
                    ponerTexto(caja, valor);
                }
                if (letras) ponerTexto(letras.lector, textoDeHtml(valor));
            }
        }
        f.atributos.forEach(function (a) {
            var ahora = f.el.getAttribute(a.nombre);
            if (ahora === a.es || ahora === a.en) ponerAtributo(f.el, a.nombre, a[idioma]);
        });
    };

    var aplicarFijos = function () {
        fijos.forEach(function (f) {
            if (!arrancado && loLeeElModelo(f.el)) return;  // el modelo aún no lo lee (LEE_EL_MODELO)
            aplicarFijo(f, actual);
        });
    };

    // MARK: LO QUE ESCRIBEN LOS SCRIPTS DEL MODELO
    // Lo que había en español antes de pasarlo a inglés: al regresar vuelve tal cual (con sus mayúsculas), salvo que el
    // script lo haya cambiado mientras tanto.
    var memoria = typeof WeakMap === 'function' ? new WeakMap() : null;
    var traducirRecordando = function (objeto, clave, valor) {
        var nuevo = traducir(valor);
        if (nuevo === null || !memoria) return nuevo;
        var guardado = memoria.get(objeto) || {};
        if (actual === 'en') {
            guardado[clave] = { es: limpio(valor), en: nuevo };
            memoria.set(objeto, guardado);
        } else if (guardado[clave] && guardado[clave].en === limpio(valor)) {
            return guardado[clave].es;
        }
        return nuevo;
    };

    var traducirNodo = function (nodo) {
        var nuevo = traducirRecordando(nodo, 'texto', nodo.nodeValue);
        if (nuevo === null) return;
        var valor = conEspacios(nodo.nodeValue, nuevo);
        if (nodo.nodeValue !== valor) nodo.nodeValue = valor;
    };

    var traducirDinamicos = function () {
        cada(buscar(VIGILAR_TEXTO), function (el) {
            var letras = partido(el);
            if (letras) {                                   // partido en letras por motion.js
                var entero = traducirRecordando(el, 'texto', letras.visual.textContent);
                if (entero !== null) {
                    ponerTexto(letras.visual, entero);
                    ponerTexto(letras.lector, entero);
                }
            } else if (el.children.length) {
                cada(textosSueltos(el), traducirNodo);      // con ícono: solo su texto
            } else {
                var nuevo = traducirRecordando(el, 'texto', el.textContent);
                if (nuevo !== null) ponerTexto(el, nuevo);
            }
        });
        cada(buscar(VIGILAR_ATRIBUTOS), function (el) {
            ATRIBUTOS.forEach(function (nombre) {
                var valor = el.getAttribute(nombre);
                var nuevo = valor === null ? null : traducirRecordando(el, nombre, valor);
                if (nuevo !== null) ponerAtributo(el, nombre, nuevo);
            });
        });
    };

    // Luxe: el día de la semana. luxe.js lo calcula de [data-fecha] y lo escribe en español en [data-dia-semana] y al
    // inicio del aria-label de .fecha.
    var origenFecha = document.querySelector('[data-fecha]');
    var ymd = origenFecha && /^(\d{4})-(\d{2})-(\d{2})/.exec(origenFecha.getAttribute('data-fecha') || '');
    var diaSemana = ymd ? new Date(+ymd[1], +ymd[2] - 1, +ymd[3]).getDay() : -1;
    var bloqueFecha = document.querySelector('.fecha[aria-label]');
    var etiquetaFecha = bloqueFecha ? {
        es: bloqueFecha.getAttribute('aria-label'),
        en: bloqueFecha.getAttribute('data-en-aria-label') || bloqueFecha.getAttribute('aria-label')
    } : null;

    var escribirDia = function () {
        if (diaSemana < 0) return;
        var dia = DIAS[actual][diaSemana];
        cada(document.querySelectorAll('[data-dia-semana]'), function (el) { ponerTexto(el, dia); });
        if (bloqueFecha) ponerAtributo(bloqueFecha, 'aria-label', dia + ' ' + etiquetaFecha[actual]);
    };

    // Luxe, pase personalizado del libro: luxe.js copia a #confirmar .texto la introducción del pase
    // (#pase[data-intro], con su inglés en data-en-data-intro); al cambiar de idioma se vuelve a copiar.
    var traducirIntroPase = function () {
        var pase = document.getElementById('pase');
        var intro = pase && pase.getAttribute('data-intro');
        if (intro) ponerTexto(document.querySelector('#confirmar .texto'), intro);
    };

    // Libro: las páginas que siguen la galería copian, al armarse, la etiqueta y la línea final de la primera
    // (#grid: aria-label y data-continua); al cambiar de idioma se vuelven a copiar.
    var traducirLibro = function () {
        var grid = document.getElementById('grid');
        if (!grid) return;
        var etiqueta = grid.getAttribute('aria-label');
        var linea = grid.getAttribute('data-continua');
        cada(document.querySelectorAll('.pagina--continua'), function (pagina) {
            if (etiqueta) ponerAtributo(pagina, 'aria-label', etiqueta);
            var pie = pagina.querySelector('.cuento--pie');
            if (pie && linea) ponerTexto(pie, linea);
        });
    };

    // Boleto del pase personalizado: luxe.js (o el pase de demostración) lo llena al confirmar con datos de la página.
    // Si después se cambia el idioma, se rehacen los que dependen de él.
    // Luxe: el evento (título de la portada sin ¡ !), la fecha, el rótulo del lugar, el folio y el texto del QR.
    var traducirBoletoLuxe = function (boleto) {
        var rehacer = function (clave, valor) {
            var el = boleto.querySelector('[data-boleto="' + clave + '"]');
            if (el && textoDe(el) && valor) ponerTexto(el, valor);
        };

        rehacer('evento', textoDe(document.querySelector('.hero__kicker')).replace(/[¡!]/g, ''));

        var fecha = document.querySelector('.fecha');
        if (fecha) {
            var lados = fecha.querySelectorAll('.fecha__lado');
            rehacer('fecha', [textoDe(fecha.querySelector('.fecha__semana')), textoDe(fecha.querySelector('.fecha__dia')),
                textoDe(lados[0]), textoDe(lados[1])].filter(Boolean).join(' · '));
        }

        // el rótulo es la etiqueta de la tarjeta de ese lugar ("Recepción" / "Reception"); si no la hay, "Lugar"
        var rotulo = boleto.querySelector('[data-boleto-rotulo="lugar"]');
        if (rotulo) {
            var lugar = textoDe(boleto.querySelector('[data-boleto="lugar"]'));
            var tarjeta = Array.prototype.filter.call(document.querySelectorAll('.lugar'), function (l) {
                return lugar && textoDe(l.querySelector('.lugar__nombre')) === lugar;
            })[0];
            ponerTexto(rotulo, (tarjeta && textoDe(tarjeta.querySelector('.etiqueta'))) || enIdioma('Lugar'));
        }

        var folio = boleto.querySelector('[data-boleto="folio"]');
        var folioNuevo = folio ? traducir(folio.textContent) : null;
        if (folioNuevo !== null) ponerTexto(folio, folioNuevo);
    };

    // Pase de demostración de las demos del camino de $799 (JS/amatista-demo-pases.js, sección .pase-demo): el evento,
    // la hora, el lugar y su rótulo se buscan en los textos con data-en de la página («Mis XV» de data-evento, «La
    // celebración»…); la fecha se escribe en el otro idioma; los nombres de data-pase-festejada se leen otra vez de la
    // página, porque su «y» lleva inglés («Luis y Lizette» / «Luis & Lizette»: en tres h2 o en uno); el folio y el
    // rótulo «Recepción», con TEXTOS.
    var paresFijos = null;
    var enOtroIdioma = function (texto) {
        var sinSignos = function (t) {
            return limpio(String(t).replace(/[¡!]/g, ''));
        };
        var clave = function (t) {
            return sinSignos(t).toLowerCase();
        };
        if (!paresFijos) {
            paresFijos = [];
            fijos.forEach(function (f) {
                var c = f.contenido;
                if (c && c.sueltos) {
                    paresFijos.push({ es: c.sueltos.map(function (s) { return s.es; }).join(' '), en: c.en });
                } else if (c) {
                    paresFijos.push({ es: textoDeHtml(c.es), en: textoDeHtml(c.en) });
                }
                f.atributos.forEach(function (a) {
                    if (a.es !== null) paresFijos.push({ es: a.es, en: a.en });
                });
            });
        }
        var buscado = clave(texto);
        for (var i = 0; buscado && i < paresFijos.length; i++) {
            var par = paresFijos[i];
            var lado = clave(par.es) === buscado ? par.es : clave(par.en) === buscado ? par.en : null;
            if (lado !== null) {
                var nuevo = limpio(par[actual]);
                return sinSignos(texto) === sinSignos(lado) ? nuevo : comoEl(texto, nuevo);
            }
        }
        return null;
    };

    var indiceMes = function (nombre) {
        var n = limpio(nombre).toLowerCase();
        for (var i = 0; i < 12; i++) {
            if (MESES.es[i].toLowerCase() === n || MESES.en[i].toLowerCase() === n) return i;
        }
        return n === 'setiembre' ? 8 : -1;
    };

    // "Lunes 21 de Diciembre, 2026" ↔ "Monday, December 21, 2026" (también "21 de December, 2026", que sale si el mes
    // estaba en inglés al confirmar); null si no es una fecha así
    var fechaEnIdioma = function (texto) {
        var t = limpio(texto);
        var m = /^(?:[^\d,]+,? )?(\d{1,2}) de ([^\s\d,]+)(?:,? (\d{4}))?$/.exec(t);
        var dia, mes, anio;
        if (m) {
            dia = +m[1]; mes = m[2]; anio = m[3];
        } else {
            m = /^(?:[^\d,]+, )?([^\s\d,]+) (\d{1,2})(?:, (\d{4}))?$/.exec(t);
            if (!m) return null;
            mes = m[1]; dia = +m[2]; anio = m[3];
        }
        var i = indiceMes(mes);
        if (i < 0) return null;
        var semana = -1;
        if (anio) {
            var f = new Date(+anio, i, dia);
            if (f.getDate() === dia) semana = f.getDay();
        }
        if (actual === 'en') {
            return (semana >= 0 ? DIAS.en[semana] + ', ' : '') + MESES.en[i] + ' ' + dia + (anio ? ', ' + anio : '');
        }
        return (semana >= 0 ? DIAS.es[semana] + ' ' : '') + dia + ' de ' + MESES.es[i] + (anio ? ', ' + anio : '');
    };

    var traducirBoletoDemo = function (boleto) {
        var rehacer = function (clave, cambio) {
            var el = boleto.querySelector('[data-boleto="' + clave + '"]');
            var ahora = textoDe(el);
            var nuevo = ahora ? cambio(ahora) : null;
            if (nuevo) ponerTexto(el, nuevo);
        };
        rehacer('evento', function (t) {
            var nuevo = enOtroIdioma(t);
            return nuevo && nuevo.replace(/[¡!]/g, '').trim();
        });
        rehacer('hora', enOtroIdioma);
        rehacer('lugar', enOtroIdioma);
        rehacer('fecha', fechaEnIdioma);
        rehacer('folio', traducir);
        var marcadas = document.querySelectorAll('[data-pase-festejada]');
        if (marcadas.length) {
            rehacer('festejada', function () {
                return Array.prototype.map.call(marcadas, textoVisible).join(' ');
            });
        }
        var rotulo = boleto.querySelector('[data-boleto-rotulo="lugar"]');
        var textoRotulo = textoDe(rotulo);
        var rotuloNuevo = textoRotulo ? enOtroIdioma(textoRotulo) || traducir(textoRotulo) : null;
        if (rotuloNuevo) ponerTexto(rotulo, rotuloNuevo);
    };

    var traducirBoleto = function () {
        var boleto = document.getElementById('boleto');
        if (!boleto || !textoDe(boleto.querySelector('[data-boleto="invitado"]'))) return;   // aún sin confirmar
        if (document.querySelector('.pase-demo')) traducirBoletoDemo(boleto);
        else traducirBoletoLuxe(boleto);
        var qr = document.querySelector('#pase .pase__qr img');
        if (qr) ponerAtributo(boleto.querySelector('[data-boleto-qr]'), 'alt', qr.getAttribute('alt'));
    };

    // El Lidia de RSVP/Demos: las iniciales de los días del calendario, que escribe core.js (L M M J V S D)
    var traducirSemanaCalendario = function () {
        var celdas = document.querySelectorAll('#calendar-grid .weekday');
        if (celdas.length !== 7) return;
        var ahora = Array.prototype.map.call(celdas, textoDe).join('');
        if (ahora !== INICIALES.es.join('') && ahora !== INICIALES.en.join('')) return;
        cada(celdas, function (celda, i) { ponerTexto(celda, INICIALES[actual][i]); });
    };

    var aplicarDinamicos = function () {
        traducirDinamicos();
        escribirDia();
        traducirIntroPase();
        traducirLibro();
        traducirBoleto();
        traducirSemanaCalendario();
    };

    // Al confirmar el pase, luxe.js elige el lugar del boleto por la etiqueta de su tarjeta ("Recepción", "Fiesta",
    // "Salón"…) y solo la reconoce en español, y el pase de demostración saca la fecha del mes en español
    // (LEE_EL_MODELO): mientras corre su envío, esos textos vuelven al español; después se ponen otra vez en inglés y
    // se traduce lo que escribió en el boleto. (Este oyente va en la fase de captura del documento: corre antes que el
    // del modelo.)
    document.addEventListener('submit', function (e) {
        if (!e.target || e.target.id !== 'paseForm') return;
        if (actual === 'en') {
            fijos.forEach(function (f) {
                if (f.el.matches && (f.el.matches('.lugar .etiqueta') || loLeeElModelo(f.el))) aplicarFijo(f, 'es');
            });
        }
        window.setTimeout(function () {
            if (actual === 'en') aplicarFijos();
            if (cargada) aplicarDinamicos();
        }, 0);
    }, true);

    // MARK: AVISOS DEL NAVEGADOR (alert, confirm, prompt): los de los modelos se traducen con TEXTOS
    ['alert', 'confirm', 'prompt'].forEach(function (nombre) {
        var original = window[nombre];
        if (typeof original !== 'function') return;
        window[nombre] = function (mensaje) {
            var argumentos = Array.prototype.slice.call(arguments);
            if (actual === 'en' && typeof mensaje === 'string') {
                var nuevo = traducir(mensaje);
                if (nuevo !== null) argumentos[0] = nuevo;
            }
            return original.apply(window, argumentos);
        };
    });

    // y el aviso de un campo que el script del modelo marca como incompleto (setCustomValidity: «Completa este campo.»)
    [window.HTMLInputElement, window.HTMLTextAreaElement, window.HTMLSelectElement].forEach(function (Campo) {
        var prototipo = Campo && Campo.prototype;
        var original = prototipo && prototipo.setCustomValidity;
        if (typeof original !== 'function') return;
        prototipo.setCustomValidity = function (mensaje) {
            if (actual === 'en' && typeof mensaje === 'string' && mensaje) {
                var nuevo = traducir(mensaje);
                if (nuevo !== null) mensaje = nuevo;
            }
            return original.call(this, mensaje);
        };
    });

    // MARK: CAPAS QUE TAPAN EL SELECTOR (OCULTAR_CON)
    var capas = buscar(OCULTAR_CON);
    var revisarCapas = function () {
        var tapado = Array.prototype.some.call(capas, function (capa) {
            var estilo = window.getComputedStyle(capa);
            return estilo.display !== 'none' && estilo.visibility !== 'hidden';
        });
        selector.classList.toggle('idioma--oculto', tapado);
    };

    // MARK: CAMBIAR DE IDIOMA
    var ponerIdioma = function (idioma) {
        actual = idioma === 'en' ? 'en' : 'es';
        raiz.setAttribute('lang', actual);
        aplicarFijos();
        cada(opciones, function (boton) {
            boton.setAttribute('aria-pressed', String(boton.getAttribute('data-idioma-opcion') === actual));
        });
        if (!cargada) return;
        aplicarDinamicos();
        // los textos cambiaron de largo: el modelo vuelve a medir lo que mide (levitación, hilo del programa…) y GSAP
        // sus escenas
        window.dispatchEvent(new Event('resize'));
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        // para un script propio de la invitación que arme textos (contrato-tecnico.md, «Scripts propios»)
        try {
            window.dispatchEvent(new CustomEvent('idioma', { detail: { idioma: actual } }));
        } catch (e) { /* navegador sin CustomEvent: el cambio ya se hizo */ }
    };

    // la dirección guarda el idioma (?lg=ENG; en español se quita, porque es el de siempre) sin tocar sus otros datos
    // (?nh=, ?ci=…), y deja de lado los parámetros de antes (?idioma=, ?lang=)
    var guardarEnDireccion = function () {
        try {
            var url = new URL(window.location.href);
            url.searchParams.delete('idioma');
            url.searchParams.delete('lang');
            if (actual === 'en') url.searchParams.set('lg', 'ENG');
            else url.searchParams.delete('lg');
            window.history.replaceState(window.history.state, '', url.href);
        } catch (e) {
            // sin history (algunos navegadores con file://): el cambio sigue en pantalla
        }
    };

    cada(opciones, function (boton) {
        boton.addEventListener('click', function () {
            var idioma = boton.getAttribute('data-idioma-opcion');
            if (idioma === actual) return;
            ponerIdioma(idioma);
            guardarEnDireccion();
        });
    });

    // MARK: AL ABRIR
    // El idioma lo dice el enlace: ?lg=ENG (o eng, EN…), inglés; ?lg=ESP, otro valor o sin lg, español. Si no trae lg,
    // valen los enlaces de antes: ?idioma=en (o ?lang=en), inglés.
    var idiomaDelEnlace = function () {
        try {
            var parametros = new URLSearchParams(window.location.search);
            var lg = parametros.get('lg');
            var pedido = lg !== null ? lg : (parametros.get('idioma') || parametros.get('lang') || '');
            return /^\s*en/i.test(pedido) ? 'en' : 'es';
        } catch (e) {
            return 'es';                // navegador sin URLSearchParams: español
        }
    };
    if (idiomaDelEnlace() === 'en') ponerIdioma('en');

    // ya corrieron los scripts del modelo: se traduce lo que escribieron y, de aquí en adelante, lo que escriban
    // (MutationObserver avisa antes de que se vea)
    var alCargar = function () {
        cargada = true;
        if ('MutationObserver' in window) {
            // dos vigías: uno mismo, puesto dos veces sobre un elemento, se quedaría solo con lo último que vigila
            var vigiaTextos = new MutationObserver(traducirDinamicos);
            cada(buscar(VIGILAR_TEXTO), function (el) {
                vigiaTextos.observe(el, { childList: true, characterData: true, subtree: true });
            });
            var vigiaAtributos = new MutationObserver(traducirDinamicos);
            cada(buscar(VIGILAR_ATRIBUTOS), function (el) {
                vigiaAtributos.observe(el, { attributes: true, attributeFilter: ATRIBUTOS });
            });
            if (capas.length) {
                var vigiaCapas = new MutationObserver(revisarCapas);
                cada(capas, function (capa) {
                    vigiaCapas.observe(capa, { attributes: true, attributeFilter: ['style', 'class', 'hidden', 'open'] });
                });
            }
        }
        aplicarDinamicos();
        revisarCapas();
        // cuando ya corrió también lo que esperaba a DOMContentLoaded: los textos que el modelo lee en español
        // (LEE_EL_MODELO) pasan al inglés y se traduce lo que esos scripts escribieron
        window.setTimeout(function () {
            arrancado = true;
            if (actual === 'en') aplicarFijos();
            aplicarDinamicos();
        }, 0);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', alCargar);
    } else {
        alCargar();
    }
})();

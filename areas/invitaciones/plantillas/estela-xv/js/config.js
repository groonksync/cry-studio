/* ==========================================================================
   CONFIGURACIÓN MAESTRA EDITABLE — INVITACIÓN XV AÑOS ESTELA PREMIUM
   Cambia cualquier dato aquí para personalizar rápidamente para nuevas clientas
   ========================================================================== */

window.INVITACION_CONFIG = {
  tema: {
    base: "azul-rey",
    metal: "plata"
  },

  festejada: {
    nombre: "Estela",
    tituloEs: "¡Mis XV!",
    tituloEn: "My XV!",
    selloTopEs: "Mis",
    selloTopEn: "My",
    selloBottom: "XV",
    kickerTapaEs: "Un cuento al que le faltas tú",
    kickerTapaEn: "A fairy tale missing only you",
    dedicatoriaEs: "A ti, que tienes este libro en las manos",
    dedicatoriaEn: "To you, who hold this book in your hands",
    edicionEs: "Primera y única edición",
    edicionEn: "First and only edition"
  },

  fecha: {
    cortaEs: "21.DIC.2026",
    cortaEn: "21.DEC.2026",
    diaSemanaEs: "Lunes",
    diaSemanaEn: "Monday",
    dia: "21",
    mesEs: "DIC",
    mesEn: "DEC",
    anio: "2026",
    // Fecha real del evento en formato ISO
    isoEvento: "2026-12-21T17:00:00-06:00",
    // Si true y la fecha ya pasó, proyecta una fecha futura activa para que el flip-clock siempre anime en vivo
    demoCuentaRegresivaActiva: true,
    diasDemoFuturos: 42,
    googleCalendar: {
      titulo: "Mis XV Años - Estela",
      inicioUTC: "20261221T230000Z",
      finUTC: "20261222T090000Z",
      ubicacion: "Parroquia Maronita de San Charbel & Quinta Las Bugambilias, Chihuahua, Chih.",
      descripcion: "Acompáñame a celebrar el capítulo más especial de mi vida: Mis XV Años."
    }
  },

  familia: {
    padres: {
      papa: "Alfredo Carrasco Sandoval",
      mama: "Ana Ortiz Torres"
    },
    padrinos: {
      padrino: "Alfredo Salgado",
      madrina: "Monserrath Torres"
    }
  },

  whatsapp: {
    lada: "52",
    numero: "5644132475",
    prefijoDeseoEs: "¡Hola Estela! Te dejo un deseo por tus XV años:",
    prefijoDeseoEn: "Hi Estela! Here is my wish for your XV birthday:"
  },

  ubicaciones: {
    misa: {
      hora: "05:00 PM",
      etiquetaEs: "Misa",
      etiquetaEn: "Mass",
      nombre: "Parroquia Maronita de San Charbel",
      direccion: "Rua Lomas de San Charbel 6409, 31216 Chihuahua, Chih.",
      mapaUrl: "https://maps.app.goo.gl/749JS9KhdwLCNG5bA",
      imagen: "assets/img/ubicaciones/iglesia.jpg"
    },
    recepcion: {
      hora: "07:00 PM",
      etiquetaEs: "Recepción",
      etiquetaEn: "Reception",
      nombre: "Quinta Las Bugambilias",
      direccion: "Sierra los Fresnos 6504, Los Nogales, 31380 Chihuahua, Chih.",
      mapaUrl: "https://maps.app.goo.gl/DpvmZzdreKEBbAH67",
      imagen: "assets/img/ubicaciones/evento.jpg"
    }
  },

  itinerario: [
    { hora: "05:00 PM", tituloEs: "Misa", tituloEn: "Mass", icono: "assets/svg/misa.svg" },
    { hora: "07:00 PM", tituloEs: "Recepción", tituloEn: "Reception", icono: "assets/svg/recepcion.svg" },
    { hora: "09:00 PM", tituloEs: "Cena", tituloEn: "Dinner", icono: "assets/svg/cena.svg" },
    { hora: "10:20 PM", tituloEs: "Vals", tituloEn: "Waltz", icono: "assets/svg/vals.svg" },
    { hora: "03:00 AM", tituloEs: "Fin del Evento", tituloEn: "End of Event", icono: "assets/svg/fin.svg" }
  ],

  regalos: {
    mesaUrl: "https://mesaderegalos.liverpool.com.mx/milistaderegalos/51309081",
    mesaMarca: "Liverpool",
    cuentaBanco: "4027 6657 1234 4321",
    beneficiaria: "Alejandra Hernández Ramírez"
  },

  redes: {
    hashtag: "#XVEstela",
    instagramUrl: "https://www.instagram.com/explore/tags/xvestela/"
  },

  galeria: [
    "assets/img/album/1V.jpg",
    "assets/img/album/2V.jpg",
    "assets/img/album/3V.jpg",
    "assets/img/album/4V.jpg",
    "assets/img/album/5V.jpg",
    "assets/img/album/6V.jpg",
    "assets/img/album/7V.jpg",
    "assets/img/album/8V.jpg",
    "assets/img/album/9V.jpg"
  ],

  rsvpPorDefecto: {
    invitado: "Laura",
    cupo: 6,
    mesa: "9",
    folio: "1234",
    esDemo: true
  },

  audio: {
    src: "assets/audio/song.mp3",
    volumen: 0.65
  },

  libro: {
    autoAvanceMs: 7000
  },

  estudio: {
    nombre: "Estela Studio · Invitaciones Digitales",
    url: "#inicio"
  }
};

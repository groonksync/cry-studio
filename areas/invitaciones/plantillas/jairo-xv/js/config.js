/**
 * Configuración central — Invitación Digital XV Años de Jairo Tola Mendez
 * Edición Real Victoriana & Caballeros.
 */
window.INVITATION_CONFIG = {
  // Modo de Hero guardado: "trono-clasico" (caballero en trono gótico con espada) o "trono-espadas" (Personaje nuevo.jpg)
  // También puedes previsualizar el otro en vivo agregando ?hero=espadas a la URL
  heroMode: "trono-clasico",

  // Datos del festejado
  honoreeName: "Jairo",
  honoreeLastName: "Tola Mendez",
  titlePrefix: "INVITACIÓN REAL",
  heroTopLine: "MIS",
  heroMainLine: "XV AÑOS",
  editionBadgeLabel: "XV",
  editionBadgeValue: "09 ENE",

  // Tarjeta / Sobre inicial
  envelopeSubtitle: "Invitación Real · Edición Caballeros",
  envelopeCta: "Ábreme",
  envelopeHint: "Toca la tarjeta sellada para revelar la invitación",

  // Música de introducción en la carta inicial + canción especial principal
  introAudioUrl: "assets/web/intro-carta.mp3",
  musicTitle: "Mi Canción Especial",
  musicSubtitle: "Amor — Emmanuel Cortes",
  audioUrl: "assets/web/amor-emmanuel-cortes.mp3",

  // Proclama en el Hero
  heroSynopsis:
    "Con la bendición de Dios y el amor de mi familia, comienza una nueva etapa en mi vida. Te invito a celebrar conmigo mis XV años en una noche inolvidable.",

  // Mensaje de bienvenida y padres
  welcomeTitle: "Un Nuevo Capítulo Comienza",
  welcomeMessage:
    "Los sueños se forjan con honor, valentía y el amor incondicional de quienes caminan a nuestro lado. Será un verdadero privilegio contar con tu presencia en esta velada tan especial.",
  parentsTitle: "Con La Bendición De Mis Padres",
  fatherName: "Christian Tola Beltrán",
  motherName: "Cristina Mendez Quiroga",

  // Fecha y hora del evento (Sábado 09 de enero del 2027 - 19:00 pm)
  eventDateISO: "2027-01-09T19:00:00",
  eventDayName: "Sábado",
  eventDayNumber: "09",
  eventMonthName: "Enero",
  eventYear: 2027,
  eventMonthIndex: 0, // 0 = Enero
  eventTimeLabel: "19:00 PM",

  // Lugar del evento y enlace exacto de Google Maps
  venueSectionTitle: "Lugar del Evento",
  venueName: "Salón de Recepción",
  venueAddress: "R/27 entre 3 y 4 anillo C/1 B/Ende #21",
  mapsUrl: "https://maps.google.com/?q=-17.753498,-63.183674",

  // Itinerario del evento
  itineraryTitle: "Itinerario",
  itinerary: [
    { time: "19:00 PM", title: "Recepción", desc: "Bienvenida oficial a todos los invitados", icon: "crown" },
    { time: "20:00 PM", title: "Bus Fiestero", desc: "Recorrido festivo y alegría sobre ruedas", icon: "bus" },
    { time: "21:30 PM", title: "Vals", desc: "El momento más especial de la noche", icon: "music" },
    { time: "22:00 PM", title: "Cena", desc: "Banquete real para compartir en familia", icon: "utensils" },
    { time: "23:00 PM", title: "Hora Loca", desc: "Música, luces y celebración sin límites", icon: "sparkles" }
  ],

  // Código de vestimenta
  dressCodeTitle: "Código de Vestimenta",
  dressCodeMain: "Formal",
  dressCodeSub: "Traje formal / Vestimenta de gala",
  reservedColorsNote: "Se reserva el color rojo exclusivamente para el quinceañero",

  // Mensaje final y confirmación WhatsApp (+591 67871137)
  closingMessage:
    "El gran día por fin se acerca y tu presencia será el mejor regalo para hacer de esta noche un recuerdo eterno. Por favor, confirma tu asistencia para reservar tu lugar.",
  whatsappPhone: "59167871137",
  whatsappDirectLink: ""
};

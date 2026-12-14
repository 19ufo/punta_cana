/* ==========================================================================
   Datos Verificados de Viaje — Punta Cana & Bahia Principe
   ========================================================================== */

window.TRIP_DATA = {
  SUB_HOTELS: [
    {
      id: "grand-punta-cana",
      name: "Bahia Principe Grand Punta Cana",
      note: "Familiar · Ubicación central cerca de la playa, piscinas principales y restaurantes."
    },
    {
      id: "grand-bavaro",
      name: "Bahia Principe Grand Bávaro",
      note: "Familiar · Amplias áreas verdes, excelente relación calidad-precio y acceso rápido a Playa Bávaro."
    },
    {
      id: "grand-aquamarine",
      name: "Bahia Principe Grand Aquamarine",
      note: "Solo Adultos (+18) · Ambiente relajado, piscina exclusiva y acceso a instalaciones del complejo Grand."
    },
    {
      id: "luxury-ambar",
      name: "Bahia Principe Escape Ambar (Solo Adultos +18)",
      note: "Solo Adultos (+18) · Categoría Escape / Luxury frente al mar, 4 cenas a la carta incluidas y acceso a restaurantes del complejo."
    },
    {
      id: "luxury-esmeralda",
      name: "Bahia Principe Luxury Esmeralda",
      note: "Familiar Luxury · Renovado, frente a la playa y con acceso preferente a restaurantes del complejo."
    },
    {
      id: "fantasia",
      name: "Bahia Principe Fantasia Punta Cana",
      note: "Familiar Temático · Ideal con niños, castillos icónicos, parque acuático y espectáculos nocturnos."
    }
  ],

  QUICK_LINKS: [
    {
      title: "E-Ticket RD (Oficial)",
      subtitle: "Formulario migratorio obligatorio de entrada y salida. Es 100% gratuito.",
      badge: "Obligatorio · Gratis",
      badgeClass: "badge-obligatorio",
      url: "https://eticket.migracion.gob.do/"
    },
    {
      title: "Bahia Principe Web & Check-In",
      subtitle: "Portal oficial para gestionar tu reserva y hacer pre-check-in online.",
      badge: "Hotel Oficial",
      badgeClass: "badge-recomendado",
      url: "https://www.bahia-principe.com/es/"
    },
    {
      title: "App Bahia Principe (Android)",
      subtitle: "Reserva cenas a la carta, mira mapas del resort y pide asistencia.",
      badge: "Google Play",
      badgeClass: "badge-recomendado",
      url: "https://play.google.com/store/apps/details?id=com.pinero.bahiaprincipe"
    },
    {
      title: "App Bahia Principe (iPhone / iOS)",
      subtitle: "Descarga oficial para iPhone/iPad (busca Bahia Principe Hotels).",
      badge: "App Store",
      badgeClass: "badge-recomendado",
      url: "https://apps.apple.com/us/search?term=Bahia%20Principe%20Hotels"
    },
    {
      title: "Check-Mig Colombia",
      subtitle: "Obligatorio al volar desde Bogotá (BOG) con Wingo: llénalo entre 72h y 1h antes del vuelo.",
      badge: "Obligatorio · Vuelo desde BOG",
      badgeClass: "badge-obligatorio",
      url: "https://apps.migracioncolombia.gov.co/pre-registro/public/preregistro.jsf"
    },
    {
      title: "Aeropuerto de Punta Cana (PUJ)",
      subtitle: "Consulta terminales, horarios de llegada y mapa oficial de PUJ.",
      badge: "Info Vuelos",
      badgeClass: "badge-tip",
      url: "https://www.puntacanainternationalairport.com/"
    }
  ],

  CHECKLIST_SECTIONS: [
    {
      id: "tramites",
      title: "Trámites y Documentos",
      window: "Días 7 a 4 antes del vuelo",
      icon: "doc",
      tasks: [
        {
          id: "pasaporte-vigente",
          title: "Verificar vigencia y estado físico del pasaporte",
          priority: "obligatorio",
          description: "Asegúrate de que todos los pasaportes tengan vigencia válida, páginas libres y estén en perfecto estado (sin hojas sueltas, humedad ni roturas).",
          hint: "Consejo de tu asesor: En aeropuertos del Caribe suelen rechazar pasaportes con la cubierta despegada o la lámina de datos dañada. Revísalo hoy mismo."
        },
        {
          id: "eticket-rd",
          title: "Completar el E-Ticket de República Dominicana (Entrada y Salida)",
          priority: "obligatorio",
          description: "Es obligatorio para abordar el avión y pasar migración. Debes llenar 2 formularios: uno de ENTRADA y otro de SALIDA. Cada uno genera un código QR diferente.",
          hint: "Cuidado con estafas: El E-Ticket oficial es 100% GRATIS. Si una página te pide tarjeta de crédito, ciérrala. Puedes registrar hasta 7 familiares juntos y guardar ambos QR en captura de pantalla + PDF.",
          links: [
            { label: "Ir al E-Ticket Oficial (Gratis)", url: "https://eticket.migracion.gob.do/", external: true }
          ]
        },
        {
          id: "checkmig-co",
          title: "Completar Check-Mig (obligatorio saliendo desde Bogotá BOG)",
          priority: "obligatorio",
          description: "Como tu vuelo Wingo 7024 sale desde Bogotá El Dorado (BOG), Migración Colombia exige el pre-registro Check-Mig entre 72 horas y 1 hora antes del vuelo.",
          hint: "Guarda el comprobante en PDF o captura de pantalla junto con tu pasaporte y los 2 QR del E-Ticket de República Dominicana.",
          links: [
            { label: "Portal Check-Mig Oficial", url: "https://apps.migracioncolombia.gov.co/pre-registro/public/preregistro.jsf", external: true }
          ]
        },
        {
          id: "seguro-medico",
          title: "Contratar Asistencia Médica / Seguro de Viaje",
          priority: "recomendado",
          description: "En Punta Cana una consulta médica o urgencia en clínica privada turística es costosa. Verifica si tu tarjeta de crédito ya incluye asistencia internacional vigente o adquiere un plan económico.",
          hint: "Si tu tarjeta ofrece seguro gratis, llama al banco o descarga el certificado PDF antes de viajar para tenerlo a la mano.",
          links: [
            { label: "Ver cotización en Adicionales", url: "adicionales.html#esenciales", external: false }
          ]
        },
        {
          id: "carpeta-offline",
          title: "Guardar carpeta offline + copias impresas de documentos",
          priority: "obligatorio",
          description: "Reúne en una carpeta sin conexión en tu celular (y una copia impresa) los pasaportes, reserva del Bahia Principe, tiquetes aéreos, los 2 QR del E-Ticket, póliza y voucher de transporte.",
          hint: "En la zona de migración de PUJ a veces no hay señal celular ni Wi-Fi estable. Tener los QR en capturas de pantalla te ahorra estrés."
        },
        {
          id: "aviso-banco",
          title: "Notificar viaje internacional a tu banco y habilitar tarjetas",
          priority: "recomendado",
          description: "Activa el aviso de viaje en la app de tu banco para evitar bloqueos preventivos por compras en dólares o pesos dominicanos.",
          hint: "Lleva idealmente 2 medios de pago distintos (ej. débito + crédito) por seguridad."
        }
      ]
    },
    {
      id: "hotel",
      title: "Hotel Bahia Principe y Transporte",
      window: "Días 5 a 3 antes del vuelo",
      icon: "palm",
      tasks: [
        {
          id: "reservar-transporte",
          title: "Reservar Transporte Privado Aeropuerto PUJ ⇄ Bahia Principe",
          priority: "recomendado",
          description: "Asegura tu traslado legal puerta a puerta con un operador verificado. El complejo Bahia Principe queda a 25–35 minutos del aeropuerto PUJ.",
          hint: "Para alguien con poca experiencia viajando, pre-reservar un traslado privado es la mejor inversión: el chofer monitorea tu vuelo y te espera con tu nombre afuera.",
          links: [
            { label: "Elegir proveedor legal y cotizar", url: "adicionales.html#transporte", external: false }
          ]
        },
        {
          id: "confirmar-subhotel",
          title: "Confirmar traslado directo a Bahia Principe Escape Ambar",
          priority: "obligatorio",
          description: "El complejo en Punta Cana tiene 6 hoteles y cada uno cuenta con su propio lobby. Indica explícitamente 'Bahia Principe Escape Ambar' (Solo Adultos) a tu conductor o empresa de traslado.",
          hint: "Tu vuelo Wingo 7024 aterriza en PUJ a las 5:32 PM del lunes 14; pasarle el nombre exacto 'Bahia Principe Escape Ambar' te evita vueltas innecesarias para llegar antes de tu cena de las 8:30 PM.",
        },
        {
          id: "pre-checkin-hotel",
          title: "Realizar el Pre-Check-In Online de Bahia Principe",
          priority: "recomendado",
          description: "Disponible normalmente desde 10 días antes de tu llegada. Agiliza muchísimo la fila en recepción al llegar cansado del aeropuerto.",
          hint: "Ten a la mano tu código de localizador de reserva y los datos de pasaporte de todos los huéspedes.",
          links: [
            { label: "Web Oficial Bahia Principe", url: "https://www.bahia-principe.com/es/", external: true }
          ]
        },
        {
          id: "app-cenas",
          title: "Guardar capturas de tus 4 Cenas a la Carta ya reservadas",
          priority: "recomendado",
          description: "Ya tienes confirmadas las 4 noches en la App Bahia Principe: Portofino (Lun 8:30 PM), Maiko Teppanyaki (Mar 6:30 PM), Steak House M.E.A.T. (Mié 6:30 PM) y Gourmet Limbo (Jue 6:00 PM).",
          hint: "Ten las capturas de las 4 reservas en el celular. Recuerda que Maiko Teppanyaki queda en el bloque Punta Cana (sal ~20 min antes en trencito interno desde Ambar).",
          links: [
            { label: "Ver mis 4 cenas en Agenda", url: "agenda.html#restaurantes", external: false },
            { label: "App Android", url: "https://play.google.com/store/apps/details?id=com.pinero.bahiaprincipe", external: true },
            { label: "App iPhone", url: "https://apps.apple.com/us/search?term=Bahia%20Principe%20Hotels", external: true }
          ]
        }
      ]
    },
    {
      id: "equipaje",
      title: "Equipaje Inteligente para el Resort",
      window: "Días 3 a 2 antes del vuelo",
      icon: "bag",
      tasks: [
        {
          id: "ropa-cenas",
          title: "Empacar ropa semi-formal para tus 4 cenas a la carta",
          priority: "obligatorio",
          description: "Para Portofino, Maiko, M.E.A.T. y Limbo necesitas: 4 camisas con cuello/botones o polo (pueden ser 3 manga larga + 1 polo o repetir una), 2 jeans limpios sin rotos (o pantalón largo oscuro) y zapatos cerrados de cuero deportivos/semiformales. NO hace falta chaqueta ni saco.",
          hint: "En los restaurantes a la carta NO permiten camisetas deportivas, camisillas sin mangas ni chanclas de piscina. Guarda tu mejor camisa y tu jean/pantalón más oscuro para Limbo Gourmet el jueves."
        },
        {
          id: "solar-repelente",
          title: "Preparar protector solar Reef-Safe y repelente (envases ≤ 100 ml)",
          priority: "recomendado",
          description: "Tu tarifa Wingo NO incluye equipaje facturado: TODO bloqueador corporal, facial, aloe vera y repelente que lleves desde Bogotá debe ir en envases de máximo 100 ml dentro de una bolsa transparente resellable de 1 litro.",
          hint: "Si tienes frascos grandes (>100 ml), pásalos hoy a botellitas viajeras ≤100 ml o compra en destino/después de seguridad para evitar que los retengan en El Dorado.",
          links: [
            { label: "Guía de bloqueador ideal", url: "inventario.html#guia-bloqueador", external: false },
            { label: "Agregar al presupuesto", url: "adicionales.html#esenciales", external: false }
          ]
        },
        {
          id: "efectivo-propinas",
          title: "Preparar efectivo en dólares (billetes pequeños de $1 y $5 USD)",
          priority: "recomendado",
          description: "Aunque es Todo Incluido, llevar billetes pequeños facilita dar propinas al conductor, botones, camaristas y meseros si lo deseas, o pagar recuerdos pequeños.",
          hint: "No necesitas cambiar a pesos dominicanos si solo estarás en el resort y excursiones turísticas; el dólar estadounidense (USD) se acepta en todas partes."
        },
        {
          id: "botiquin-personal",
          title: "Armar botiquín básico y medicamentos personales",
          priority: "recomendado",
          description: "Incluye analgésico, antihistamínico, antidiarreico, sales de rehidratación oral, curitas/banditas y cualquier medicina recetada en su empaque original.",
          hint: "El cambio de clima, el sol fuerte y las comidas nuevas pueden causar malestar leve el primer día; tener botiquín evita pagar precios altos en farmacia turística.",
          links: [
            { label: "Ver Botiquín Completo", url: "inventario.html#salud-botiquin", external: false }
          ]
        },
        {
          id: "extras-punta-cana",
          title: "Empacar los 'imprescindibles secretos' de Punta Cana",
          priority: "tip",
          description: "Vaso térmico (tumbler) para mantener frías tus bebidas en la piscina/playa, funda impermeable para el celular, 2–3 trajes de baño, gafas de sol y sombrero/gorra.",
          hint: "Los vasos plásticos de la piscina son pequeños y se calientan rápido con el sol. El barman con gusto te servirá tu bebida en tu vaso térmico."
        },
        {
          id: "energia-adaptador",
          title: "Revisar cargadores, power bank y voltaje (110V Tipo A/B)",
          priority: "tip",
          description: "República Dominicana usa electricidad de 110V con enchufe americano plano (Tipo A/B), igual que Colombia, México, Perú y EE. UU.",
          hint: "Si viajas desde Europa, Argentina, Chile o Uruguay, empaca adaptador universal de clavija plana. Lleva siempre tu batería portátil (power bank) en el equipaje de mano."
        }
      ]
    },
    {
      id: "aeropuerto",
      title: "Últimas 48 Horas y Día del Vuelo",
      window: "48h antes hasta llegar al hotel",
      icon: "plane",
      tasks: [
        {
          id: "checkin-aerolinea",
          title: "Revisar tarjetas de embarque Wingo (7024 y 7027) y regla de cabina",
          priority: "obligatorio",
          description: "Tus vuelos confirmados: Ida Wingo 7024 (Lun 14 · BOG 13:45 → PUJ 17:32) y Vuelta Wingo 7027 (Vie 18 · PUJ 13:46 → BOG 15:30). Esta tarifa NO incluye equipaje facturado: todo va en cabina.",
          hint: "Descarga las tarjetas de embarque que llegan en el segundo email de Wingo y preséntate 3 horas antes en el aeropuerto (10:45 AM en El Dorado BOG y ~10:45 AM en PUJ)."
        },
        {
          id: "activar-esim",
          title: "Instalar o activar tu eSIM / Roaming antes de despegar",
          priority: "recomendado",
          description: "Configura tu eSIM (Airalo o Holafly) con Wi-Fi en casa antes de salir para que apenas aterrices en Punta Cana puedas escribirle a tu conductor por WhatsApp.",
          hint: "El resort tiene Wi-Fi gratuito, pero en el aeropuerto PUJ tener tus propios datos agiliza el encuentro con el traslado.",
          links: [
            { label: "Comparar opciones de eSIM", url: "adicionales.html#esenciales", external: false }
          ]
        },
        {
          id: "equipaje-mano",
          title: "Organizar equipaje de cabina para cambio rápido al llegar a Ambar",
          priority: "tip",
          description: "Como viajas solo con equipaje de cabina y llegas a PUJ a las 5:32 PM (~7:00 PM al hotel), pon arriba 1 camisa, jean/pantalón y zapatos de cuero para ducharte y entrar puntual a Portofino a las 8:30 PM.",
          hint: "Agrupa en una bolsa transparente de 1 L todos los líquidos/cremas (≤ 100 ml cada envase) y ten a la mano pasaporte, Check-Mig, 2 QR del E-Ticket y tarjetas de embarque."
        },
        {
          id: "protocolo-llegada-puj",
          title: "Aplicar el protocolo anti-estrés al aterrizar en PUJ",
          priority: "obligatorio",
          description: "Al salir de migración y aduana, cruzarás un pasillo lleno de vendedores de excursiones, taxis informales y tiempos compartidos muy insistentes.",
          hint: "Sonríe, di 'Gracias, ya me esperan afuera' y sigue caminando sin detenerte hasta la zona exterior oficial donde está el cartel con tu nombre o logo de tu empresa de traslado."
        }
      ]
    }
  ],

  FIRST_TIMER_GUIDES: [
    {
      id: "guia-estafas",
      title: "Alertas Anti-Estafas para Primerizos",
      icon: "shield",
      bullets: [
        "<strong>E-Ticket falso:</strong> El único sitio oficial es <em>eticket.migracion.gob.do</em> y es 100% gratuito. Nunca pagues por llenarlo.",
        "<strong>Pasillo de salida en PUJ:</strong> Ignora a personas con chalecos parecidos a guías que preguntan a qué hotel vas dentro del aeropuerto para ofrecerte 'tours gratis' o tiempos compartidos.",
        "<strong>Uber en el Aeropuerto PUJ:</strong> Evita pedir Uber al llegar al aeropuerto; hay restricciones sindicales que generan cancelaciones o te obligan a caminar con maletas hasta la carretera."
      ]
    },
    {
      id: "guia-complejo",
      title: "Cómo Moverse en el Complejo Bahia Principe",
      icon: "compass",
      bullets: [
        "<strong>Trencitos internos gratuitos:</strong> El complejo es muy grande. Pasan carritos/trenes internos cada pocos minutos conectando lobbys, playa y Bahia Principe Village.",
        "<strong>Acceso entre hoteles:</strong> Según tu categoría (Grand, Luxury o Fantasia) tendrás acceso a áreas compartidas y bares específicos. Consulta el mapa en la app.",
        "<strong>Bahia Principe Village:</strong> Es la zona comercial y de entretenimiento nocturno dentro del complejo (tiendas, música, bares) sin salir del recinto seguro."
      ]
    },
    {
      id: "guia-dinero",
      title: "Dinero, Propinas y Salud en el Resort",
      icon: "wallet",
      bullets: [
        "<strong>Moneda ideal:</strong> Lleva dólares estadounidenses (USD) en billetes pequeños ($1, $5 y $10). No hace falta cambiar grandes montos a pesos dominicanos.",
        "<strong>Agua segura:</strong> Toma siempre agua embotellada (el hotel la repone gratis todos los días en tu minibar y en todos los bares). Evita tragar agua de la ducha.",
        "<strong>Propinas opcionales:</strong> No son obligatorias, pero $2–$5 USD al botones, $2–$3 USD/día a la camarista y $5 USD por trayecto al chofer son muy apreciados."
      ]
    },
    {
      id: "guia-vestimenta",
      title: "Código de Vestimenta en Cenas a la Carta",
      icon: "sparkles",
      bullets: [
        "<strong>Hombres (Semi-Formal):</strong> Pantalón largo (jean limpio o pantalón fresco de lino/algodón), camisa con cuello o polo con mangas y zapato cerrado o sandalia elegante.",
        "<strong>Mujeres (Semi-Formal):</strong> Vestido casual elegante, falda, pantalón largo o enterizo con sandalias bonitas o zapatos cerrados.",
        "<strong>No permitido en a la carta:</strong> Camisetas sin mangas en hombres, trajes de baño, ropa húmeda, shorts deportivos o chanclas de piscina."
      ]
    }
  ],

  TRANSPORT_PROVIDERS: [
    {
      id: "civitatis",
      name: "Civitatis — Traslados Punta Cana",
      badge: "Mejor Calidad-Precio · 100% Español",
      rating: "9.0 / 10 (Miles de reseñas)",
      vehicle: "Privado (Turismo / Minivan 1–6 pax)",
      oneWayUsd: 33,
      roundTripUsd: 66,
      rangeText: "$31–$35 USD solo ida · $62–$70 USD ida y vuelta",
      highlights: [
        "Precio cerrado por vehículo en línea (sin sorpresas al llegar).",
        "Atención y voucher claros en español, ideal si viajas por primera vez.",
        "Chofer te espera fuera de llegadas con cartel y sigue tu vuelo."
      ],
      primaryUrl: "https://www.civitatis.com/es/republica-dominicana/punta-cana/traslados",
      primaryLabel: "Cotizar en Civitatis"
    },
    {
      id: "dat",
      name: "DAT — Dominican Airport Transfers",
      badge: "Favorito para Bahia Principe",
      rating: "4.9 / 5 (Top TripAdvisor)",
      vehicle: "Van Privada Directa (1–6 pax)",
      oneWayUsd: 45,
      roundTripUsd: 88,
      rangeText: "$40–$50 USD solo ida · $80–$95 USD ida y vuelta",
      highlights: [
        "Empresa dominicana legal especializada en traslados directos a Bahia Principe.",
        "Cero paradas intermedias en otros hoteles; directo a tu lobby exacto.",
        "Permite solicitar silla infantil al reservar y ofrece puntualidad sobresaliente."
      ],
      primaryUrl: "https://dominicanairporttransfers.com/",
      primaryLabel: "Reservar en DAT"
    },
    {
      id: "amstar",
      name: "Amstar DMC",
      badge: "Respaldo Corporativo · Privado o Shuttle",
      rating: "4.7 / 5 (Operador Oficial RD)",
      vehicle: "Van Privada (1–6 pax) o Compartido",
      oneWayUsd: 50,
      roundTripUsd: 98,
      rangeText: "Privado $45–$55 solo ida · Compartido desde ~$18–$22/pax",
      highlights: [
        "Uno de los operadores receptivos legales más grandes y seguros del Caribe.",
        "Personal uniformado muy fácil de identificar afuera de la terminal PUJ.",
        "Flota moderna con aire acondicionado y seguimiento automático de vuelos."
      ],
      primaryUrl: "https://www.amstardmc.com/",
      primaryLabel: "Ver Amstar DMC"
    },
    {
      id: "cocotours",
      name: "Cocotours",
      badge: "Tradición Local (+25 años)",
      rating: "4.8 / 5 (Seguridad y Puntualidad)",
      vehicle: "Minivan Privada (1–6 pax)",
      oneWayUsd: 46,
      roundTripUsd: 90,
      rangeText: "$42–$52 USD solo ida · $84–$100 USD ida y vuelta",
      highlights: [
        "Operador turístico licenciado en República Dominicana con más de 25 años.",
        "Conductores bilingües y soporte por WhatsApp ante demoras de vuelo.",
        "Tarifas transparentes por vehículo directo al complejo Bávaro / Arena Gorda."
      ],
      primaryUrl: "https://www.cocotours.com/",
      primaryLabel: "Cotizar en Cocotours"
    },
    {
      id: "viator-gyg",
      name: "Viator / GetYourGuide",
      badge: "Cancelación Flexible 24h",
      rating: "4.8 / 5 (Garantía Global)",
      vehicle: "Transfer Privado Directo (1–6 pax)",
      oneWayUsd: 42,
      roundTripUsd: 84,
      rangeText: "$35–$50 USD solo ida · $70–$95 USD ida y vuelta",
      highlights: [
        "Respaldo internacional de pago y cancelación gratuita hasta 24h antes.",
        "Reseñas verificadas de otros viajeros que fueron al mismo complejo.",
        "Ideal si prefieres centralizar traslado y excursiones en una sola app."
      ],
      primaryUrl: "https://www.viator.com/Punta-Cana-tours/Transfers-and-Ground-Transport/d794-g15",
      primaryLabel: "Ver en Viator",
      secondaryUrl: "https://www.getyourguide.com/punta-cana-l411/airport-transfers-tc196/",
      secondaryLabel: "Ver en GetYourGuide"
    }
  ],

  ADDITIONAL_ITEMS: [
    {
      id: "seguro-viaje",
      category: "esenciales",
      title: "Seguro de Viaje / Asistencia Médica (5–7 días)",
      pricingType: "per_person",
      defaultPriceUsd: 35,
      rangeText: "$25–$45 USD por persona",
      defaultIncluded: true,
      tip: "Antes de pagar, revisa si tu tarjeta de crédito ya incluye asistencia médica internacional gratis; si no, cotiza aquí.",
      links: [
        { label: "Assist Card", url: "https://www.assistcard.com/" },
        { label: "IATI Seguros", url: "https://www.iatiseguros.com/" }
      ]
    },
    {
      id: "esim-datos",
      category: "esenciales",
      title: "Internet Móvil (eSIM República Dominicana)",
      pricingType: "per_person",
      defaultPriceUsd: 18,
      rangeText: "Airalo ~$9–$18 (por GB) · Holafly ~$29–$34 (ilimitado 7d)",
      defaultIncluded: true,
      tip: "El hotel tiene Wi-Fi incluido, así que un plan de 3–5 GB suele alcanzar perfecto para aeropuerto, WhatsApp y excursiones.",
      links: [
        { label: "Airalo", url: "https://www.airalo.com/" },
        { label: "Holafly", url: "https://esim.holafly.com/" }
      ]
    },
    {
      id: "kit-solar-farmacia",
      category: "esenciales",
      title: "Kit Playa y Botiquín (Bloqueador Reef-Safe, Repelente, After-Sun)",
      pricingType: "per_group",
      defaultPriceUsd: 40,
      rangeText: "$30–$50 USD comprando antes de viajar",
      defaultIncluded: true,
      tip: "Cómpralo en tu ciudad antes de volar; en las tiendas del resort suelen costar entre el doble y el triple."
    },
    {
      id: "accesorios-playa",
      category: "esenciales",
      title: "Accesorios Útiles (Vaso térmico, funda impermeable, adaptador)",
      pricingType: "per_group",
      defaultPriceUsd: 30,
      rangeText: "$20–$40 USD estimado",
      defaultIncluded: true,
      tip: "Un vaso térmico (tumbler) mantiene las bebidas frías bajo el sol. La funda impermeable cuida tu celular en playa y piscina."
    },
    {
      id: "fondo-propinas",
      category: "esenciales",
      title: "Efectivo para Propinas (Billetes de $1 y $5 USD)",
      pricingType: "per_group",
      defaultPriceUsd: 50,
      rangeText: "$40–$70 USD por estancia",
      defaultIncluded: true,
      tip: "Opcional pero muy valorado: ~$5 por trayecto al chofer, $2–$5 botones, $2–$3/día camarista, $1–$5 a meseros."
    },
    {
      id: "isla-saona",
      category: "excursiones",
      title: "Excursión Isla Saona (Catamarán + Piscina Natural + Almuerzo)",
      pricingType: "per_person",
      defaultPriceUsd: 85,
      rangeText: "$70–$95 USD por persona (tour clásico)",
      defaultIncluded: false,
      tip: "La excursión más emblemática de Punta Cana. Dura todo el día e incluye recogida directa en Bahia Principe.",
      links: [
        { label: "Civitatis Punta Cana", url: "https://www.civitatis.com/es/punta-cana/" },
        { label: "Viator Punta Cana", url: "https://www.viator.com/Punta-Cana/d794-ttd" }
      ]
    },
    {
      id: "scape-park",
      category: "excursiones",
      title: "Scape Park & Hoyo Azul (Cap Cana — Cenote y Tirolesas)",
      pricingType: "per_person",
      defaultPriceUsd: 135,
      rangeText: "$129–$140 USD por persona (Full Admission)",
      defaultIncluded: false,
      tip: "Parque eco-aventura de primer nivel con el famoso cenote azul turquesa. Suele incluir traslado reservando en web oficial.",
      links: [
        { label: "Scape Park Oficial", url: "https://www.scapepark.com/" }
      ]
    },
    {
      id: "buggies-macao",
      category: "excursiones",
      title: "Tour en Buggies a Playa Macao + Cueva Indígena",
      pricingType: "per_group",
      defaultPriceUsd: 55,
      rangeText: "$45–$65 USD por buggy (1–2 personas)",
      defaultIncluded: false,
      tip: "Aventura de medio día por caminos rurales y playa virgen. Lleva ropa que puedas ensuciar con barro, gafas y pañuelo.",
      links: [
        { label: "Ver en Civitatis", url: "https://www.civitatis.com/es/punta-cana/" }
      ]
    },
    {
      id: "coco-bongo",
      category: "excursiones",
      title: "Noche en Coco Bongo Punta Cana (Show + Barra Libre)",
      pricingType: "per_person",
      defaultPriceUsd: 95,
      rangeText: "$85–$115 USD por persona",
      defaultIncluded: false,
      tip: "Espectáculo nocturno estilo Las Vegas con música y acrobacias; la mayoría de entradas incluyen traslado ida y vuelta al hotel.",
      links: [
        { label: "Coco Bongo Oficial", url: "https://www.cocobongo.com/" }
      ]
    },
    {
      id: "souvenirs-spa",
      category: "excursiones",
      title: "Souvenirs, Café/Cacao, Fotos o Spa en Bahia Principe",
      pricingType: "per_group",
      defaultPriceUsd: 60,
      rangeText: "$50–$100 USD presupuesto libre",
      defaultIncluded: false,
      tip: "Reserva un pequeño monto por si te animas a traer café dominicano, chocolate artesanal, mamajuana o darte un masaje."
    }
  ],

  CURRENCIES: {
    USD: { code: "USD", symbol: "$", label: "USD ($)", defaultRate: 1 },
    COP: { code: "COP", symbol: "$", label: "COP (Peso Col.)", defaultRate: 4200 },
    MXN: { code: "MXN", symbol: "$", label: "MXN (Peso Mex.)", defaultRate: 20 },
    PEN: { code: "PEN", symbol: "S/", label: "PEN (Sol)", defaultRate: 3.75 },
    EUR: { code: "EUR", symbol: "€", label: "EUR (€)", defaultRate: 0.93 }
  },

  RESORT_DINING_QUOTA: {
    "grand-punta-cana": {
      tier: "Grand",
      aLaCarteLimit: 3,
      summary: "En tu estancia de 4 noches (categoría Grand) tienes incluidas 3 cenas a la carta con reserva previa + acceso libre ilimitado al Buffet Principal todas las noches. Ideal: Buffet la Noche 1 de llegada y 3 cenas temáticas de martes a jueves."
    },
    "grand-bavaro": {
      tier: "Grand",
      aLaCarteLimit: 3,
      summary: "En tu estancia de 4 noches (categoría Grand) tienes incluidas 3 cenas a la carta con reserva previa + acceso libre ilimitado al Buffet Principal todas las noches. Ideal: Buffet la Noche 1 de llegada y 3 cenas temáticas de martes a jueves."
    },
    "grand-aquamarine": {
      tier: "Grand (Solo Adultos)",
      aLaCarteLimit: 3,
      summary: "En tu estancia de 4 noches (Grand Aquamarine +18) tienes incluidas 3 cenas a la carta con reserva previa + acceso libre al Buffet Principal. Recomendación: Buffet tranquilo la primera noche y 3 restaurantes temáticos de martes a jueves."
    },
    "fantasia": {
      tier: "Fantasia",
      aLaCarteLimit: 3,
      summary: "En tu estancia de 4 noches (Fantasia) cuentas con 3 cenas a la carta incluidas con reserva + Buffet Principal ilimitado. Tip: Reserva rápido el Teppanyaki o el Steakhouse el mismo lunes al hacer check-in."
    },
    "luxury-ambar": {
      tier: "Escape / Luxury (Solo Adultos)",
      aLaCarteLimit: 4,
      summary: "¡4 noches ya reservadas en Bahia Principe Escape Ambar! Tienes confirmados Portofino (Lun 8:30 PM), Maiko Teppanyaki (Mar 6:30 PM), Steak House M.E.A.T. (Mié 6:30 PM) y Gourmet Limbo (Jue 6:00 PM), además de acceso libre al Buffet y áreas del complejo."
    },
    "luxury-esmeralda": {
      tier: "Luxury (Familiar)",
      aLaCarteLimit: 4,
      summary: "¡Ventaja Luxury! Tu categoría incluye cenas a la carta ilimitadas durante las 4 noches (con reserva previa) y acceso preferente a restaurantes dentro del complejo."
    }
  },

  RESTAURANTS: [
    {
      id: "portofino",
      name: "Italiano Portofino (Ambar)",
      cuisine: "Italiano Tradicional · Bloque Ambar",
      urgency: "Reservado · Lun 8:30 PM",
      urgencyClass: "badge-recomendado",
      dressCode: "Semi-formal (pantalón largo/jean limpio sin rotos, camisa con cuello o polo y zapato cerrado de cuero)",
      hours: "6:00 PM – 10:00 PM",
      tip: "Ubicado dentro del mismo Bahia Principe Escape Ambar. Ideal para la Noche 1 tras llegar del vuelo Wingo 7024 (~7:00 PM en hotel)."
    },
    {
      id: "mikado",
      name: "Japonés Maiko - Tepanyaki (Punta Cana)",
      cuisine: "Japonés · Show en plancha · Bloque Punta Cana",
      urgency: "Reservado · Mar 6:30 PM",
      urgencyClass: "badge-obligatorio",
      dressCode: "Semi-formal (pantalón largo/jean limpio, camisa con cuello o polo y zapato cerrado de cuero)",
      hours: "5:30 PM – 10:00 PM",
      tip: "Está en el sector Grand Punta Cana (fuera de Ambar). Salgan ~20 min antes (6:05–6:10 PM) para tomar el trencito interno y llegar puntuales a la plancha."
    },
    {
      id: "meat",
      name: "Steak House M.E.A.T. (Ambar)",
      cuisine: "Carnes a la Parrilla · Bloque Ambar",
      urgency: "Reservado · Mié 6:30 PM",
      urgencyClass: "badge-recomendado",
      dressCode: "Semi-formal (pantalón largo/jean limpio, camisa con cuello o polo y zapato cerrado de cuero)",
      hours: "6:00 PM – 10:00 PM",
      tip: "Steakhouse exclusivo de Ambar con excelentes cortes a la parrilla. Perfecto para combinar después con paseo nocturno en Bahia Principe Village."
    },
    {
      id: "limbo",
      name: "Gourmet Limbo (Ambar)",
      cuisine: "Gourmet de Autor · Bloque Ambar",
      urgency: "Reservado · Jue 6:00 PM",
      urgencyClass: "badge-gold",
      dressCode: "Semi-formal elegante (el más estricto: pantalón oscuro/jean impecable, camisa con cuello/botones y zapato cerrado de cuero; no camiseta deportiva)",
      hours: "6:00 PM – 10:00 PM",
      tip: "El restaurante más elegante de Escape Ambar, ideal para la cena de despedida. Guarda aquí tu mejor camisa y pantalón más sobrio."
    },
    {
      id: "buffet",
      name: "Buffet Principal del Hotel",
      cuisine: "Internacional · Estaciones en vivo",
      urgency: "Sin reserva previa",
      urgencyClass: "badge-recomendado",
      dressCode: "Casual limpio (ropa seca, camiseta con mangas y calzado)",
      hours: "7:00 AM – 10:00 PM",
      tip: "Ideal para desayunos y almuerzos sin prisa, o como respaldo si un vuelo se retrasa. No permiten camisetas sin mangas ni trajes de baño mojados."
    },
    {
      id: "el-olivo",
      name: "El Olivo Gourmet",
      cuisine: "Mediterráneo Gourmet",
      urgency: "Alternativa",
      urgencyClass: "badge-tip",
      dressCode: "Semi-formal elegante",
      hours: "5:30 PM – 10:00 PM",
      tip: "Ambiente íntimo, platillos cuidados y servicio tranquilo en el complejo."
    },
    {
      id: "capriccio",
      name: "Capriccio",
      cuisine: "Italiano Tradicional",
      urgency: "Alternativa",
      urgencyClass: "badge-tip",
      dressCode: "Semi-formal",
      hours: "5:30 PM – 10:00 PM",
      tip: "Pastas frescas, pizzas artesanales, risottos y tiramisú en el complejo."
    },
    {
      id: "garden-grill",
      name: "Garden Grill / Steakhouse",
      cuisine: "Carnes a la Parrilla",
      urgency: "Alternativa",
      urgencyClass: "badge-tip",
      dressCode: "Semi-formal",
      hours: "5:30 PM – 10:00 PM",
      tip: "Cortes a la brasa, costillas y guarniciones clásicas."
    },
    {
      id: "tequila",
      name: "Tequila",
      cuisine: "Mexicano",
      urgency: "Recomendado",
      urgencyClass: "badge-recomendado",
      dressCode: "Semi-formal",
      hours: "5:30 PM – 10:00 PM",
      tip: "Tacos, fajitas, guacamole y margaritas dentro del complejo."
    },
    {
      id: "the-greek",
      name: "The Greek",
      cuisine: "Griego y Mediterráneo",
      urgency: "Recomendado",
      urgencyClass: "badge-tip",
      dressCode: "Semi-formal",
      hours: "5:30 PM – 10:00 PM",
      tip: "Sabores frescos del Egeo (gyros, moussaka, ensaladas y mariscos) para variar del menú típico de hotel."
    },
    {
      id: "fish-market",
      name: "Fish Market",
      cuisine: "Pescados y Mariscos",
      urgency: "Recomendado",
      urgencyClass: "badge-tip",
      dressCode: "Semi-formal",
      hours: "5:30 PM – 10:00 PM",
      tip: "Especializado en pescados frescos y frutos del mar caribeños, ideal si amas los mariscos."
    },
    {
      id: "thali",
      name: "Thali",
      cuisine: "Cocina India",
      urgency: "Joya escondida",
      urgencyClass: "badge-tip",
      dressCode: "Semi-formal",
      hours: "5:30 PM – 10:00 PM",
      tip: "Currys aromáticos y pan naan recién hecho. Suele tener mejor disponibilidad de horarios."
    }
  ],

  DINNER_TIMES: ["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"],

  NIGHTS_DEFAULT: {
    "noche-1": {
      id: "noche-1",
      dayLabel: "Lunes 14 Dic · Noche 1",
      roleLabel: "Cena a la Carta #1 · Llegada en Ambar",
      restaurantId: "portofino",
      time: "8:30 PM",
      reserved: true
    },
    "noche-2": {
      id: "noche-2",
      dayLabel: "Martes 15 Dic · Noche 2",
      roleLabel: "Cena a la Carta #2 · Show Teppanyaki",
      restaurantId: "mikado",
      time: "6:30 PM",
      reserved: true
    },
    "noche-3": {
      id: "noche-3",
      dayLabel: "Miércoles 16 Dic · Noche 3",
      roleLabel: "Cena a la Carta #3 · Cortes a la Parrilla",
      restaurantId: "meat",
      time: "6:30 PM",
      reserved: true
    },
    "noche-4": {
      id: "noche-4",
      dayLabel: "Jueves 17 Dic · Noche 4",
      roleLabel: "Cena a la Carta #4 · Despedida Gourmet",
      restaurantId: "limbo",
      time: "6:00 PM",
      reserved: true
    }
  },

  AGENDA_DAYS: [
    {
      id: "lun-14",
      shortLabel: "Lun 14",
      dateLabel: "Lunes 14 Dic · Día 1",
      title: "Vuelo Wingo 7024 (BOG → PUJ), Llegada a Escape Ambar y Cena en Portofino",
      wakeUp: "El Dorado 10:45 AM · Vuelo 1:45 PM – 5:32 PM (PUJ)",
      outfit: "Cómodo para vuelo + ropa semi-formal a mano en cabina para las 8:30 PM",
      advisorNote: "Al viajar con Wingo sin maleta en bodega no esperas banda en PUJ y sales más rápido. Llegarás a Escape Ambar cerca de las 7:00 PM con habitación ya lista: ducha rápida y a disfrutar Portofino a las 8:30 PM.",
      blocks: [
        {
          id: "lun-1",
          time: "10:45 AM",
          title: "Llegar al Aeropuerto El Dorado (BOG) — 3h antes de Wingo 7024",
          detail: "Tarifa SIN equipaje facturado (solo cabina). Ten a la mano: pasaporte vigente, Check-Mig Colombia, QR del E-Ticket RD (entrada), tarjetas de embarque del 2.º email de Wingo y líquidos ≤ 100 ml en bolsa transparente."
        },
        {
          id: "lun-2",
          time: "1:45 PM – 5:32 PM",
          title: "Vuelo Wingo 7024 Bogotá (BOG) → Punta Cana (PUJ)",
          detail: "Duración ~2h 47min (+1 hora de diferencia horaria en República Dominicana: despegas 13:45 hora Colombia y aterrizas 17:32 hora Punta Cana). Hidrátate bien en cabina."
        },
        {
          id: "lun-3",
          time: "5:35 PM – 6:55 PM",
          title: "Migración rápida en PUJ (sin espera de bodega) y traslado a Escape Ambar",
          detail: "Presenta el QR del E-Ticket de entrada. Al no esperar maleta documentada, sales directo al pasillo exterior evitando vendedores e indicas a tu traslado: Bahia Principe Escape Ambar (~30 min)."
        },
        {
          id: "lun-4",
          time: "7:00 PM – 8:15 PM",
          title: "Check-in en Escape Ambar, recibir habitación, ducha y cambio semi-formal",
          detail: "Tu habitación ya estará lista al llegar. Guarda pasaportes y efectivo en la caja fuerte, revisa el minibar con agua embotellada y ponte camisa/polo, jean limpio y zapatos de cuero cerrados."
        },
        {
          id: "lun-5",
          time: "8:30 PM",
          nightId: "noche-1",
          title: "Cena a la Carta #1",
          detail: "Está dentro del mismo bloque Ambar, así que llegas caminando en minutos. Disfruta tu primera noche sin afán."
        },
        {
          id: "lun-6",
          time: "10:15 PM",
          title: "Cóctel de bienvenida en Lobby Bar de Ambar y descanso",
          detail: "Brinda por el inicio del viaje y acuéstate temprano para aprovechar Playa Bávaro desde la mañana."
        }
      ]
    },
    {
      id: "mar-15",
      shortLabel: "Mar 15",
      dateLabel: "Martes 15 Dic · Día 2",
      title: "Playa Bávaro, Deportes Acuáticos Gratis y Show Maiko Teppanyaki",
      wakeUp: "Levantarse: 7:30 AM (Hora de oro)",
      outfit: "Día: Pantaloneta baño + bodyarm UV | Noche: Camisa, jean limpio y zapatos de cuero",
      advisorNote: "Entre 8:00 y 11:30 AM el sol es más amable y consigues las mejores palapas frente al mar. Ojo en la noche: Maiko queda en el sector Grand Punta Cana, salgan ~20 minutos antes desde Ambar en trencito interno.",
      blocks: [
        {
          id: "mar-1",
          time: "7:30 AM",
          title: "Levantarse y aplicar protector solar en la habitación",
          detail: "Aplicar el bloqueador 20 minutos antes de salir con el aire acondicionado evita que se escurra con el sudor y protege mucho mejor."
        },
        {
          id: "mar-2",
          time: "8:00 AM",
          title: "Desayuno completo en el Buffet de Ambar",
          detail: "Prueba las frutas tropicales frescas, omelettes preparados al momento, panadería y café dominicano (o mangú si quieres probar sabor local)."
        },
        {
          id: "mar-3",
          time: "8:45 AM",
          title: "Asegurar sombra en Playa Bávaro + Reservar Deporte Gratis",
          detail: "Antes de las 9:00 AM hay excelentes tumbonas bajo palmeras. Pasa por la caseta de deportes acuáticos para apartar tu 1 hora diaria gratuita de Kayak o Paddleboard."
        },
        {
          id: "mar-4",
          time: "9:30 AM – 12:30 PM",
          title: "Mañana de mar turquesa, caminata por Arena Gorda y Kayak",
          detail: "Disfruta el mar con tu bodyarm UV, usa tu hora gratuita de deporte acuático y reaplica protector solar cada 2 horas."
        },
        {
          id: "mar-5",
          time: "12:45 PM",
          title: "Almuerzo fresco y pausa del sol pico (1:00 PM – 3:00 PM)",
          detail: "Almuerza en el buffet o snack bar de playa; aprovecha las horas de radiación más fuerte para descansar bajo sombra con bebidas frías en tu vaso térmico."
        },
        {
          id: "mar-6",
          time: "2:45 PM",
          title: "Piscina exclusiva de Ambar + Swim-Up Bar o siesta reparadora",
          detail: "Disfruta el ambiente Solo Adultos en la piscina con música o date una siesta de 40 minutos para llegar fresco a la noche."
        },
        {
          id: "mar-7",
          time: "5:00 PM",
          title: "Canjear toallas húmedas, ducha y arreglo Semi-Formal",
          detail: "Cambia tus toallas antes de que cierre la caseta (~5:30 PM). Vístete con pantalón largo/jean limpio, camisa con cuello/polo y zapato cerrado de cuero."
        },
        {
          id: "mar-8",
          time: "6:05 PM – 6:10 PM",
          title: "Tomar trencito interno hacia el sector Grand Punta Cana",
          detail: "Tu reserva es en Maiko - Tepanyaki (Punta Cana), que queda fuera del edificio de Ambar. Salgan 20 minutos antes para llegar sin correr."
        },
        {
          id: "mar-9",
          time: "6:30 PM",
          nightId: "noche-2",
          title: "Cena a la Carta #2",
          detail: "Llega 10 minutos antes al lobby del restaurante para ubicar tu mesa en la plancha."
        },
        {
          id: "mar-10",
          time: "8:30 PM",
          title: "Show Nocturno en el Teatro y música en vivo",
          detail: "Disfruta el espectáculo nocturno incluido del resort y un trago tranquilo antes de dormir."
        }
      ]
    },
    {
      id: "mie-16",
      shortLabel: "Mié 16",
      dateLabel: "Miércoles 16 Dic · Día 3",
      title: "100% Disfrute en Escape Ambar, Piscina, Village y Steak House M.E.A.T.",
      hasWednesdaySwitch: true,
      plans: {
        resort: {
          label: "Plan A: 100% Resort Escape Ambar + Village (Tu plan elegido)",
          wakeUp: "Levantarse: 7:45 AM (Ritmo relajado)",
          outfit: "Día: Playa/piscina casual | Noche: Camisa, jean limpio y zapatos de cuero",
          advisorNote: "Como decidieron disfrutar 100% del hotel sin excursiones, hoy es el día perfecto para exprimir deportes incluidos, piscina swim-up bar, spa/hamacas, Steak House M.E.A.T. y Bahia Principe Village.",
          blocks: [
            {
              id: "mie-b1",
              time: "7:45 AM",
              title: "Despertar sin prisa y desayuno delicioso en Ambar",
              detail: "Tómate tu tiempo en el buffet y disfruta un café frente a los jardines."
            },
            {
              id: "mie-b2",
              time: "9:15 AM",
              title: "Deporte acuático gratis (Snorkel / Catamarán) o clase de buceo",
              detail: "Aprovecha tu hora diaria gratuita en la playa o consulta en la piscina el horario de la clase introductoria gratuita de buceo."
            },
            {
              id: "mie-b3",
              time: "11:30 AM",
              title: "Piscina de Ambar, actividades y bar húmedo (Swim-Up Bar)",
              detail: "Pide tu bebida tropical favorita en el swim-up bar en tu vaso térmico y disfruta el ambiente relajado Solo Adultos."
            },
            {
              id: "mie-b4",
              time: "1:15 PM",
              title: "Almuerzo largo y tarde de hamacas, lectura o Bahia Spa",
              detail: "Tarde 100% de desconexión. Si quieres masaje o circuito hidrotermal en Bahia Spa, este es el mejor momento."
            },
            {
              id: "mie-b5",
              time: "5:15 PM",
              title: "Canjear toallas, ducha y arreglo Semi-Formal",
              detail: "Prepárate con calma para tu cena de cortes a la parrilla dentro del mismo Escape Ambar."
            },
            {
              id: "mie-b6",
              time: "6:30 PM",
              nightId: "noche-3",
              title: "Cena a la Carta #3",
              detail: "Disfruta Steak House M.E.A.T. sin salir de tu hotel."
            },
            {
              id: "mie-b7",
              time: "8:30 PM",
              title: "Noche en Bahia Principe Village",
              detail: "Toma el trencito interno gratuito hasta el pueblito comercial y de ocio dentro del complejo: música, bares, helados y tiendas sin salir del recinto seguro."
            }
          ]
        },
        excursion: {
          label: "Plan B: Excursión Día Completo (Solo si cambian de opinión)",
          wakeUp: "Levantarse: 6:45 AM (Día de tour)",
          outfit: "Traje de baño puesto, ropa ligera, gorra, funda impermeable y efectivo USD",
          advisorNote: "Opción de respaldo por si ya estando en el hotel deciden contratar Isla Saona o Scape Park. Ten en cuenta que la cena de M.E.A.T. es a las 6:30 PM.",
          blocks: [
            {
              id: "mie-a1",
              time: "6:45 AM",
              title: "Levantarse y revisar mochila de excursión",
              detail: "Lleva toallas del hotel, bloqueador Reef-Safe, gafas, sandalias cómodas, batería portátil y efectivo en billetes pequeños ($1/$5 USD)."
            },
            {
              id: "mie-a2",
              time: "7:15 AM",
              title: "Desayuno temprano en el Buffet",
              detail: "Desayuna bien e hidrátate antes de que llegue el transporte del tour."
            },
            {
              id: "mie-a3",
              time: "7:45 AM – 5:00 PM",
              title: "Recogida en lobby de Ambar y Excursión",
              detail: "Espera en el lobby de Escape Ambar 10 min antes con tu voucher en el celular."
            },
            {
              id: "mie-a4",
              time: "5:15 PM",
              title: "Regreso a Escape Ambar, ducha rápida y arreglo Semi-Formal",
              detail: "Quítate la sal y arena, aplica after-sun y vístete para las 6:30 PM."
            },
            {
              id: "mie-a5",
              time: "6:30 PM",
              nightId: "noche-3",
              title: "Cena a la Carta #3",
              detail: "Cena relajada en M.E.A.T. para comentar lo mejor del día."
            },
            {
              id: "mie-a6",
              time: "8:30 PM",
              title: "Cóctel nocturno en el Lobby Bar y a dormir",
              detail: "Descansa bien para disfrutar el último día completo en el resort."
            }
          ]
        }
      }
    },
    {
      id: "jue-17",
      shortLabel: "Jue 17",
      dateLabel: "Jueves 17 Dic · Día 4",
      title: "Último Gran Día de Playa, Preparar Regreso y Despedida en Gourmet Limbo",
      wakeUp: "Levantarse: 7:45 AM",
      outfit: "Día: Playa y fotos | Noche: Tu mejor look para Limbo (camisa + pantalón oscuro + zapatos de cuero)",
      advisorNote: "Limbo es el restaurante más elegante de Ambar (y la reserva es a las 6:00 PM). Aprovecha antes para dejar listo el 70% del equipaje de cabina y reconfirmar tu traslado del viernes a las 10:00–10:15 AM.",
      blocks: [
        {
          id: "jue-1",
          time: "7:45 AM",
          title: "Levantarse y disfrutar tu desayuno favorito en Ambar",
          detail: "Disfruta sin prisas todo lo que más te gustó del desayuno buffet."
        },
        {
          id: "jue-2",
          time: "9:00 AM – 12:30 PM",
          title: "Último gran baño en Playa Bávaro y sesión de fotos",
          detail: "Las palmeras inclinadas de la mañana tienen la mejor luz natural para tus recuerdos de Punta Cana."
        },
        {
          id: "jue-3",
          time: "1:00 PM",
          title: "Almuerzo y tarde de piscina tranquila o Spa",
          detail: "Última tarde de descanso total bajo el sol caribeño."
        },
        {
          id: "jue-4",
          time: "3:45 PM",
          title: "Compras en el Village + Confirmar Traslado (10:00–10:15 AM) + Adelantar maleta",
          detail: "Compra café o cacao si deseas (recuerda: sin líquidos >100 ml si no van en Duty Free sellado). Reconfirma por WhatsApp que te recojan el viernes a las 10:00–10:15 AM para Wingo 7027 y deja listo el 70% del equipaje de cabina."
        },
        {
          id: "jue-5",
          time: "4:45 PM",
          title: "Ducha y arreglo elegante para Limbo Gourmet",
          detail: "Ponte tu mejor camisa con cuello/botones, tu jean más oscuro (o pantalón chino/lino) y zapatos de cuero cerrados."
        },
        {
          id: "jue-6",
          time: "6:00 PM",
          nightId: "noche-4",
          title: "Cena a la Carta #4 · Despedida Especial",
          detail: "Brindis por el viaje en Gourmet Limbo dentro de Escape Ambar."
        },
        {
          id: "jue-7",
          time: "8:30 PM",
          title: "Show Fiesta Dominicana / Teatro y despedida nocturna",
          detail: "Disfruta el espectáculo de la noche y cierra tu último día completo con música y buen ambiente."
        }
      ]
    },
    {
      id: "vie-18",
      shortLabel: "Vie 18",
      dateLabel: "Viernes 18 Dic · Día 5",
      title: "Último Amanecer, Check-Out (9:45 AM) y Vuelo Wingo 7027 (PUJ → BOG)",
      wakeUp: "Levantarse: 7:15 AM · Traslado: 10:00–10:15 AM · Vuelo: 1:46 PM",
      outfit: "Ropa cómoda + buzo liviano para avión (todo en cabina, sin bodega)",
      advisorNote: "Tu vuelo Wingo 7027 despega a la 1:46 PM desde PUJ. Debes salir del lobby de Escape Ambar entre 10:00 y 10:15 AM (~3.5h antes), así que harás Check-Out a las 9:45 AM con calma y sin correr.",
      blocks: [
        {
          id: "vie-1",
          time: "7:15 AM",
          title: "Caminata corta de despedida frente al mar de Playa Bávaro",
          detail: "20 minutos disfrutando el amanecer y la tranquilidad de la playa antes del desayuno."
        },
        {
          id: "vie-2",
          time: "7:50 AM",
          title: "Último desayuno buffet en Escape Ambar",
          detail: "Desayuna bien y con calma antes de cerrar el equipaje final."
        },
        {
          id: "vie-3",
          time: "8:45 AM",
          title: "Ducha final, cerrar equipaje de cabina y revisar CAJA FUERTE",
          detail: "Doble chequeo obligatorio: pasaportes, billetera, cargadores, gafas, líquidos ≤ 100 ml en Ziploc, QR del E-Ticket de SALIDA y tarjetas de embarque Wingo 7027 en el celular."
        },
        {
          id: "vie-4",
          time: "9:45 AM",
          title: "Check-Out en recepción de Escape Ambar",
          detail: "Entrega llaves y TODAS las tarjetas de toallas de playa para evitar cobros extra."
        },
        {
          id: "vie-5",
          time: "10:00 AM – 10:15 AM",
          title: "Recogida puntual en lobby de Escape Ambar hacia PUJ",
          detail: "Estate en el lobby 10 minutos antes de la cita con tu chofer. El trayecto a PUJ toma ~30–35 min para llegar ~10:45 AM (3 horas antes del vuelo)."
        },
        {
          id: "vie-6",
          time: "1:46 PM – 3:30 PM",
          title: "Vuelo Wingo 7027 Punta Cana (PUJ) → Bogotá El Dorado (BOG)",
          detail: "Despegas 13:46 hora RD y aterrizas 15:30 hora Colombia (-1 hora de diferencia horaria). ¡Bienvenido de regreso!"
        }
      ]
    }
  ],

  RESORT_TIPS: [
    {
      id: "tip-horarios",
      title: "Horarios de Oro que Debes Conocer",
      icon: "compass",
      bullets: [
        "<strong>Desayuno y sombra:</strong> El buffet abre temprano (~7:00 AM). Levantarte a las 7:30 AM te asegura mejor comida recién hecha y palapas en primera línea antes de las 9:00 AM.",
        "<strong>Sol en diciembre:</strong> En diciembre amanece alrededor de las 7:00 AM y oscurece temprano (~6:05 PM). Aprovecha la playa fuerte entre 9:00 AM y 12:30 PM.",
        "<strong>Cenas y Check-in/Out:</strong> Cenas a la carta operan de 5:30 PM a 10:00 PM. Check-in oficial: 3:00 PM | Check-out límite: 12:00 PM."
      ]
    },
    {
      id: "tip-gratis",
      title: "Deportes y Experiencias Gratis Incluidas",
      icon: "sparkles",
      bullets: [
        "<strong>1 hora diaria gratis en playa:</strong> Kayak, Paddleboard (SUP), equipo de Snorkel y Windsurf (reserva turno temprano en la caseta de playa).",
        "<strong>Piscina y tierra:</strong> Clase introductoria de buceo en la piscina, aquagym, vóley playa, canchas de tenis y gimnasio.",
        "<strong>Entretenimiento nocturno:</strong> Shows diarios en el teatro, música en vivo y acceso al ambiente de Bahia Principe Village."
      ]
    },
    {
      id: "tip-trencitos",
      title: "Domina los Trencitos Internos",
      icon: "palm",
      bullets: [
        "<strong>Complejo gigante:</strong> Bahia Principe Bávaro reúne 6 hoteles en el mismo recinto. Caminar de punta a punta bajo el sol puede tomar 15–20 minutos.",
        "<strong>Úsalos sin pena:</strong> Pasan trencitos/carritos internos gratuitos continuamente por las paradas techadas conectando lobbys, playa y Bahia Principe Village.",
        "<strong>Ubicación rápida:</strong> Revisa el mapa interactivo dentro de la App Bahia Principe para saber qué ruta te lleva directo a tu restaurante de la noche."
      ]
    },
    {
      id: "tip-bebidas",
      title: "Trucos de Bebidas, Toallas y Habitación",
      icon: "bag",
      bullets: [
        "<strong>Tu vaso térmico es rey:</strong> Lleva un vaso térmico (tumbler) al bar de la piscina o playa y pide tu piña colada, mojito o cerveza allí; dura helada el triple de tiempo.",
        "<strong>Toallas de playa:</strong> Canjea las húmedas por secas antes de que cierre la caseta (~5:30 PM) y nunca pierdas la tarjeta de toallas (la cobran al check-out).",
        "<strong>Minibar y agua:</strong> Bebe siempre agua embotellada (incluida gratis cada día en tu cuarto y en todos los bares). Si falta, pídela al servicio de habitación."
      ]
    },
    {
      id: "tip-restaurantes",
      title: "Tus 4 Cenas a la Carta Confirmadas (Escape Ambar)",
      icon: "doc",
      bullets: [
        "<strong>Tus reservas listas:</strong> Lun 8:30 PM Portofino (Ambar) · Mar 6:30 PM Maiko Teppanyaki (Punta Cana) · Mié 6:30 PM M.E.A.T. (Ambar) · Jue 6:00 PM Limbo (Ambar).",
        "<strong>Código Semi-Formal sin saco:</strong> No necesitas chaqueta. Pantalón largo/jean limpio sin rotos, camisa con cuello o polo y zapatos cerrados de cuero deportivos/semiformales. No camisetas deportivas ni chanclas.",
        "<strong>Ojo el martes con Maiko:</strong> Queda en el sector Grand Punta Cana (fuera de Ambar); salgan 20 min antes en trencito interno (~6:05–6:10 PM)."
      ]
    },
    {
      id: "tip-errores",
      title: "Errores Típicos de Primerizos (Evítalos)",
      icon: "shield",
      bullets: [
        "<strong>Quemarte el primer día:</strong> El sol caribeño engaña con la brisa. Reaplica protector FPS 50+ cada 2 horas y descansa de 1:00 a 3:00 PM.",
        "<strong>Olvidar el E-Ticket de salida o tarjeta de embarque:</strong> Descarga los pases de abordar del 2.º email de Wingo y ten listo el QR de SALIDA antes del jueves.",
        "<strong>Dejar la salida del viernes tarde:</strong> Wingo 7027 sale a la 1:46 PM; reconfirma tu recogida en el lobby de Escape Ambar entre 10:00 y 10:15 AM."
      ]
    }
  ],

  HEALTH_PROBLEMS_MAP: [
    {
      id: "hp-estomago",
      problem: "Diarrea del viajero o malestar estomacal",
      why: "Cambio de dieta, abundancia del buffet, condimentos caribeños y bebidas muy frías.",
      pack: "Sales de rehidratación oral (Pedialyte / Suerox en polvo), probióticos (Enterogermina / S. boulardii), antidiarreico de rescate (Loperamida) y subsalicilato de bismuto (Pepto-Bismol).",
      tip: "Toma siempre agua embotellada del minibar/bares. Usa loperamida solo en traslados; si hay fiebre alta o dolor fuerte, acude al servicio médico del resort."
    },
    {
      id: "hp-acidez",
      problem: "Acidez, reflujo o pesadez digestiva",
      why: "Cenas tardías, frituras, salsas picantes y cócteles dulces o cítricos.",
      pack: "Antiácido masticable o en suspensión (hidróxido de aluminio/magnesio o alginato) y protector gástrico si ya lo usas habitualmente.",
      tip: "Ten un sobre o tableta en el bolso de mano por la noche para dormir cómodo después de las cenas a la carta."
    },
    {
      id: "hp-insolacion",
      problem: "Insolación leve, dolor de cabeza o resaca",
      why: "Sol intenso, humedad alta y pérdida de líquidos entre piscina, mar y barra libre.",
      pack: "Acetaminofén (Paracetamol), Ibuprofeno y sobres de electrolitos para disolver en agua.",
      tip: "Regla de oro del Todo Incluido: toma 1 vaso de agua embotellada por cada 1 o 2 cócteles."
    },
    {
      id: "hp-picaduras",
      problem: "Picaduras de mosquitos / jejenes y alergias",
      why: "Jardines tropicales del complejo y arena húmeda al amanecer o atardecer.",
      pack: "Repelente (Icaridina 20% o DEET 15–30%), antihistamínico oral sin sueño (Loratadina o Cetirizina) y crema de hidrocortisona 1% o calamina.",
      tip: "Aplica el repelente a las 5:30 PM, siempre 15 minutos DESPUÉS del protector solar."
    },
    {
      id: "hp-mareo",
      problem: "Mareo en lancha, catamarán o traslados",
      why: "Oleaje en excursiones como Isla Saona o trayectos por carretera.",
      pack: "Dimenhidrinato (Mareol / Dramamine) o meclizina.",
      tip: "Tómalo 30 a 45 minutos ANTES de subir al barco; una vez empieza el mareo hace menos efecto."
    },
    {
      id: "hp-piel-ojos",
      problem: "Quemaduras solares, ojos irritados y ampollas",
      why: "Sal del mar, cloro de piscina, viento y caminatas largas con sandalias nuevas.",
      pack: "Gel de Aloe Vera puro, lágrimas artificiales lubricantes, curitas resistentes al agua, toallitas antisépticas y crema/barra anti-rozaduras.",
      tip: "Guarda el Aloe Vera dentro del minibar de tu habitación: frío alivia al instante la piel enrojecida."
    }
  ],

  SUNSCREEN_GUIDE: {
    labelRules: [
      {
        title: "FPS 50+ Amplio Espectro (UVA + UVB)",
        detail: "En el Caribe el índice UV supera fácilmente nivel 10. No compres FPS 15 ni 30; exige FPS 50 o 50+."
      },
      {
        title: "Resistente al agua (80 min) + Reef-Safe",
        detail: "Elige fórmulas 'Water Resistant 80 min' y libres de oxibenzona/octinoxato (Reef-Safe / Coral Friendly), clave si entras al mar o cenotes."
      },
      {
        title: "Mejor Loción / Crema que Aerosol",
        detail: "En Playa Bávaro casi siempre hay brisa: la mitad del spray se vuela al aplicarlo y los aerosoles presurizados dan más problemas en aeropuerto."
      },
      {
        title: "Cantidad real para 5 días / 4 noches (Tarifa Solo Cabina)",
        detail: "Al volar con Wingo sin equipaje facturado, lleva 2 frascos corporales de ≤ 100 ml c/u (en lugar de 1 de 200 ml) + 1 facial de ≤ 50 ml + 1 labial FPS 30+ dentro de bolsa transparente de 1 L."
      }
    ],
    brands: [
      {
        group: "Corporal (Fáciles de conseguir hoy en farmacia)",
        items: "ISDIN Fotoprotector HydroLotion / Lotion FPS 50+ · La Roche-Posay Anthelios Leche Hidratante FPS 50+ · Banana Boat Sport / Kids Mineral Reef-Friendly FPS 50+ · Hawaiian Tropic Sheer Touch / Mineral FPS 50+ · Neutrogena Beach Defense / Sheer Zinc FPS 50+ (revisa que diga Oxybenzone-Free)."
      },
      {
        group: "Facial (Toque seco — no arde en los ojos al sudar)",
        items: "ISDIN Fusion Water Magic FPS 50 · La Roche-Posay Anthelios UVmune 400 Fluid · Eucerin Sun Oil Control FPS 50+ · Bioderma Photoderm Aquafluide."
      },
      {
        group: "Repelente recomendado (Tarde y jardines)",
        items: "Icaridina / Picaridina al 20% (Off! Defense, Autan) — sin olor fuerte y no mancha ropa ni daña gafas — o DEET 15%–30% (Off! Family / Deep Woods), siempre en envase ≤ 100 ml."
      }
    ],
    airportRule: {
      mano: "Tarifa Wingo SIN equipaje facturado (Solo Cabina): TODOS los líquidos, cremas, geles y aerosoles deben ir en envases de MÁXIMO 100 ml (3.4 oz) c/u dentro de 1 bolsa transparente resellable de 1 litro.",
      bodega: "Sin Maleta de Bodega: Si algún bloqueador, aloe, repelente o perfume supera los 100 ml, pásalo hoy a frascos viajeros ≤ 100 ml o cómpralo después del filtro de seguridad / en Punta Cana para que no te lo decomisen en El Dorado."
    }
  },

  INVENTORY_CATEGORIES: [
    { id: "botiquin", title: "Botiquín Inteligente de Viaje", icon: "shield", subtitle: "Cubre los 6 problemas de salud más comunes en todo incluido y playa." },
    { id: "solar", title: "Protección Solar, Piel y Repelente", icon: "sparkles", subtitle: "Cómpralo hoy en farmacia o tienda: dentro del resort cuesta el doble o triple." },
    { id: "ropa", title: "Ropa Exacta para 5 Días / 4 Noches", icon: "bag", subtitle: "Pensada para sol de día + código semi-formal en cenas de Bahia Principe." },
    { id: "playa-mano", title: "Playa, Tecnología y Equipaje de Mano", icon: "plane", subtitle: "Accesorios clave y documentos que debes llevar contigo en cabina." }
  ],

  INVENTORY_ITEMS: [
    { id: "med-electrolitos", category: "botiquin", title: "Sales de rehidratación oral / Electrolitos", qty: "6–8 sobres", bag: "mano", defaultNeedToBuy: true, note: "Para calor, deshidratación, resaca o malestar estomacal." },
    { id: "med-probioticos", category: "botiquin", title: "Probióticos (Enterogermina / S. boulardii)", qty: "1 caja", bag: "mano", defaultNeedToBuy: true, note: "Cuida el estómago frente al cambio de comidas y buffet." },
    { id: "med-antidiarreico", category: "botiquin", title: "Antidiarreico de rescate (Loperamida) + Pepto-Bismol", qty: "1 blíster", bag: "mano", defaultNeedToBuy: true, note: "Solo para emergencias de traslado o tour; si hay fiebre consultar médico." },
    { id: "med-antiacido", category: "botiquin", title: "Antiácido masticable / Simeticona", qty: "1 caja", bag: "mano", defaultNeedToBuy: true, note: "Alivia acidez o pesadez tras cenas abundantes o cócteles." },
    { id: "med-analgesico", category: "botiquin", title: "Analgésico / Antipirético (Acetaminofén + Ibuprofeno)", qty: "1 blíster c/u", bag: "mano", defaultNeedToBuy: true, note: "Para dolor de cabeza por sol, malestar muscular o fiebre leve." },
    { id: "med-antihistaminico", category: "botiquin", title: "Antihistamínico oral sin sueño (Loratadina / Cetirizina)", qty: "1 caja", bag: "mano", defaultNeedToBuy: true, note: "Alergias leves, brotes por sol o picaduras." },
    { id: "med-crema-picaduras", category: "botiquin", title: "Crema calmante picaduras (Hidrocortisona 1% o Calamina)", qty: "1 tubo ≤100 ml", bag: "mano", defaultNeedToBuy: true, note: "Calma comezón de jejenes o mosquitos. En cabina debe ser ≤ 100 ml." },
    { id: "med-mareo", category: "botiquin", title: "Pastillas para mareo (Opcional — solo si hacen tour en lancha)", qty: "4 pastillas", bag: "mano", defaultNeedToBuy: false, note: "Opcional: como estarán 100% en el hotel sin excursiones en bote, puedes omitirlas." },
    { id: "med-lagrimas", category: "botiquin", title: "Lágrimas artificiales lubricantes (gotas ojos)", qty: "1 frasco ≤15 ml", bag: "mano", defaultNeedToBuy: true, note: "Alivia resequedad del avión, sal del mar y cloro." },
    { id: "med-heridas", category: "botiquin", title: "Curitas impermeables, gasas y toallitas antisépticas", qty: "1 mini kit", bag: "mano", defaultNeedToBuy: true, note: "Ampollas por sandalias nuevas o pequeños raspones." },
    { id: "med-personales", category: "botiquin", title: "Medicamentos personales recetados (empaque original)", qty: "Dosis + 2 días extra", bag: "mano", defaultNeedToBuy: false, note: "SIEMPRE en equipaje de cabina." },

    { id: "sol-cuerpo", category: "solar", title: "Bloqueador Solar Corporal FPS 50+ Reef-Safe (≤ 100 ml)", qty: "1–2 frascos ≤100 ml", bag: "mano", defaultNeedToBuy: true, note: "¡ALERTA WINGO SIN BODEGA! Cada envase debe ser máximo de 100 ml en bolsa transparente de 1 L." },
    { id: "sol-rostro", category: "solar", title: "Bloqueador Solar Facial FPS 50+ Toque Seco", qty: "1 frasco ≤50 ml", bag: "mano", defaultNeedToBuy: true, note: "No irrita los ojos al sudar; pasa sin problema en cabina." },
    { id: "sol-labial", category: "solar", title: "Bálsamo labial con filtro solar FPS 30+", qty: "1 barra", bag: "mano", defaultNeedToBuy: true, note: "Protege labios del sol y brisa marina." },
    { id: "sol-aloe", category: "solar", title: "Gel de Aloe Vera puro / After-Sun calmante (≤ 100 ml)", qty: "1 frasco ≤100 ml", bag: "mano", defaultNeedToBuy: true, note: "Envase máximo de 100 ml para cabina. Truco: mételo al minibar frío al llegar al hotel." },
    { id: "sol-repelente", category: "solar", title: "Repelente de insectos (≤ 100 ml, Icaridina o DEET)", qty: "1 frasco ≤100 ml", bag: "mano", defaultNeedToBuy: true, note: "Envase ≤ 100 ml para cabina. Usar al caer la tarde (5:30 PM), 15 min después del bloqueador." },
    { id: "sol-higiene", category: "solar", title: "Kit aseo personal (cepillo, pasta ≤100 ml, desodorante, afeitadora)", qty: "1 neceser ≤100 ml", bag: "mano", defaultNeedToBuy: false, note: "Todo líquido/gel/crema/perfume en cabina debe ir en envases ≤ 100 ml dentro de bolsa Ziploc de 1 L." },

    { id: "rop-banadores", category: "ropa", title: "Pantalonetas de baño + casuales secas", qty: "4–5 en total", bag: "mano", defaultNeedToBuy: false, note: "3 pantalonetas de baño (secado rápido) + 1 o 2 casuales secas para desayuno/Village." },
    { id: "rop-salidas", category: "ropa", title: "Bodyarms manga larga UV + camisillas", qty: "2 bodyarms + 1–2 camisillas", bag: "mano", defaultNeedToBuy: false, note: "2 bodyarms UV para el mar y máximo 1–2 camisillas (no se permiten camisillas en cenas)." },
    { id: "rop-semiformal", category: "ropa", title: "Atuendos Semi-Formales para 4 cenas (Portofino, Maiko, M.E.A.T., Limbo)", qty: "4 camisas/polos + 2 jeans", bag: "mano", defaultNeedToBuy: false, note: "3 camisas manga larga + 1 polo/camisa (o repetir), 2 jeans limpios sin rotos (1 puesto en vuelo). NO hace falta chaqueta. Guarda tu mejor outfit para Limbo el jueves." },
    { id: "rop-dia", category: "ropa", title: "Camisetas deportivas + ropa interior + medias + pijama", qty: "3–4 camis. + 6 int. + 4–5 medias", bag: "mano", defaultNeedToBuy: false, note: "Baja de 7 a 3–4 camisetas deportivas para ahorrar espacio en cabina. Incluye correa." },
    { id: "rop-calzado", category: "ropa", title: "Calzado: tenis (puestos en vuelo), chanclas y zapatos de cuero semiformales", qty: "3 pares", bag: "mano", defaultNeedToBuy: false, note: "Zapatos de cuero deportivos semiformales limpios pasan perfecto en las 4 cenas (prohibidas chanclas en cenas)." },
    { id: "rop-avion", category: "ropa", title: "Buzo o chaqueta liviana para el vuelo Wingo", qty: "1 (puesto)", bag: "mano", defaultNeedToBuy: false, note: "Llévalo puesto en El Dorado y en cabina por el aire acondicionado del avión." },

    { id: "acc-termo", category: "playa-mano", title: "Vaso térmico con tapa (Tumbler)", qty: "1 por persona", bag: "mano", defaultNeedToBuy: true, note: "Mantiene las bebidas frías en piscina y playa; los barmen de Ambar lo llenan sin problema." },
    { id: "acc-funda", category: "playa-mano", title: "Funda impermeable para celular con cordón", qty: "1", bag: "mano", defaultNeedToBuy: true, note: "Protege el teléfono de arena, piscina y mar." },
    { id: "acc-sol", category: "playa-mano", title: "Gafas de sol con filtro UV + gorra o sombrero", qty: "1 c/u", bag: "mano", defaultNeedToBuy: false, note: "Imprescindibles para caminar por Playa Bávaro." },
    { id: "acc-bolsas", category: "playa-mano", title: "Bolso de playa plegable + 3 bolsas Ziploc (1 L para líquidos + ropa mojada)", qty: "1 juego", bag: "mano", defaultNeedToBuy: true, note: "La Ziploc transparente de 1 L es obligatoria para líquidos ≤ 100 ml en cabina; otra sirve para el traje húmedo el viernes." },
    { id: "acc-tech", category: "playa-mano", title: "Celular, cargador, audífonos y Power Bank (batería portátil)", qty: "1 kit", bag: "mano", defaultNeedToBuy: false, note: "Power Bank SIEMPRE en equipaje de cabina." },
    { id: "acc-docs", category: "playa-mano", title: "Documentos + Check-Mig + 2 QR E-Ticket + Tarjetas embarque Wingo + USD ($1/$5)", qty: "1 sobre", bag: "mano", defaultNeedToBuy: false, note: "Pasaportes, reserva Escape Ambar, tarjetas de embarque (2.º email Wingo 7024/7027), seguro y voucher traslado." }
  ]
};

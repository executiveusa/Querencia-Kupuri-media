// Real, verified places across Mexico.
// Truth rules: every place links its real source, states retrievedAt, and never invents reviews,
// ratings, or unverified prices. Coordinates are approximate public entry points for offline maps.

import type { Locale } from "@/brand.config"

export type RegionId = "cdmx" | "morelos" | "valle" | "oaxaca" | "vallarta" | "peninsula"
export type VibeId = "agua" | "silencio" | "arquitectura" | "montana" | "costa"
export type LinkKind = "official" | "venue" | "reference"
export type AccessTier = "free" | "pass"

export interface Place {
  id: string
  region: RegionId
  vibes: VibeId[]
  tier: AccessTier
  name: string
  town: string
  coords: { lat: number; lng: number }
  bestTime: Record<Locale, string>
  blurb: Record<Locale, string>
  insiderTip: Record<Locale, string>
  localPhrase?: { es: string; en: string }
  permitNote?: Record<Locale, string>
  link: { href: string; kind: LinkKind }
  retrievedAt: string
}

export const REGIONS: {
  id: RegionId
  name: Record<Locale, string>
  short: Record<Locale, string>
  mapPos: { x: number; y: number }
}[] = [
  { id: "cdmx", name: { es: "Ciudad de México", en: "Mexico City" }, short: { es: "CDMX", en: "CDMX" }, mapPos: { x: 54, y: 46 } },
  { id: "morelos", name: { es: "Morelos · Tepoztlán y Cuernavaca", en: "Morelos · Tepoztlán & Cuernavaca" }, short: { es: "Morelos", en: "Morelos" }, mapPos: { x: 55, y: 63 } },
  { id: "valle", name: { es: "Valle de Bravo y Sierra", en: "Valle de Bravo & Sierra" }, short: { es: "Valle", en: "Valle" }, mapPos: { x: 38, y: 64 } },
  { id: "oaxaca", name: { es: "Oaxaca · Sierra y Costa", en: "Oaxaca · Highlands & Coast" }, short: { es: "Oaxaca", en: "Oaxaca" }, mapPos: { x: 69, y: 78 } },
  { id: "vallarta", name: { es: "Jalisco y Nayarit · Pacífico", en: "Jalisco & Nayarit · Pacific" }, short: { es: "Pacífico", en: "Pacific" }, mapPos: { x: 25, y: 49 } },
  { id: "peninsula", name: { es: "Baja y Yucatán", en: "Baja & Yucatán" }, short: { es: "Baja / Yucatán", en: "Baja / Yucatán" }, mapPos: { x: 84, y: 54 } },
]

export const VIBES: { id: VibeId; label: Record<Locale, string> }[] = [
  { id: "agua", label: { es: "Agua y pozas", en: "Springs & water" } },
  { id: "silencio", label: { es: "Silencio", en: "Stillness" } },
  { id: "arquitectura", label: { es: "Arquitectura", en: "Architecture" } },
  { id: "montana", label: { es: "Montaña y bosque", en: "Mountain & forest" } },
  { id: "costa", label: { es: "Costa salvaje", en: "Wild coast" } },
]

const RETRIEVED = "2026-12-24"

export const PLACES: Place[] = [
  // ---------- CDMX ----------
  {
    id: "espacio-escultorico",
    region: "cdmx",
    vibes: ["arquitectura", "silencio"],
    tier: "free",
    name: "Espacio Escultórico de la UNAM",
    town: "Pedregal, CDMX",
    coords: { lat: 19.3193, lng: -99.1822 },
    bestTime: { es: "Entre semana antes de las 10:00 h", en: "Weekdays before 10:00 AM" },
    blurb: {
      es: "Un anillo monumental de 64 módulos de concreto rodeando un mar de lava volcánica intacta del Xitle.",
      en: "A monumental ring of 64 concrete prisms framing an untouched sea of volcanic lava from the Xitle eruption.",
    },
    insiderTip: {
      es: "Llega por el acceso cultural de Insurgentes Sur; el contraste del silencio volcánico con la ciudad es único al amanecer.",
      en: "Enter via the Insurgentes Sur cultural corridor; the volcanic stillness right inside the megacity is unmatched at dawn.",
    },
    link: { href: "https://muac.unam.mx/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "los-manantiales",
    region: "cdmx",
    vibes: ["arquitectura", "agua"],
    tier: "free",
    name: "Los Manantiales (Félix Candela)",
    town: "Xochimilco, CDMX",
    coords: { lat: 19.2572, lng: -99.0928 },
    bestTime: { es: "Mañana entre semana, antes del tráfico de trajineras", en: "Weekday mornings before boat traffic peaks" },
    blurb: {
      es: "La icónica bóveda delgada de concreto de 1958 diseñada por Félix Candela junto a los canales de Xochimilco.",
      en: "Félix Candela's 1958 thin-shell concrete lotus vault resting beside the ancient canals of Xochimilco.",
    },
    insiderTip: {
      es: "Combínalo con una trajinera ecológica al amanecer desde el embarcadero Cuemanco hacia las chinampas activas.",
      en: "Pair it with a sunrise eco-canal paddle from Cuemanco into the working chinampa farms.",
    },
    link: { href: "https://architectuul.com/architecture/los-manantiales-restaurant", kind: "reference" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "jardin-botanico-unam",
    region: "cdmx",
    vibes: ["silencio", "montana"],
    tier: "free",
    name: "Jardín Botánico del IB-UNAM",
    town: "Reserva del Pedregal, CDMX",
    coords: { lat: 19.3198, lng: -99.1942 },
    bestTime: { es: "Martes a viernes por la mañana", en: "Tuesday to Friday mornings" },
    blurb: {
      es: "Santuario vivo de cactáceas, agaves y flora endémica mexicana incrustado en piedra volcánica.",
      en: "A living sanctuary of endemic cacti, agaves, and desert flora woven into black volcanic rock.",
    },
    insiderTip: {
      es: "Pregunta por el centro de adopción de plantas mexicanas en peligro de extinción al final del recorrido.",
      en: "Ask about the endangered native Mexican plant adoption center near the exit.",
    },
    link: { href: "https://www.ib.unam.mx/ib/jardin-botanico/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "casa-barragan",
    region: "cdmx",
    vibes: ["arquitectura", "silencio"],
    tier: "pass",
    name: "Casa Estudio Luis Barragán",
    town: "Tacubaya, CDMX",
    coords: { lat: 19.4109, lng: -99.1924 },
    bestTime: { es: "Solo con boletos reservados semanas antes", en: "Timed tickets booked weeks in advance" },
    blurb: {
      es: "Patrimonio Mundial de la UNESCO: luz, color y silencio en la casa-taller del maestro mexicano.",
      en: "UNESCO World Heritage house-studio: masterclass in shadow, warm plaster, and quiet light.",
    },
    insiderTip: {
      es: "Los boletos se liberan por bloques en línea; reserva el primer horario para ver la luz rasante en la biblioteca.",
      en: "Tickets drop in online batches; book the earliest slot to catch the raking morning light in the library.",
    },
    permitNote: { es: "Requiere reservación previa obligatoria.", en: "Advance timed reservation required." },
    link: { href: "https://www.casaluisbarragan.org/", kind: "official" },
    retrievedAt: RETRIEVED,
  },

  // ---------- MORELOS ----------
  {
    id: "las-huertas",
    region: "morelos",
    vibes: ["agua", "silencio"],
    tier: "free",
    name: "Balneario Las Huertas",
    town: "Tlaquiltenango, Morelos",
    coords: { lat: 18.5446, lng: -99.2179 },
    bestTime: { es: "Martes a jueves, al abrir a las 8:00 h", en: "Tuesday–Thursday right at 8:00 AM opening" },
    blurb: {
      es: "Al sur de Cuernavaca: pozas escalonadas de agua mineral tibia que nacen de un manantial entre árboles enormes.",
      en: "South of Cuernavaca: terraced pools of naturally warm spring water shaded by towering trees.",
    },
    insiderTip: {
      es: "Evita domingos si buscas silencio; lleva efectivo porque la señal celular en el valle es intermitente.",
      en: "Skip Sundays if you want stillness; bring cash because cell reception drops in the valley.",
    },
    link: { href: "https://paraisoaventura.mx/", kind: "venue" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "tepozteco",
    region: "morelos",
    vibes: ["montana", "silencio"],
    tier: "free",
    name: "El Tepozteco",
    town: "Tepoztlán, Morelos",
    coords: { lat: 19.0005, lng: -99.1014 },
    bestTime: { es: "Subida a las 8:30 h entre semana", en: "Start the climb at 8:30 AM on weekdays" },
    blurb: {
      es: "Templo prehispánico encaramado en el acantilado tras una vereda empinada de ~2 km entre bosque de niebla.",
      en: "A pre-Hispanic clifftop temple reached by a steep ~2 km trail through mountain cloud forest.",
    },
    insiderTip: {
      es: "Lleva agua suficiente y baja al mercado de Tepoztlán por itacates recién hechos en comal.",
      en: "Pack plenty of water and reward the descent with fresh griddle itacates at the Tepoztlán market.",
    },
    permitNote: { es: "Verifica apertura del INAH en temporada seca por incendios.", en: "Check INAH opening status during dry season." },
    link: { href: "https://www.inah.gob.mx/zonas/zona-arqueologica-tepozteco", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "las-estacas",
    region: "morelos",
    vibes: ["agua", "montana"],
    tier: "free",
    name: "Parque Natural Las Estacas",
    town: "Tlaltizapán, Morelos",
    coords: { lat: 18.7294, lng: -99.1128 },
    bestTime: { es: "Entre semana en la mañana para nadar río arriba", en: "Weekday mornings to swim upstream" },
    blurb: {
      es: "Un río cristalino de un kilómetro alimentado por un borbollón de 7,000 litros por segundo.",
      en: "A crystal-clear kilometer-long river fed by a natural turquoise spring surging from the riverbed.",
    },
    insiderTip: {
      es: "Lleva visor y snorkel propio para explorar El Borbollón temprano antes de que lleguen los grupos.",
      en: "Bring your own mask and snorkel to drift over El Borbollón early before groups arrive.",
    },
    link: { href: "https://lasestacas.com/", kind: "venue" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "jardin-borda",
    region: "morelos",
    vibes: ["arquitectura", "silencio"],
    tier: "pass",
    name: "Jardín Borda",
    town: "Centro, Cuernavaca",
    coords: { lat: 18.9221, lng: -99.2367 },
    bestTime: { es: "Última hora de la tarde cuando baja la luz", en: "Late afternoon golden hour" },
    blurb: {
      es: "Casa virreinal del siglo XVIII con estanques, fuentes y mangos centenarios en el corazón de Cuernavaca.",
      en: "18th-century terraced gardens, reflecting ponds, and ancient mango trees in central Cuernavaca.",
    },
    insiderTip: {
      es: "Camina hacia las terrazas traseras del lago: casi todos se quedan en el primer patio.",
      en: "Walk all the way to the lower lake terraces—most visitors stop at the first courtyard.",
    },
    link: { href: "https://cuernavaca.gob.mx/?ova_por=jardin-borda", kind: "official" },
    retrievedAt: RETRIEVED,
  },

  // ---------- VALLE DE BRAVO ----------
  {
    id: "monte-alto",
    region: "valle",
    vibes: ["montana", "silencio"],
    tier: "free",
    name: "Parque Estatal Monte Alto",
    town: "Valle de Bravo, EdoMex",
    coords: { lat: 19.1803, lng: -100.1072 },
    bestTime: { es: "Amanecer para ver la neblina sobre el lago", en: "Sunrise to watch mist lift off the lake" },
    blurb: {
      es: "Bosque de pino y encino protegido sobre el lago de Valle de Bravo, con miradores hacia los vuelos en parapente.",
      en: "Protected pine-and-oak reserve perched above Lake Valle de Bravo with clifftop views of paragliders.",
    },
    insiderTip: {
      es: "Las veredas de la zona norte casi no tienen gente; descarga la ruta offline antes de entrar al bosque.",
      en: "The northern ridge trails stay quiet; save this guide offline before entering the pine canopy.",
    },
    link: { href: "https://cepanaf.edomex.gob.mx/parque_monte_alto", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "stupa-de-la-paz",
    region: "valle",
    vibes: ["silencio", "arquitectura", "montana"],
    tier: "free",
    name: "Gran Stupa Bön para la Paz Mundial",
    town: "Los Álamos, Valle de Bravo",
    coords: { lat: 19.2227, lng: -100.0681 },
    bestTime: { es: "Mañana despejada en silencio", en: "Clear mornings in stillness" },
    blurb: {
      es: "Una stupa tibetana monumental escondida en un claro de bosque a 20 minutos del pueblo.",
      en: "A monumental Tibetan peace stupa hidden in a quiet forest clearing 20 minutes from town.",
    },
    insiderTip: {
      es: "Se rodea en sentido de las manecillas del reloj y en silencio; el camino de terracería es apto para auto normal despacio.",
      en: "Walk clockwise in silence; the dirt road is passable in a standard car if taken slowly.",
    },
    link: { href: "https://garudamexico.org/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "cascada-velo-de-novia",
    region: "valle",
    vibes: ["agua", "montana"],
    tier: "pass",
    name: "Cascada Velo de Novia",
    town: "Avándaro, Valle de Bravo",
    coords: { lat: 19.1669, lng: -100.1456 },
    bestTime: { es: "Temporada de lluvias (julio–octubre) temprano", en: "Early mornings during rainy season (Jul–Oct)" },
    blurb: {
      es: "Caída de agua de 35 metros rodeada de helechos y neblina en el borde del bosque de Avándaro.",
      en: "A 35-meter waterfall framed by ferns and cool mist on the edge of Avándaro forest.",
    },
    insiderTip: {
      es: "Baja hasta el mirador inferior donde pega la brisa antes de las 10:00 h.",
      en: "Head down to the lower mist deck before 10:00 AM for empty trails.",
    },
    link: { href: "https://experiencia.edomex.gob.mx/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "piedra-herrada",
    region: "valle",
    vibes: ["montana", "silencio"],
    tier: "pass",
    name: "Santuario Piedra Herrada (Mariposa Monarca)",
    town: "Temascaltepec, EdoMex",
    coords: { lat: 19.1419, lng: -99.9742 },
    bestTime: { es: "Finales de noviembre a principios de marzo, 11:00–13:00 h", en: "Late Nov to early Mar, 11:00 AM–1:00 PM" },
    blurb: {
      es: "Bosque de oyamel a más de 3,000 metros donde hibernan millones de mariposas monarca.",
      en: "High-altitude oyamel fir forest above 3,000 meters where millions of monarch butterflies overwinter.",
    },
    insiderTip: {
      es: "Cuando sale el sol de mediodía las alas se calientan y se escucha literalmente el aleteo en el bosque.",
      en: "Wait for midday sun to warm their wings—you can literally hear the rustle of thousands taking flight.",
    },
    permitNote: { es: "Solo temporada invernal; acceso con guías comunitarios.", en: "Winter season only; community-guided access." },
    link: { href: "https://www.gob.mx/conanp", kind: "official" },
    retrievedAt: RETRIEVED,
  },

  // ---------- OAXACA ----------
  {
    id: "hierve-el-agua",
    region: "oaxaca",
    vibes: ["agua", "montana"],
    tier: "free",
    name: "Hierve el Agua",
    town: "San Lorenzo Albarradas, Oaxaca",
    coords: { lat: 16.8658, lng: -96.2759 },
    bestTime: { es: "Llegar a las 7:00 h al abrir el acceso comunitario", en: "Arrive right at 7:00 AM community gate opening" },
    blurb: {
      es: "Cascadas petrificadas de carbonato de calcio y pozas naturales suspendidas frente a la sierra oaxaqueña.",
      en: "Petrified mineral waterfalls and natural cliffside pools overlooking the Oaxacan sierra.",
    },
    insiderTip: {
      es: "Haz la caminata circular de 40 minutos por debajo del anfiteatro para ver las cascadas desde abajo sin multitudes.",
      en: "Hike the 40-minute lower loop trail to view the petrified falls from below with almost nobody around.",
    },
    link: { href: "https://www.oaxaca.travel/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "jardin-etnobotanico-oaxaca",
    region: "oaxaca",
    vibes: ["arquitectura", "silencio"],
    tier: "free",
    name: "Jardín Etnobotánico de Oaxaca",
    town: "Centro Histórico, Oaxaca",
    coords: { lat: 17.0659, lng: -96.7224 },
    bestTime: { es: "Recorrido guiado de la mañana (lunes a sábado)", en: "Morning guided walk (Mon–Sat)" },
    blurb: {
      es: "Huerta monumental del antiguo convento de Santo Domingo transformada en archivo vivo de la biodiversidad oaxaqueña.",
      en: "The walled garden of Santo Domingo monastery transformed into a living archive of Oaxacan flora.",
    },
    insiderTip: {
      es: "Solo se entra en recorrido guiado; llega 20 minutos antes a la puerta de Reforma para asegurar lugar.",
      en: "Guided entry only; queue 20 minutes early at the Reforma gate to lock in your spot.",
    },
    link: { href: "https://jardinoaxaca.mx/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "punta-cometa",
    region: "oaxaca",
    vibes: ["costa", "silencio"],
    tier: "free",
    name: "Punta Cometa",
    town: "Mazunte, Oaxaca",
    coords: { lat: 15.6612, lng: -96.5553 },
    bestTime: { es: "Amanecer (casi solo) o atardecer en invierno", en: "Sunrise (nearly empty) or winter sunset" },
    blurb: {
      es: "La punta más austral de Oaxaca: un promontorio rocoso donde el Pacífico abre un horizonte de 180 grados.",
      en: "Oaxaca's southernmost rocky headland opening to a wild 180-degree Pacific horizon.",
    },
    insiderTip: {
      es: "Casi todos suben al atardecer; al amanecer tendrás el acantilado entero y ballenas jorobadas en diciembre–marzo.",
      en: "Everyone hikes up for sunset; go at sunrise for empty cliffs and migrating humpback whales (Dec–Mar).",
    },
    link: { href: "https://www.gob.mx/sectur", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "san-jose-del-pacifico",
    region: "oaxaca",
    vibes: ["montana", "silencio"],
    tier: "pass",
    name: "San José del Pacífico",
    town: "Sierra Sur, Oaxaca",
    coords: { lat: 16.1704, lng: -96.5015 },
    bestTime: { es: "Todo el año; lleva abrigo incluso en primavera", en: "Year-round; pack warm layers even in spring" },
    blurb: {
      es: "Pueblo de montaña envuelto en nubes a 2,500 metros, famoso por sus cabañas con vista al mar de niebla y temazcales.",
      en: "A cloud-wrapped mountain village at 2,500 m known for misty cabin views, pine forests, and traditional temazcales.",
    },
    insiderTip: {
      es: "Es la parada perfecta a mitad de camino entre Oaxaca capital y Mazunte; la señal móvil falla con frecuencia.",
      en: "Ideal halfway stop between Oaxaca City and the coast—download offline coordinates before climbing the sierra.",
    },
    link: { href: "https://www.oaxaca.travel/", kind: "official" },
    retrievedAt: RETRIEVED,
  },

  // ---------- JALISCO & NAYARIT (PACÍFICO) ----------
  {
    id: "islas-marietas",
    region: "vallarta",
    vibes: ["costa", "agua"],
    tier: "free",
    name: "Parque Nacional Islas Marietas",
    town: "Bahía de Banderas, Nayarit",
    coords: { lat: 20.6996, lng: -105.5656 },
    bestTime: { es: "Noviembre a mayo, salida temprano desde Punta de Mita", en: "Nov–May, early boat from Punta de Mita" },
    blurb: {
      es: "Archipiélago volcánico protegido con cuevas marinas y la célebre Playa del Amor de acceso estrictamente regulado.",
      en: "Protected volcanic archipelago with sea caves and strictly capacity-controlled Hidden Beach.",
    },
    insiderTip: {
      es: "Reserva con semanas de anticipación exclusivamente con operadores con permiso vigente de la Conanp.",
      en: "Book weeks ahead exclusively with Conanp-permitted operators (daily visitor cap is strictly enforced).",
    },
    permitNote: { es: "Acceso solo con operadores autorizados por la Conanp.", en: "Access strictly with Conanp-permitted operators." },
    link: { href: "https://www.gob.mx/conanp/documentos/parque-nacional-islas-marietas", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "jardin-botanico-vallarta",
    region: "vallarta",
    vibes: ["montana", "agua"],
    tier: "free",
    name: "Jardín Botánico de Vallarta",
    town: "Cabo Corrientes, Jalisco",
    coords: { lat: 20.4664, lng: -105.2916 },
    bestTime: { es: "Mañana para avistamiento de aves y pozas del río", en: "Mornings for birding and river pools" },
    blurb: {
      es: "Orquídeas nativas, bosque tropical de montaña y pozas claras del río Los Horcones al sur de la bahía.",
      en: "Native orchids, tropical mountain forest, and clear swimming pools along the Los Horcones river.",
    },
    insiderTip: {
      es: "Lleva traje de baño debajo para bajar al sendero del río después de recorrer el conservatorio de orquídeas.",
      en: "Wear swimwear underneath to dip into the river canyon trail after the orchid conservatory.",
    },
    link: { href: "https://www.vbgardens.org/", kind: "venue" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "yelapa",
    region: "vallarta",
    vibes: ["costa", "silencio"],
    tier: "pass",
    name: "Yelapa",
    town: "Cabo Corrientes, Jalisco",
    coords: { lat: 20.4914, lng: -105.4426 },
    bestTime: { es: "Quédate una noche cuando se van las lanchas de las 16:00 h", en: "Stay overnight after the 4:00 PM day boats leave" },
    blurb: {
      es: "Cala sin autos a la que solo se llega en panga, con selva, cascada en el pueblo y noches de cielo limpio.",
      en: "Car-free coastal cove reached only by water taxi, with jungle waterfalls and star-filled nights.",
    },
    insiderTip: {
      es: "La magia de Yelapa empieza después de las 17:00 h cuando regresan los tours del día; lleva efectivo.",
      en: "Yelapa's real stillness begins after 5:00 PM once day-trippers depart; bring cash.",
    },
    link: { href: "https://visitpuertovallarta.com/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "san-pancho",
    region: "vallarta",
    vibes: ["costa", "silencio"],
    tier: "pass",
    name: "San Pancho (San Francisco)",
    town: "Riviera Nayarit",
    coords: { lat: 20.9012, lng: -105.4126 },
    bestTime: { es: "Atardecer en la playa principal", en: "Sunset on the wide main beach" },
    blurb: {
      es: "Vecino tranquilo de Sayulita: centro comunitario cultural, playa extensa y atardeceres sin clubes ruidosos.",
      en: "Sayulita's calmer neighbor: community arts hub, wide Pacific beach, and unhurried sunsets.",
    },
    insiderTip: {
      es: "Visita el centro comunitario Entreamigos y camina hacia el extremo norte de la playa para estar solo.",
      en: "Visit the Entreamigos community center and walk to the north end of the beach for solitude.",
    },
    link: { href: "https://www.rivieranayarit.com/", kind: "official" },
    retrievedAt: RETRIEVED,
  },

  // ---------- PENÍNSULAS (YUCATÁN & BAJA) ----------
  {
    id: "sian-kaan",
    region: "peninsula",
    vibes: ["agua", "costa", "silencio"],
    tier: "pass",
    name: "Reserva de la Biosfera Sian Ka'an",
    town: "Muyil / Felipe Carrillo Puerto, Q. Roo",
    coords: { lat: 20.0758, lng: -87.6114 },
    bestTime: { es: "Temprano por el acceso comunitario de Muyil", en: "Early morning via the Muyil community gate" },
    blurb: {
      es: "Patrimonio Mundial de la UNESCO: lagunas cristalinas y canales excavados por los mayas donde flotas con la corriente.",
      en: "UNESCO coastal biosphere where you float down crystal-clear channels carved by the ancient Maya.",
    },
    insiderTip: {
      es: "Entra por Muyil con la cooperativa local en lugar de la carretera costera congestionada; no uses bloqueador convencional.",
      en: "Enter via Muyil with the local cooperative instead of the bumpy beach road; wear UV shirts, no sunscreen.",
    },
    permitNote: { es: "Área natural protegida; usa cooperativas autorizadas.", en: "Protected biosphere; use authorized cooperatives." },
    link: { href: "https://whc.unesco.org/en/list/410/", kind: "official" },
    retrievedAt: RETRIEVED,
  },
  {
    id: "playa-balandra",
    region: "peninsula",
    vibes: ["costa", "agua"],
    tier: "pass",
    name: "Área de Protección Playa Balandra",
    town: "La Paz, Baja California Sur",
    coords: { lat: 24.3211, lng: -110.3237 },
    bestTime: { es: "Primer bloque de entrada a las 8:00 h (llega 7:15 h)", en: "First 8:00 AM entry block (arrive by 7:15 AM)" },
    blurb: {
      es: "Bahía poco profunda color turquesa rodeada de desierto y manglar, con aforo diario controlado por Conanp.",
      en: "Shallow turquoise desert bay framed by red hills and mangroves, capacity-controlled by Conanp.",
    },
    insiderTip: {
      es: "Sube al mirador del cerro entre la playa principal y el manglar para ver las siete bahías desde arriba.",
      en: "Climb the short ridge overlook between the main bay and mangroves for the full seven-cove view.",
    },
    permitNote: { es: "Aforo limitado por bloques diarios (Conanp).", en: "Strict daily block capacity limit (Conanp)." },
    link: { href: "https://www.gob.mx/conanp", kind: "official" },
    retrievedAt: RETRIEVED,
  },
]

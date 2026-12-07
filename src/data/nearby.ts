import data from './nearby.json';
import type { Locale } from '@/i18n/routing';

export const site = 'https://www.parquecentralgranada.com';
export const source = 'https://www.mapanicaragua.com/atractivos-turisticos-de-granada/';
export const nearby = data;
export type Attraction = (typeof nearby)[number];

export const nearbyPath = (locale: Locale, slug?: string) =>
  `/${locale}/nearby${slug ? `/${slug}` : ''}`;
export const photoPath = (slug: string) => `/nearby/${slug}.webp`;
export const mapSearch = (place: Attraction) => {
  const placeName = place.slug === 'puerto-asese' ? 'Puerto de Asese' : place.text.es.name;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${placeName}, ${place.town}, departamento de Granada, Nicaragua`)}`;
};
export const directions = (place: Attraction) =>
  place.coordinates ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.coordinates)}` : mapSearch(place);

export function alternatesFor(slug?: string) {
  return {
    'es-NI': site + nearbyPath('es', slug),
    en: site + nearbyPath('en', slug),
    zh: site + nearbyPath('zh', slug),
    'x-default': site + nearbyPath('es', slug),
  };
}

export function groupOf(place: Attraction): 'city' | 'lake' | 'regional' {
  if (['lake', 'boat', 'pier'].includes(place.kind)) return 'lake';
  return place.town === 'Granada' && place.slug !== 'volcan-mombacho' ? 'city' : 'regional';
}

export const labels = {
  es: {
    title: 'Qué visitar cerca del Parque Central de Granada',
    summary: 'Explora iglesias, museos y plazas del casco histórico de Granada, y prepara salidas al Cocibolca, Mombacho, Diriá, Diriomo y Nandaime.',
    city: 'Casco histórico de Granada', lake: 'Lago Cocibolca', regional: 'Excursiones por el departamento',
    home: 'Parque Central de Granada', about: 'Explora el lugar', info: 'Información básica',
    location: 'Municipio', name: 'Nombre local', country: 'Nicaragua', management: 'Gestión y atención al visitante',
    hours: 'Horarios y acceso', tickets: 'Entrada y precios', transport: 'Cómo llegar',
    route: 'Ruta de visita', photos: 'Dónde hacer fotos', stay: 'Dónde alojarse',
    reviews: 'Valoraciones de visitantes', reviewLink: 'Ver puntuación y reseñas en Google Maps',
    directions: 'Abrir indicaciones', map: 'Ver el lugar en Google Maps',
    source: 'Mapa Nacional de Turismo', photoCredit: 'Foto del Instituto Nicaragüense de Turismo',
    faq: 'Preguntas frecuentes', more: 'Más lugares para visitar',
    stayText: 'Alójate cerca del Parque Central para enlazar visitas a pie. Para una excursión, acuerda la recogida con tu operador o conductor desde el alojamiento.',
    questions: ['¿Dónde queda?', '¿Cómo llego desde el Parque Central?', '¿Cómo organizo el acceso?', '¿Qué gasto debo prever?', '¿Desde dónde puedo hacer una foto?'],
    contact: 'Consulta la ficha turística para preparar la visita.',
    walks: ['Sal a pie desde el Parque Central y sigue las indicaciones hasta el punto marcado.', 'Organiza coche o taxi desde Granada y acuerda cómo regresar.', 'Toma un transporte desde Granada al embarcadero acordado. El mapa marca el punto de interés en el lago.'],
  },
  en: {
    title: 'Places to visit near Granada Central Park',
    summary: 'Explore the churches, museums and squares of historic Granada, and plan trips to Cocibolca, Mombacho, Diriá, Diriomo and Nandaime.',
    city: 'Historic Granada', lake: 'Lake Cocibolca', regional: 'Day trips around Granada Department',
    home: 'Granada Central Park', about: 'Explore the site', info: 'Visitor information',
    location: 'Municipality', name: 'Local name', country: 'Nicaragua', management: 'Management and visitor assistance',
    hours: 'Opening hours and access', tickets: 'Admission and prices', transport: 'Getting there',
    route: 'Suggested visit', photos: 'Photo spots', stay: 'Where to stay',
    reviews: 'Visitor ratings', reviewLink: 'See ratings and reviews on Google Maps',
    directions: 'Open directions', map: 'Find the site on Google Maps',
    source: 'National Tourism Map', photoCredit: 'Photo from the Nicaraguan Tourism Institute',
    faq: 'Frequently asked questions', more: 'More places to visit',
    stayText: 'Stay near Central Park to link several places on foot. For a day trip, agree on pickup from your accommodation with your operator or driver.',
    questions: ['Where is it?', 'How do I get there from Central Park?', 'How do I arrange access?', 'What costs should I plan for?', 'Where can I take a photo?'],
    contact: 'Use the tourism listing to plan your visit.',
    walks: ['Set out on foot from Central Park and follow directions to the marked site.', 'Arrange a car or taxi from Granada and plan the return journey.', 'Take a ride from Granada to the agreed pier. The map marks the point of interest on the lake.'],
  },
  zh: {
    title: '格拉纳达中央公园周边景点',
    summary: '走访格拉纳达老城的教堂、博物馆和广场，也可安排科西沃尔卡湖、蒙巴乔火山、迪里亚、迪里奥莫与南代梅行程。',
    city: '格拉纳达老城', lake: '科西沃尔卡湖沿线', regional: '格拉纳达省一日游',
    home: '格拉纳达中央公园', about: '游览看点', info: '基础信息',
    location: '市镇', name: '当地名称', country: '尼加拉瓜', management: '管理与参观咨询',
    hours: '开放时间与参观方式', tickets: '门票及费用', transport: '交通方式',
    route: '建议游览路线', photos: '拍照机位', stay: '住宿建议',
    reviews: '游客评分与评价', reviewLink: '在 Google 地图查看评分及评论',
    directions: '打开导航', map: '在 Google 地图查看景点',
    source: '尼加拉瓜国家旅游地图', photoCredit: '照片来源为尼加拉瓜旅游局',
    faq: '常见问题', more: '更多周边景点',
    stayText: '想步行串联多个地点，可以住在中央公园附近。安排一日游时，可与运营方或司机约好在住宿处接人。',
    questions: ['景点在哪里？', '从中央公园怎么去？', '怎么安排参观？', '需要预留哪些费用？', '去哪儿取景？'],
    contact: '可通过国家旅游地图的景点资料安排到访。',
    walks: ['从中央公园步行出发，按导航走到景点标记处。', '从格拉纳达自驾或预约车辆，并提前安排回程。', '从格拉纳达乘车到约好的码头。地图标的是湖上的景点。'],
  },
};

const guidance = {
  city: {
    es: ['Visita exterior desde la vía pública, preferiblemente con luz de día.', 'La observación desde la calle es gratuita. Para actividades interiores, consulta el programa del recinto.'],
    en: ['View the exterior from public space, preferably in daylight.', 'Viewing from the street is free. Check the venue programme for indoor activities.'],
    zh: ['白天在公共空间参观建筑外观或广场。', '街道外观参观免费，室内活动可查场馆安排。'],
  },
  church: {
    es: ['Para entrar, elige un momento entre oficios y consulta el horario en la puerta.', 'Pregunta en la entrada por la tarifa de cualquier visita especial o acceso al campanario.'],
    en: ['For an interior visit, go between services and check the schedule at the door.', 'Ask at the entrance about fees for special visits or tower access.'],
    zh: ['想进殿参观，可避开礼拜时间并查看入口公告。', '专门导览或钟楼开放项目的费用可在入口询问。'],
  },
  museum: {
    es: ['Consulta el horario de atención y el último turno de visitas o talleres antes de salir.', 'Pregunta en recepción por la entrada y las tarifas de talleres o guías.'],
    en: ['Check visitor hours and the last tour or workshop slot before setting out.', 'Ask reception about admission and any workshop or guide fees.'],
    zh: ['出发前查询开放时段及最后一场导览或体验时间。', '可向接待处询问门票、体验项目或导览费用。'],
  },
  market: {
    es: ['Ve durante la jornada comercial para encontrar los puestos abiertos.', 'Lleva efectivo en billetes pequeños para las compras.'],
    en: ['Visit during trading hours to find stalls open.', 'Carry small cash denominations for purchases.'],
    zh: ['在营业时段前往，便于找到开门的摊位。', '可带小额现金购物。'],
  },
  lake: {
    es: ['Organiza el paseo con luz de día y consulta el acceso antes de ir.', 'Pregunta por separado por entrada, estacionamiento y servicios.'],
    en: ['Plan a daylight visit and check access before setting out.', 'Ask separately about any entrance, parking and service fees.'],
    zh: ['安排白天到访，出发前查看通行安排。', '可分别询问入场、停车和准备使用的服务费用。'],
  },
  boat: {
    es: ['Coordina la salida y el regreso con el operador antes de acudir al embarcadero.', 'Pide el precio total y pregunta si incluye guía, desembarco y regreso.'],
    en: ['Agree on departure and return with the operator before going to the pier.', 'Request the total fare and ask whether it includes a guide, landing and return trip.'],
    zh: ['到码头前和船家约好出发与返航时间。', '先问全程报价，并确认是否包含向导、登岛和回程。'],
  },
  nature: {
    es: ['Consulta las condiciones de acceso y la última hora de entrada si hay control de ingreso.', 'Pregunta por separado por acceso y servicios de transporte o guía.'],
    en: ['Check access conditions and the last admission time if the site has an entrance control.', 'Ask separately about access and any transport or guide fees.'],
    zh: ['先了解通行状况，设有入口管理的地点请查最晚入场时间。', '可分别询问入口费用和计划预约的交通或向导费用。'],
  },
};

const ratingSource = 'https://dotryvisit.com/granada-nicaragua/visit/religious';
const ratings: Record<string, [number, number]> = {
  catedral: [4.7, 676],
  'capilla-maria-auxiliadora': [4.7, 238],
  'iglesia-guadalupe': [4.6, 473],
  'iglesia-xalteva': [4.7, 223],
};

export function ratingFor(slug: string, locale: Locale) {
  const rating = ratings[slug];
  if (!rating) return;
  const detail = {es: 'Google Maps vía Do Try Visit, consultado el 7 de diciembre de 2026',
    en: 'Google Maps via Do Try Visit, accessed 7 December 2026',
    zh: 'Do Try Visit 转载的 Google 地图评分，读取于 2026 年 12 月 7 日'}[locale];
  const format = new Intl.NumberFormat(locale);
  return {value: `${format.format(rating[0])}/5 (${format.format(rating[1])})`, detail, source: ratingSource};
}

export function details(place: Attraction, locale: Locale) {
  const kind = place.kind === 'street' ? 'city' : place.kind === 'pier' ? 'boat' : place.kind;
  const [hours, tickets] = guidance[kind as keyof typeof guidance][locale];
  const t = labels[locale];
  const transport = t.walks[place.kind === 'boat' ? 2 : groupOf(place) === 'city' ? 0 : 1];
  const managers: Record<string, string> = {
    'palacio-municipal': {es: 'Alcaldía de Granada', en: 'Granada municipal government', zh: '格拉纳达市政府'}[locale],
    'volcan-mombacho': {es: 'Fundación Cocibolca, según el plan de manejo de MARENA.', en: 'Cocibolca Foundation, as listed in the MARENA management plan.', zh: '据尼加拉瓜环境与自然资源部管理计划，管理方为科西沃尔卡基金会。'}[locale],
    'aguas-agrias-la-nanda': {es: 'Iniciativa de turismo comunitario Aguas Agrias–La Nanda.', en: 'Aguas Agrias–La Nanda community tourism initiative.', zh: '阿瓜斯阿格里亚斯－拉南达社区旅游项目。'}[locale],
  };
  const managerSources: Record<string, string> = {
    'centro-turistico': 'https://www.intur.gob.ni/2024/10/04/intur-construye-asadores-y-espacios-picnic-en-centro-turistico-granada/',
    'volcan-mombacho': 'https://www.marena.gob.ni/wp-content/uploads/2023/08/42-Plan-de-Manejo-Reserva-Natural-Volcan-Mombacho.pdf#page=205',
  };
  const manager = place.slug === 'centro-turistico' ? {
    es: 'Instituto Nicaragüense de Turismo (INTUR)',
    en: 'Nicaraguan Tourism Institute (INTUR)',
    zh: '尼加拉瓜旅游局（INTUR）',
  }[locale] : managers[place.slug];
  return {hours, tickets, transport, manager, managerSource: managerSources[place.slug] || place.visitSource || source};
}

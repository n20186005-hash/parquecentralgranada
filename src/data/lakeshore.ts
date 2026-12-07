import type { Locale } from '@/i18n/routing';

const links: Record<string, string[]> = {
  catedral: ['calle-la-calzada', 'iglesia-guadalupe', 'centro-turistico'],
  'calle-la-calzada': ['iglesia-guadalupe', 'centro-turistico', 'puerto-asese'],
  'iglesia-guadalupe': ['calle-la-calzada', 'centro-turistico', 'puerto-asese'],
  'centro-turistico': ['calle-la-calzada', 'puerto-asese', 'isletas'],
  'puerto-asese': ['isletas', 'fuerte-san-pablo', 'calle-la-calzada'],
  isletas: ['puerto-asese', 'centro-turistico', 'fuerte-san-pablo'],
  'fuerte-san-pablo': ['puerto-asese', 'isletas', 'centro-turistico'],
  'isla-zapatera': ['isletas', 'puerto-asese', 'centro-turistico'],
};

export function lakeshoreLinks(slug: string) {
  return links[slug] ?? [];
}

export const boardingSource = 'https://visitanicaragua.com/en/islands/islets-of-Granada/';

export const boarding = {
  es: {
    title: 'Embarcaderos para las Isletas',
    intro: 'Usa el embarcadero indicado en tu reserva. Desde el Parque Central, pide al taxi el nombre exacto del punto de salida.',
    places: ['Los Chilamates, en el Centro Turístico de Granada', 'Cabaña Amarilla, al final del Centro Turístico', 'Puerto Asese'],
    fort: 'Si vas a San Pablo, acuerda además si el paseo incluye desembarco en el fuerte.',
    zapatera: 'Para Zapatera, pide al operador el embarcadero de salida y el punto de desembarco en la isla antes de salir de Granada. Los embarcaderos indicados para las Isletas corresponden a otro recorrido.',
  },
  en: {
    title: 'Departure piers for the Islets',
    intro: 'Use the pier named in your booking. From Central Park, give the taxi driver the exact departure point.',
    places: ['Los Chilamates at the Granada Tourist Centre', 'Cabaña Amarilla at the end of the Tourist Centre', 'Puerto Asese'],
    fort: 'For San Pablo, also confirm whether the boat trip includes landing at the fort.',
    zapatera: 'For Zapatera, ask your operator for the departure pier and the island landing point before leaving Granada. The listed Islets piers are for a different itinerary.',
  },
  zh: {
    title: '小岛群游船登船点',
    intro: '按预订信息前往对应的码头。从中央公园打车时，把具体登船点名称告诉司机。',
    places: ['格拉纳达旅游中心内的洛斯奇拉马特斯码头', '旅游中心末端的卡瓦尼亚阿马里利亚码头', '阿塞塞港'],
    fort: '前往圣巴勃罗堡时，再确认船程是否包含在堡垒登岛。',
    zapatera: '前往萨帕特拉岛，出发前向运营方确认登船码头和岛上登陆点。格拉纳达小岛群的码头清单对应另一条游船路线。',
  },
};

export const boardingMaps = [
  'https://www.google.com/maps/search/?api=1&query=Embarcadero+Los+Chilamates,+Centro+Tur%C3%ADstico+de+Granada,+Nicaragua',
  'https://www.google.com/maps/search/?api=1&query=11.91166%2C-85.92928',
];

export const creditNote: Record<Locale, string> = {
  es: 'Foto de archivo, redimensionada', en: 'Archive photo, resized', zh: '历史实景照片，已调整尺寸',
};

import type { Locale } from '@/i18n/routing';

const plans: Record<string, [string, string, string]> = {
  catedral: ['Empieza en los senderos del Parque Central para ver la fachada completa. Cruza después hacia el pórtico y deja la nave para el intervalo entre oficios.', 'Start on the Central Park paths for the full façade. Cross to the portico, then save the nave for the interval between services.', '先在中央公园步道看完整立面，再穿过广场到门廊。中殿留到两场礼拜之间参观。'],
  'iglesia-la-merced': ['Camina hacia el oeste desde el parque y mira la portada antes de preguntar por la torre. Si subes, haz la foto de los tejados desde el rellano, sin detenerte en la escalera.', 'Walk west from the park and look at the portal before asking about the tower. If you go up, photograph the rooftops from the landing and keep the stairs clear.', '从公园向西走，先看门面再询问登塔。上楼后在平台拍屋顶，把楼梯留给通行的人。'],
  'iglesia-xalteva': ['Sigue Calle Real desde La Merced. Detente en el espacio abierto frente al templo para ver el eje de la torre y continúa hacia La Pólvora.', 'Follow Calle Real from La Merced. Stop in the open space opposite to see how the tower lines up with the entrance, then continue to La Pólvora.', '从拉梅塞德教堂沿皇家街前往，在教堂对面的空地观察塔楼与入口的轴线，再继续走向拉波尔沃拉堡垒。'],
  'iglesia-guadalupe': ['Desde la catedral, recorre La Calzada hacia el lago. Haz la primera parada frente al templo para ver el desnivel de la calle antes de seguir a la orilla.', 'From the cathedral, follow La Calzada toward the lake. Stop across from the church to see the change in street level before continuing to the shore.', '从主教座堂沿拉卡尔萨达街向湖边走，先在教堂对面看街面的高低差，再继续走向湖岸。'],
  'museos-san-francisco': ['Pasa primero por el patio y deja tiempo para las salas de arqueología. Lee la procedencia de las esculturas: las referencias a Zapatera ayudan a entender la colección.', 'Start in the courtyard and leave time for the archaeology galleries. Read the sculpture labels: the references to Zapatera help explain the collection.', '先看庭院，再给考古展厅留时间。读一读石雕的产地标签，萨帕特拉岛的线索能帮助理解馆藏。'],
  'fortaleza-la-polvora': ['Desde Xalteva, termina el paseo en el recinto militar. Recorre el frente desde la calle y toma distancia en la esquina pública para observar dos lados del muro.', 'From Xalteva, finish the walk at the military enclosure. Follow the front from the street and step back at a public corner to see two sides of the wall.', '从萨尔特瓦走到旧军用围墙。沿街看正面，再退到公共街角，一次观察两侧墙体。'],
  'mercado-municipal': ['Sal hacia el sur desde el parque. Mira la entrada desde fuera y recorre un pasillo de frutas o comidas; deja libres los giros donde se mueve mercancía.', 'Head south from the park. Look at the entrance from outside, then follow a fruit or prepared-food aisle, leaving corners clear for goods to pass.', '从公园往南走。先在外面看市场入口，再逛水果或熟食通道，搬运货物经过的转角要留出空间。'],
  'antigua-estacion': ['Camina al norte del parque y mira primero el frente desde la acera opuesta. Acércate después al tramo visible del andén para comparar la cubierta y el coche.', 'Walk north from the park and first view the front from the opposite sidewalk. Then approach the visible platform section to compare the canopy and carriage.', '从公园向北走，先在对面人行道看旧站正面，再靠近可见的站台段，比较站棚与车厢的关系。'],
  'capilla-maria-auxiliadora': ['Integra la capilla en el tramo Xalteva–La Pólvora. Mira la portada desde la calle y, durante una visita interior, observa la nave desde el fondo antes de avanzar.', 'Fit the chapel into the Xalteva–La Pólvora walk. View the portal from the street and, on an interior visit, look down the nave from the rear before moving forward.', '把小堂放在萨尔特瓦至拉波尔沃拉堡垒这段步行行程中。先从街上看门面，进入后从后排观察中殿再向前走。'],
  'casa-de-los-leones': ['Entra a la plazuela y busca la portada tallada. Compárala con las otras fachadas del conjunto antes de continuar hacia el Convento San Francisco.', 'Enter the small square and find the carved portal. Compare it with the other façades before continuing to San Francisco Convent.', '走进小狮子广场寻找雕刻门面，与广场其他建筑的外观比较，再继续去圣弗朗西斯科修道院。'],
  'casa-sor-maria-romero': ['Reserva una parada tranquila en el sector occidental del centro. Observa la esquina de la casa desde la acera y organiza la visita interior en el acceso.', 'Make this a quiet stop on the west side of the centre. Look at the corner of the house from the sidewalk and arrange an interior visit at the entrance.', '把这里安排为老城西侧的一站。先从人行道看故居的街角，再在入口安排内部参观。'],
  chocomuseo: ['Si vas por el taller, organiza primero el turno. Deja la vuelta por el centro para después, para poder seguir el proceso del cacao sin prisas.', 'If you are coming for the workshop, arrange your session first. Leave the city walk until afterward so you have time to follow the cacao process.', '想参加巧克力体验就先约场次，把老城散步放到体验结束后，可以慢慢看可可制作。'],
  'palacio-comunicaciones': ['Empieza en la acera opuesta para ver el frente. Desplázate hasta la esquina pública para seguir la fachada lateral y termina en la Plaza de la Independencia.', 'Start on the opposite sidewalk for the frontage. Move to the public corner to follow the side façade, then finish at Independence Square.', '从对面人行道看正面，再走到公共街角看侧面，之后前往独立广场。'],
  'palacio-cultura': ['Desde el borde del parque, localiza la galería inferior. Acércate al acceso solo si vas a una actividad y deja libre la circulación frente a los arcos.', 'Find the lower gallery from the park edge. Approach the door for scheduled activities and keep the walkway in front of the arches clear.', '先从公园边缘找底层廊道。参加活动时再走近入口，拱廊前的通道留给行人。'],
  'palacio-episcopal': ['Usa el costado de la catedral como punto de orientación. Mira la esquina y el balcón desde la acera, dejando despejados los accesos del edificio.', 'Use the side of the cathedral to orient yourself. View the corner and balcony from the sidewalk and keep the building entrances free.', '以主教座堂侧面辨认方向，从人行道观察街角和阳台，留出建筑出入口。'],
  'palacio-municipal': ['Cruza al borde sur del Parque Central y mira el pórtico desde el lado de la plaza. Para una foto amplia, retrocede hacia los senderos.', 'Head to the south edge of Central Park and view the portico from the square side. Step back toward the paths for a wider photograph.', '走到中央公园南侧，从广场看市政厅门廊。想拍全景，就退回公园步道。'],
  'plaza-independencia': ['Empieza junto al costado norte de la catedral. Recorre los bordes de la plaza y enlaza con la Plazuela de los Leones antes de salir hacia San Francisco.', 'Start beside the north side of the cathedral. Walk the edges of the square, then go through Lions Square on the way to San Francisco.', '从主教座堂北侧开始，沿独立广场边缘走，再经小狮子广场前往圣弗朗西斯科。'],
  'plazuela-leones': ['Cruza la plazoleta despacio para observar sus fachadas. Haz una segunda parada junto a la portada de la Casa de los Leones y sigue hacia San Francisco.', 'Cross the small square slowly to see its façades. Make a second stop at the portal of Casa de los Leones and continue to San Francisco.', '慢慢穿过小广场看几处立面，再到狮子之家的门面近看，之后继续往圣弗朗西斯科。'],
  'centro-turistico': ['Separa el paseo por la orilla de la hora de embarque. Si combinas ambas visitas, localiza Los Chilamates o el muelle que figure en tu reserva antes de instalarte para el picnic.', 'Separate the shore walk from boarding time. If combining both, locate Los Chilamates or the pier on your booking before settling in for a picnic.', '把湖滨散步和登船时间分开安排。若两项都玩，先找到预订注明的洛斯奇拉马特斯或其他码头，再找地方野餐。'],
  isletas: ['Llega al muelle escrito en la reserva y confirma la vuelta antes de subir. Durante el recorrido alterna la vista de los canales estrechos con la panorámica del lago abierto.', 'Go to the pier written on your booking and confirm the return before boarding. On the ride, alternate between the narrow channels and broad views over the lake.', '按预订写明的码头集合，上船前确认回程。游船穿行时，可以依次看窄水道和开阔湖面。'],
  'fuerte-san-pablo': ['Pide la parada en San Pablo al contratar la lancha y confirma si incluye bajar. En la aproximación, observa primero la altura del recinto desde el agua.', 'Request San Pablo when booking the boat and confirm whether you can get ashore. On approach, first look at the height of the enclosure from the water.', '订船时明确要到圣巴勃罗堡，并问清能否登岛。靠近时先从水面观察围墙所在的高处。'],
  'isla-zapatera': ['Acuerda ida, desembarco y regreso con el operador. Ya en la isla sigue el trazado acordado con el guía y fotografía las piezas arqueológicas en su sitio.', 'Agree on the outward trip, landing and return with the operator. On the island, stay on the agreed trail and photograph any archaeological pieces in place.', '与船家同时约定去程、登陆点和返航。上岛后沿向导约定的线路走，考古遗物在原处拍摄。'],
  'volcan-mombacho': ['Organiza el ascenso desde la entrada de la reserva. Escoge la ruta según el tiempo de tu grupo, haz la parada panorámica en un mirador habilitado y reserva tiempo para bajar.', 'Arrange the ascent at the reserve entrance. Choose a trail for your group’s available time, stop at a designated lookout and budget time for the descent.', '从保护区入口安排上山。按团队可用时间选步道，在指定观景台停留，并给下山预留时间。'],
  'laguna-apoyo': ['Elige primero entre mirador alto y orilla. Para un paseo a ras de agua, selecciona en el mapa el establecimiento o acceso concreto por el que bajarás.', 'Choose between a rim lookout and the shore first. For a visit at water level, select the specific venue or access point you will use to descend.', '先决定看火山口高处全景还是下湖岸。安排湖边游览时，在地图上选定实际下湖的场所或入口。'],
  'mirador-el-boquete': ['Combina el mirador con el centro de Diriá. Una vez arriba, localiza el borde opuesto del cráter y usa la vegetación próxima como primer plano.', 'Pair the lookout with central Diriá. At the top, find the far rim of the crater and use nearby vegetation in the foreground.', '搭配迪里亚镇中心一起游览。到观景区先找对岸火山口边缘，再用近处植被做前景。'],
  'manantial-la-pila': ['Haz una parada corta desde Diriá y acércate por suelo firme. Para fotografiar el agua, usa un punto elevado o seco al lado de la pila.', 'Make a short stop from Diriá and approach on firm ground. Photograph the water from a raised or dry spot beside the basin.', '从迪里亚过来短暂停留，走稳固地面靠近泉池，从池边干燥或稍高的位置拍水面。'],
  'mirador-loma-del-pueblo': ['Visita el centro de Diriomo antes de subir para reconocerlo desde arriba. Acuerda el regreso con el conductor antes de comenzar el tramo de acceso.', 'Visit central Diriomo before the ascent so you can recognise it from above. Agree on the return with your driver before starting the approach.', '先走访迪里奥莫镇中心，再上观景点辨认刚走过的街区。进入最后一段前与司机谈妥回程。'],
  'casa-cajetas': ['Combina la compra de dulces con el santuario de Diriomo. Pide una muestra de los productos del día y reserva las fotos para cuando el mostrador esté libre.', 'Pair the sweets stop with Diriomo’s shrine. Ask about the day’s products and take photos when the counter is clear.', '可搭配迪里奥莫圣所一起走。问问当天有哪些甜食，等柜台空下来再拍照。'],
  'santuario-candelaria': ['Empieza por la portada desde el espacio público. Entre oficios puedes organizar la visita interior y seguir luego hacia la Casa de las Cajetas.', 'Start with the portal from public space. Between services, arrange an interior visit and then continue to Casa de las Cajetas.', '先从公共空间看门面，礼拜间隙安排内部参观，再前往卡赫塔传统甜点屋。'],
  'parroquia-san-pedro': ['Usa la parroquia como punto de referencia en el centro de Diriá. Desde aquí puedes combinar una parada de paisaje en El Boquete o una visita corta al manantial La Pila.', 'Use the parish church as a landmark in central Diriá. From here pair the visit with the El Boquete lookout or a short spring visit at La Pila.', '以教堂为迪里亚镇中心的参照点，下一站可选埃尔博克特观景台或拉皮拉泉。'],
  'parroquia-santa-ana': ['Observa la fachada y la cruz desde el espacio abierto. Continúa después hacia la casa museo para completar el recorrido por el centro de Nandaime.', 'View the front and cross from the open space. Continue to the house museum to complete a walk through central Nandaime.', '从开放空间看教堂正面与十字架，再到纪念馆，串起南代梅镇中心的步行路线。'],
  'casa-museo-nandaime': ['Llega primero a la casa museo durante el horario de atención para recorrer las salas. Deja la visita exterior a Santa Ana como segunda parada.', 'Visit the house museum during opening hours so you can see the displays. Keep the exterior of Saint Anne as your second stop.', '先在开馆时段参观纪念馆展厅，再把圣安娜堂外观作为第二站。'],
  'aguas-agrias-la-nanda': ['Acuerda con el grupo local el punto de encuentro, el tramo de sendero y la vuelta. Lleva el agua que usarás durante la caminata.', 'Agree on the meeting point, trail segment and return with the community group. Carry the water you will need on the walk.', '提前与社区团队约定集合点、步行路段和回程，带够步行途中需要的饮水。'],
  'lagunas-mecatepe': ['Usa Finca Las Plazuelas como referencia de acceso. Define con la finca por dónde empezar la caminata y reserva tiempo para volver por el itinerario acordado.', 'Use Finca Las Plazuelas as the access reference. Check where the walk starts with the property and leave time to return on the agreed route.', '以拉斯普拉苏埃拉斯农场为入口参照，和农场约好步行起点，并预留沿原定路线返回的时间。'],
  'balneario-el-guayabo': ['Organiza la ida y la recogida como una visita independiente desde Granada. Camina por un tramo firme de la costa y vuelve al punto convenido antes de que termine el paseo.', 'Arrange drop-off and pickup as a separate visit from Granada. Walk a firm part of the shore and return to your agreed meeting point at the end of the visit.', '从格拉纳达单独安排来回车辆。沿稳固岸段散步，游览结束时回约定的接车点。'],
  'balneario-casa-tejas': ['Pide el destino por su nombre antes de salir de Granada. Una vez en la costa elige un tramo firme para el paseo y acuerda la hora de regreso con el conductor.', 'Give the exact destination name before leaving Granada. At the shore pick a firm stretch to walk and agree on your return time with the driver.', '从格拉纳达出发前把具体地点名称告诉司机。到湖边后选稳固岸段走，并约好返程时间。'],
  'calle-la-calzada': ['Sal del lado de la catedral y recorre primero el tramo de terrazas. Detente en Guadalupe para ver el cambio de pendiente y continúa hacia el paseo junto al lago.', 'Start on the cathedral side and walk past the terraces. Pause at Guadalupe for the change in slope, then continue toward the waterfront.', '从主教座堂一侧出发，先走露台餐座集中的一段，再在瓜达卢佩教堂看坡度转折，接着走向湖滨。'],
  'puerto-asese': ['Enseña al conductor el enlace de Puerto Asese que coincide con tu reserva. En tierra identifica el punto de encuentro y confirma la lancha antes de acercarte a la rampa.', 'Show your driver the Puerto Asese link matching your booking. On land, find the meeting point and confirm your boat before going to the ramp.', '把与预订一致的阿塞塞港链接给司机看。到了岸上先找到集合点并认准船只，再靠近登船坡道。'],
};

const index = {es: 0, en: 1, zh: 2} satisfies Record<Locale, number>;

export function visitPlan(slug: string, locale: Locale) {
  return plans[slug]?.[index[locale]];
}

export const visitLabels = {
  es: {
    advice: 'Consejos para la visita', highlights: 'Qué distingue al lugar', discovery: 'Historia y detalles del lugar',
    notes: 'Antes de entrar', kind: 'Tipo de visita', setting: 'Entorno', coords: 'Coordenadas', local: 'Localidad',
    planQuestion: '¿Cómo organizo la primera parte de la visita?', nextQuestion: '¿Qué paradas puedo combinar con esta visita?',
    access: ['Exterior desde el espacio público', 'Interior entre oficios', 'Según horario del recinto', 'Durante la actividad comercial', 'Durante el día', 'Según la salida reservada', 'Durante el día', 'Por la vía pública', 'Según la hora de embarque'],
    types: ['Patrimonio urbano', 'Templo', 'Museo o taller', 'Mercado o comercio local', 'Paseo de ribera', 'Visita por agua', 'Parada de naturaleza', 'Calle histórica', 'Embarcadero'],
    towns: {Granada: 'Granada', Diriá: 'Diriá', Diriomo: 'Diriomo', Nandaime: 'Nandaime'},
    next: 'Continúa el recorrido', department: 'departamento de Granada',
  },
  en: {
    advice: 'Visiting advice', highlights: 'What makes this stop distinctive', discovery: 'History and details to look for',
    notes: 'Before you enter', kind: 'Type of visit', setting: 'Area', coords: 'Coordinates', local: 'Locality',
    planQuestion: 'How should I start the visit?', nextQuestion: 'What other stops can I combine with this visit?',
    access: ['Exterior from public space', 'Interior between services', 'During venue opening hours', 'During trading hours', 'During daylight', 'At your booked departure time', 'During daylight', 'Via the public street', 'At your boarding time'],
    types: ['Urban heritage', 'Church', 'Museum or workshop', 'Market or local shop', 'Lakeshore walk', 'Boat visit', 'Nature stop', 'Historic street', 'Boat pier'],
    towns: {Granada: 'Granada', Diriá: 'Diriá', Diriomo: 'Diriomo', Nandaime: 'Nandaime'},
    next: 'Continue the route', department: 'Granada Department',
  },
  zh: {
    advice: '游览建议', highlights: '景区特色', discovery: '历史、建筑与体验',
    notes: '游览须知', kind: '景点类型', setting: '所在游览区', coords: '地图坐标', local: '所在地',
    planQuestion: '到达后先游览哪一段？', nextQuestion: '哪些景点适合安排在同一趟行程？',
    access: ['公共空间外观参观', '礼拜间隙参观内部', '按场馆开放时段参观', '在商户营业时段到访', '白天游览', '按所订船班出发', '白天游览', '经公共街道到访', '按约定时间登船'],
    types: ['城市历史遗产', '宗教建筑', '博物馆或体验场馆', '市场或地方商铺', '湖滨散步', '乘船游览', '自然景观', '历史街道', '游船码头'],
    towns: {Granada: '格拉纳达', Diriá: '迪里亚', Diriomo: '迪里奥莫', Nandaime: '南代梅'},
    next: '接着游览', department: '格拉纳达省',
  },
};

const kinds = ['city', 'church', 'museum', 'market', 'lake', 'boat', 'nature', 'street', 'pier'];

export function visitType(kind: string, locale: Locale) {
  const position = kinds.indexOf(kind);
  const labels = visitLabels[locale];
  return {type: labels.types[position], access: labels.access[position]};
}

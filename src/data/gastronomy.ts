
/* =====================================================
   GUÍA GASTRONÓMICA
   Alsacia y Selva Negra · 9–13 diciembre de 2026
   ===================================================== */

export type GastronomyCategory =
  | 'Cocina tradicional alsaciana'
  | 'Dulces y panadería'
  | 'Sabores de Alemania y la Selva Negra'
  | 'Bebidas navideñas';

export interface GastronomyItem {
  id: string;
  name: string;
  spanishName: string;
  description: string;
  ingredients: string[];
  category: GastronomyCategory;
  region: string;
  towns: string[];
  image: string;
  alt: string;
  tip: string;
  days: string[];
}

export interface GastronomyDayRecommendation {
  day: string;
  title: string;
  text: string;
  href: string;
}

export interface RestaurantFormula {
  name: string;
  pricePerPerson: string;
  groupPrice: string;
  inclusions: string[];
  recommended?: boolean;
  note?: string;
}

export interface RestaurantPlan {
  id?: string;
  name?: string;
  town?: string;
  day?: string;
  country?: string;
  moment?: string;
  category?: string;
  cuisine?: string;
  description?: string;
  specialties?: string[];
  price?: string;
  groupPrice?: string;
  menuPrices?: string[];
  rating?: number;
  reviews?: number;
  reviewSummary?: string;
  address?: string;
  officialUrl?: string;
  menuUrl?: string;
  mapsUrl?: string;
  bookingUrl?: string;
  phone?: string;
  hours?: string;
  bookingAdvice?: string;
  recommended?: boolean;
  tags?: string[];
  image?: string;
  formulas?: RestaurantFormula[];
  formulaNotice?: string;
  status: 'pendiente';
  reason: string;
}

/* =====================================================
   UTILIDADES
   ===================================================== */

const img = (name: string) =>
  `/images/gastronomia/${name}.jpg`;

const maps = (
  name: string,
  town: string,
  country = 'Francia'
) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${name}, ${town}, ${country}`
  )}`;

type RestaurantInput = Omit<
  RestaurantPlan,
  'status'
> & {
  id: string;
  name: string;
  town: string;
  day: string;
};

const restaurant = (
  data: RestaurantInput
): RestaurantPlan => ({
  ...data,
  status: 'pendiente',
  mapsUrl: data.mapsUrl ?? maps(
    data.name,
    data.town,
    data.country ?? 'Francia'
  ),
});

/* =====================================================
   PRESUPUESTO GASTRONÓMICO
   ===================================================== */

export const gastronomyBudget = {
  travelers: 5,
  target: 850,
  extraMargin: 100,
  maximum: 950,
  perPerson: 170,
  currency: 'EUR',
  note: 'Importes orientativos para cinco personas. No representan reservas confirmadas ni precios cerrados.',
};

export const mealBudget = [
  {
    day: '09',
    moment: 'Cena',
    place: 'Flamm’Anna',
    amount: 80,
  },
  {
    day: '09',
    moment: 'Dulces y chocolate',
    place: 'Colmar',
    amount: 25,
  },
  {
    day: '10',
    moment: 'Almuerzo',
    place: 'L’Atelier de Béné',
    amount: 100,
  },
  {
    day: '10',
    moment: 'Merienda',
    place: 'Riquewihr y Turckheim',
    amount: 35,
  },
  {
    day: '10',
    moment: 'Cena',
    place: 'La Soï',
    amount: 80,
  },
  {
    day: '11',
    moment: 'Almuerzo',
    place: 'Au 119',
    amount: 75,
  },
  {
    day: '11',
    moment: 'Merienda',
    place: 'Pâtisserie Christian',
    amount: 45,
  },
  {
    day: '11',
    moment: 'Cena',
    place: 'Le Tire-Bouchon',
    amount: 125,
  },
  {
    day: '12',
    moment: 'Almuerzo',
    place: 'Mercado medieval de Ribeauvillé',
    amount: 65,
  },
  {
    day: '12',
    moment: 'Merienda',
    place: 'Café Birnbräuer',
    amount: 40,
  },
  {
    day: '12',
    moment: 'Cena',
    place: 'Gasthaus Zum Turm',
    amount: 100,
  },
  {
    day: '09–13',
    moment: 'Desayunos y extras',
    place: 'Panaderías y supermercados',
    amount: 80,
  },
];

export const totalMealBudget = mealBudget.reduce(
  (total, meal) => total + meal.amount,
  0
);

/* =====================================================
   RESTAURANTES, CHOCOLATERÍAS Y CAFETERÍAS
   Los precios y valoraciones son datos de referencia.
   Los horarios navideños deben confirmarse.
   ===================================================== */

export const restaurantPlans: RestaurantPlan[] = [

  /* ---------------------------------------------------
     MIÉRCOLES 9 · COLMAR
     --------------------------------------------------- */

  restaurant({
    id: 'flammanna-09',
    name: 'Flamm’Anna',
    town: 'Colmar',
    day: '09',
    moment: 'Cena',
    category: 'Restaurante',
    cuisine: 'Cocina alsaciana',
    address: 'Quai de la Poissonnerie',
    description:
      'Restaurante especializado en tartes flambées junto al canal de Petite Venise. Su ubicación resulta especialmente interesante después de escuchar los villancicos infantiles en las barcas.',
    specialties: [
      'Tarte flambée tradicional',
      'Tarte flambée gratinada',
      'Especialidades alsacianas',
    ],
    price: '12–18 €',
    groupPrice: '60–90 €',
    rating: 4.4,
    reviews: 360,
    reviewSummary:
      'Se destaca la ubicación junto al canal, el trato cercano y la relación calidad-precio. Puede haber esperas en momentos de mucha afluencia.',
    recommended: true,
    tags: ['Económico', 'Con encanto', 'Nuestra elección'],
    bookingAdvice:
      'Consultar si admite reservas para cinco personas.',
    reason:
      'Primera opción para cenar después de los villancicos.',
  }),

  restaurant({
    id: 'schwendi-09',
    name: 'Schwendi Bier und Wistub',
    town: 'Colmar',
    day: '09',
    moment: 'Cena',
    category: 'Winstub',
    cuisine: 'Cocina tradicional alsaciana',
    address: 'Place de l’Ancienne Douane',
    description:
      'Taberna rústica situada en una de las plazas más animadas de Colmar, rodeada de edificios históricos y puestos navideños.',
    specialties: [
      'Choucroute',
      'Tartes flambées',
      'Cervezas alsacianas',
    ],
    price: '20–30 €',
    groupPrice: '100–150 €',
    rating: 4.0,
    reviews: 4000,
    reviewSummary:
      'Raciones generosas y ambiente tradicional. Las esperas pueden ser largas durante los mercados de Navidad.',
    bookingAdvice:
      'Según la información recopilada, funciona por orden de llegada. Confirmar antes.',
    tags: ['Tradicional', 'Ambiente navideño'],
    reason:
      'Alternativa céntrica para disfrutar del ambiente de los mercados.',
  }),

  restaurant({
    id: 'brenner-09',
    name: 'Wistub Brenner',
    town: 'Colmar',
    day: '09',
    moment: 'Cena',
    category: 'Winstub',
    cuisine: 'Cocina tradicional alsaciana',
    description:
      'Taberna tradicional próxima a Petite Venise, adecuada para una cena especial y tranquila en un ambiente auténticamente alsaciano.',
    specialties: [
      'Coq au Riesling',
      'Choucroute garnie',
      'Bibalakas',
    ],
    price: '34–50 €',
    groupPrice: '170–250 €',
    menuPrices: [
      'Menú de dos platos: 41,90 €',
      'Menú de tres platos: 49,90 €',
      'Plato principal de referencia: 33,90 €',
      'Menú infantil: 20,50 €; consultar edad máxima',
    ],
    rating: 4.3,
    reviews: 2500,
    reviewSummary:
      'Cocina regional bien valorada, raciones abundantes y ambiente acogedor.',
    bookingAdvice:
      'Muy recomendable reservar con antelación.',
    tags: ['Especial', 'Tradicional', 'Con encanto'],
    reason:
      'Alternativa para una cena gastronómica especial.',
  }),

  restaurant({
    id: 'artemise-09',
    name: 'L’Artémise',
    town: 'Colmar',
    day: '09',
    moment: 'Merienda',
    category: 'Salón de té',
    cuisine: 'Repostería artesanal',
    address: '10 Rue des Écoles',
    description:
      'Salón de té acogedor donde disfrutar de una pausa dulce, repostería artesanal y chocolate caliente.',
    specialties: [
      'Chocolate caliente',
      'Mont Blanc',
      'Pastelería francesa',
    ],
    price: '7–12 €',
    groupPrice: '35–60 €',
    officialUrl: 'https://www.lartemise-colmar.fr/',
    tags: ['Chocolate caliente', 'Con encanto'],
    recommended: true,
    reason:
      'Una pausa especial para entrar en calor durante el paseo.',
  }),

  restaurant({
    id: 'bockel-colmar',
    name: 'Jacques Bockel',
    town: 'Colmar',
    day: '09',
    moment: 'Dulces y compras',
    category: 'Chocolatería',
    cuisine: 'Chocolate artesanal',
    description:
      'Chocolatero alsaciano especializado en bombones, chocolates de distintos orígenes y creaciones de temporada.',
    specialties: [
      'Bombones artesanales',
      'Figuras navideñas',
      'Chocolate alsaciano',
    ],
    price: 'Según producto',
    officialUrl: 'https://www.chocolats.alsace/',
    tags: ['Chocolate artesanal', 'Navidad'],
    reason:
      'Comprar chocolates especiales y pequeños regalos navideños. Consultar la ubicación del puesto de 2026.',
  }),

  restaurant({
    id: 'marche-gourmand-09',
    name: 'Marché Gourmand',
    town: 'Colmar',
    day: '09',
    moment: 'Cena informal',
    category: 'Mercado gastronómico',
    address: 'Place de la Cathédrale',
    description:
      'Mercado dedicado a la gastronomía, interesante para probar diferentes especialidades sin sentarnos todos en un restaurante tradicional.',
    specialties: [
      'Cocina regional',
      'Platos calientes',
      'Repostería navideña',
    ],
    price: 'Según puesto',
    groupPrice: '50–100 € estimados',
    tags: ['Especial Navidad', 'Comida informal'],
    reason:
      'Alternativa flexible si los restaurantes están completos.',
  }),

  /* ---------------------------------------------------
     JUEVES 10 · EGUISHEIM
     --------------------------------------------------- */

  restaurant({
    id: 'atelier-bene',
    name: 'L’Atelier de Béné',
    town: 'Eguisheim',
    day: '10',
    moment: 'Almuerzo',
    category: 'Restaurante',
    cuisine: 'Cocina casera alsaciana',
    description:
      'Pequeño establecimiento de ambiente familiar, con productos locales y cocina tradicional. Una alternativa interesante a los restaurantes más turísticos.',
    specialties: [
      'Tartes flambées',
      'Cocina casera',
      'Productos regionales',
    ],
    price: '15–25 €',
    groupPrice: '75–125 €',
    rating: 4.6,
    reviews: 166,
    recommended: true,
    tags: ['Nuestra elección', 'Con encanto'],
    bookingAdvice:
      'Consultar apertura y reservar si es posible, debido a su tamaño reducido.',
    reason:
      'Primera opción propuesta para almorzar en Eguisheim.',
  }),

  restaurant({
    id: 'epicuriens-rempart',
    name: 'Les Épicuriens du Rempart',
    town: 'Eguisheim',
    day: '10',
    moment: 'Almuerzo o merienda',
    category: 'Salón de té',
    description:
      'Establecimiento informal con opciones dulces y saladas. Adecuado para comer algo ligero y continuar disfrutando del pueblo.',
    specialties: [
      'Quiches',
      'Crêpes',
      'Tartes flambées',
      'Croque-monsieur',
      'Gofres',
    ],
    price: '4,50–19,50 € por producto',
    groupPrice: '50–100 € estimados',
    tags: ['Económico', 'Comida informal'],
    reason:
      'Buena alternativa si queremos un almuerzo rápido y económico.',
  }),

  restaurant({
    id: 'caveau-eguisheim',
    name: 'Caveau d’Eguisheim',
    town: 'Eguisheim',
    day: '10',
    moment: 'Almuerzo',
    category: 'Restaurante tradicional',
    address: 'Entorno de la plaza del castillo',
    description:
      'Restaurante tradicional situado en el corazón histórico de Eguisheim, en un entorno de casas alsacianas, fuentes y calles medievales.',
    specialties: [
      'Tartes flambées',
      'Choucroute',
      'Cocina regional',
    ],
    price: '25–35 €',
    groupPrice: '125–175 €',
    rating: 4.4,
    reviews: 3500,
    reviewSummary:
      'Se valora especialmente su ubicación, el ambiente y las recomendaciones de productos regionales.',
    bookingAdvice:
      'Consultar disponibilidad para cinco personas.',
    tags: ['Con encanto', 'Comida especial'],
    reason:
      'Alternativa más especial si queremos almorzar con tranquilidad.',
  }),

  /* ---------------------------------------------------
     JUEVES 10 · RIQUEWIHR
     --------------------------------------------------- */

  restaurant({
    id: 'caveau-rois',
    name: 'Le Caveau des Rois',
    town: 'Riquewihr',
    day: '10',
    moment: 'Almuerzo alternativo',
    category: 'Winstub',
    address: '1 Rue Hederich',
    description:
      'Restaurante de ambiente rústico y tradicional, interesante para conocer la arquitectura y la cocina de las antiguas cavas alsacianas.',
    specialties: [
      'Cocina alsaciana',
      'Platos regionales',
      'Tartas caseras',
    ],
    price: '20–35 €',
    groupPrice: '100–175 €',
    tags: ['Con encanto', 'Tradicional'],
    reason:
      'Alternativa si finalmente no almorzamos en Eguisheim.',
  }),

  restaurant({
    id: 'bockel-riquewihr',
    name: 'Jacques Bockel',
    town: 'Riquewihr',
    day: '10',
    moment: 'Merienda y compras',
    category: 'Chocolatería',
    description:
      'Una oportunidad para descubrir chocolates artesanales y productos especiales de Navidad durante el recorrido por Riquewihr.',
    specialties: [
      'Bombones',
      'Chocolate artesanal',
      'Figuras navideñas',
    ],
    price: 'Según producto',
    officialUrl: 'https://www.chocolats.alsace/',
    tags: ['Chocolate artesanal', 'Navidad'],
    reason:
      'Comprobar la ubicación y apertura del puesto navideño.',
  }),

  restaurant({
    id: 'mercado-riquewihr',
    name: 'Mercado de Navidad de Riquewihr',
    town: 'Riquewihr',
    day: '10',
    moment: 'Merienda',
    category: 'Mercado navideño',
    description:
      'Los puestos del mercado son una buena opción para probar dulces alsacianos, comprar productos artesanales y tomar algo caliente mientras recorremos el pueblo.',
    specialties: [
      'Kougelhopf',
      'Bredele',
      'Pain d’épices',
      'Bebidas calientes',
    ],
    price: 'Según puesto',
    groupPrice: '20–40 € estimados',
    hours: '10:00–18:30, según el programa recopilado',
    recommended: true,
    tags: ['Especial Navidad', 'Merienda'],
    reason:
      'Disfrutar del mercado sin dedicar demasiado tiempo a una comida formal.',
  }),

  /* ---------------------------------------------------
     JUEVES 10 · TURCKHEIM
     --------------------------------------------------- */

  restaurant({
    id: 'mercado-turckheim',
    name: 'Mercado de Navidad de Turckheim',
    town: 'Turckheim',
    day: '10',
    moment: 'Merienda',
    category: 'Mercado navideño',
    description:
      'Pequeña parada gastronómica antes de asistir a la apertura del calendario de Adviento. El motivo previsto para el 10 de diciembre está relacionado con los bredalas.',
    specialties: [
      'Bredele y bredalas',
      'Chocolate caliente',
      'Bebidas calientes',
      'Dulces navideños',
    ],
    price: 'Según puesto',
    groupPrice: '15–30 € estimados',
    recommended: true,
    tags: ['Especial Navidad', 'Dulces tradicionales'],
    reason:
      'Entrar en calor mientras esperamos el calendario de las 17:00. La oferta concreta de puestos debe comprobarse.',
  }),

  /* ---------------------------------------------------
     JUEVES 10 · CENA EN COLMAR
     --------------------------------------------------- */

  restaurant({
    id: 'la-soi',
    name: 'Restaurant La Soï',
    town: 'Colmar',
    day: '10',
    moment: 'Cena',
    category: 'Restaurante',
    cuisine: 'Tartes flambées',
    description:
      'Pequeño restaurante especializado en tartes flambées de masa fina y crujiente. Una opción informal, tradicional y bien valorada para compartir varios sabores.',
    specialties: [
      'Tarte flambée tradicional',
      'Tarte flambée gratinada',
      'Tartes flambées variadas',
    ],
    price: '10–20 €',
    groupPrice: '50–100 €',
    rating: 4.7,
    reviews: 2300,
    reviewSummary:
      'Destacan la calidad de las tartes flambées, la amabilidad del personal y la relación calidad-precio.',
    phone: '+33 3 89 29 63 50',
    hours:
      'Cierre habitual los miércoles según la información recopilada. Confirmar apertura del jueves.',
    bookingAdvice:
      'Consultar reserva telefónica para cinco personas.',
    recommended: true,
    tags: ['Nuestra elección', 'Económico', 'Tradicional'],
    reason:
      'Primera opción para la cena del jueves en Colmar.',
  }),

  restaurant({
    id: 'flammanna-10',
    name: 'Flamm’Anna',
    town: 'Colmar',
    day: '10',
    moment: 'Cena alternativa',
    category: 'Restaurante',
    description:
      'Restaurante de tartes flambées junto a los canales de Petite Venise.',
    specialties: ['Tartes flambées'],
    price: '12–18 €',
    groupPrice: '60–90 €',
    rating: 4.4,
    tags: ['Económico', 'Con encanto'],
    reason:
      'Alternativa si La Soï está completo.',
  }),

  restaurant({
    id: 'schwendi-10',
    name: 'Schwendi Bier und Wistub',
    town: 'Colmar',
    day: '10',
    moment: 'Cena alternativa',
    category: 'Winstub',
    description:
      'Taberna tradicional en plena Place de l’Ancienne Douane.',
    specialties: ['Choucroute', 'Cocina alsaciana'],
    price: '20–30 €',
    groupPrice: '100–150 €',
    rating: 4.0,
    tags: ['Tradicional', 'Ambiente navideño'],
    reason:
      'Alternativa para una cena tradicional más completa.',
  }),

  restaurant({
    id: 'brenner-10',
    name: 'Wistub Brenner',
    town: 'Colmar',
    day: '10',
    moment: 'Cena especial',
    category: 'Winstub',
    description:
      'Taberna alsaciana tradicional próxima a Petite Venise.',
    specialties: [
      'Coq au Riesling',
      'Choucroute',
      'Bibalakas',
    ],
    price: '34–50 €',
    groupPrice: '170–250 €',
    rating: 4.3,
    tags: ['Especial', 'Con encanto'],
    reason:
      'Alternativa para una cena especial si queremos ampliar el presupuesto de esta jornada.',
  }),

  /* ---------------------------------------------------
     VIERNES 11 · KAYSERSBERG
     --------------------------------------------------- */

  restaurant({
    id: 'au-119',
    name: 'Au 119',
    town: 'Kaysersberg',
    day: '11',
    moment: 'Almuerzo',
    category: 'Brasserie',
    description:
      'Establecimiento informal con opciones económicas de cocina alsaciana. Encaja bien con el tiempo limitado antes de salir hacia Estrasburgo.',
    specialties: [
      'Tartes flambées',
      'Crêpes saladas',
      'Choucroute',
      'Baeckeoffe',
    ],
    price: '10–20 €',
    groupPrice: '50–100 €',
    menuPrices: [
      'Tarte flambée: 10 €',
      'Crêpes saladas: 6–8 €',
      'Choucroute: 20 €',
      'Baeckeoffe: 20 €',
      'Gofres: desde 3,50 €',
    ],
    recommended: true,
    tags: ['Nuestra elección', 'Económico'],
    bookingAdvice:
      'Confirmar que ofrece servicio desde las 12:00.',
    reason:
      'Primera opción para almorzar antes de continuar hacia Estrasburgo.',
  }),

  restaurant({
    id: 'palme-or',
    name: 'La Palme d’Or',
    town: 'Kaysersberg',
    day: '11',
    moment: 'Almuerzo o merienda',
    category: 'Brasserie y salón de té',
    address: '96 Rue du Général de Gaulle',
    description:
      'Brasserie tradicional situada en el casco histórico, interesante para una comida informal o una pausa dulce.',
    specialties: [
      'Cocina regional',
      'Repostería',
      'Bebidas calientes',
    ],
    price: '15–25 €',
    groupPrice: '75–125 €',
    tags: ['Comida informal', 'Con encanto'],
    hours:
      'Consultar horario especial de Navidad y servicio continuo.',
    reason:
      'Alternativa flexible para almorzar sin retrasar el itinerario.',
  }),

  restaurant({
    id: 'chambard',
    name: 'Winstub du Chambard – Olivier Nasti',
    town: 'Kaysersberg',
    day: '11',
    moment: 'Almuerzo especial',
    category: 'Winstub',
    description:
      'Taberna tradicional vinculada al complejo gastronómico Le Chambard. Cocina regional elaborada con especial atención a la calidad del producto.',
    specialties: [
      'Cocina tradicional alsaciana',
      'Platos regionales',
    ],
    price: '30–45 €',
    groupPrice: '150–225 €',
    rating: 4.4,
    reviews: 740,
    reviewSummary:
      'Se destaca la calidad del producto y la elaboración cuidada de las recetas tradicionales.',
    bookingAdvice:
      'Reservar y confirmar duración del servicio.',
    tags: ['Gastronomía especial', 'Tradicional'],
    reason:
      'Alternativa gastronómica de mayor nivel si disponemos de tiempo.',
  }),

  restaurant({
    id: 'strackar',
    name: 'Chocolaterie Vincent Strackar',
    town: 'Kaysersberg',
    day: '11',
    moment: 'Dulces y compras',
    category: 'Chocolatería',
    description:
      'Chocolatería artesanal donde descubrir elaboraciones de chocolate y productos de temporada.',
    specialties: [
      'Chocolate artesanal',
      'Bombones',
      'Creaciones navideñas',
    ],
    price: 'Según producto',
    officialUrl: 'https://www.chocolaterie-strackar.fr/',
    recommended: true,
    tags: ['Chocolate artesanal', 'Navidad'],
    reason:
      'Una parada especialmente interesante para los amantes del chocolate.',
  }),

  restaurant({
    id: 'mercado-kaysersberg',
    name: 'Mercado artesanal de Kaysersberg',
    town: 'Kaysersberg',
    day: '11',
    moment: 'Dulces y degustaciones',
    category: 'Mercado navideño',
    description:
      'Mercado conocido por su orientación artesanal. Interesa especialmente para descubrir dulces tradicionales, productos regionales y regalos gastronómicos.',
    specialties: [
      'Bredele',
      'Kougelhopf',
      'Mannala',
      'Berawecka',
      'Chocolate caliente',
    ],
    price: 'Según puesto',
    tags: ['Especial Navidad', 'Artesanía'],
    reason:
      'Combinar las compras navideñas con pequeñas degustaciones.',
  }),

  /* ---------------------------------------------------
     VIERNES 11 · ESTRASBURGO
     --------------------------------------------------- */

  restaurant({
    id: 'christian',
    name: 'Pâtisserie Christian',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Merienda',
    category: 'Pastelería y salón de té',
    description:
      'Pastelería histórica de ambiente elegante, especialmente interesante por sus salones, su repostería francesa y sus elaboraciones de chocolate.',
    specialties: [
      'Chocolate caliente',
      'Pastelería francesa',
      'Bombones',
    ],
    price: '8–14 €',
    groupPrice: '40–70 €',
    officialUrl: 'https://www.christian.fr/',
    recommended: true,
    tags: [
      'Nuestra elección',
      'Chocolate caliente',
      'Con encanto',
    ],
    reason:
      'Una de las meriendas especiales que queremos disfrutar durante el viaje.',
  }),

  restaurant({
    id: 'bistrot-chocolat',
    name: 'Bistrot & Chocolat',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Merienda o comida informal',
    category: 'Chocolatería y bistró',
    address: '8 Rue de la Râpe',
    description:
      'Establecimiento especializado en chocolate caliente y propuestas vegetarianas. Una alternativa interesante a los restaurantes tradicionales alsacianos.',
    specialties: [
      'Chocolate caliente',
      'Repostería',
      'Cocina vegetariana',
    ],
    price: '8–18 € estimados',
    groupPrice: '40–90 €',
    menuPrices: [
      'Plato del día de referencia: desde 12,90 €',
    ],
    officialUrl: 'https://www.bistrotetchocolat.fr/',
    tags: ['Chocolate caliente', 'Comida informal'],
    reason:
      'Alternativa para una merienda diferente cerca de la catedral.',
  }),

  restaurant({
    id: 'tire-bouchon',
    name: 'Le Tire-Bouchon',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Cena',
    category: 'Winstub',
    description:
      'Restaurante tradicional próximo a la catedral, con ambiente alsaciano y una carta de platos regionales. Buena opción para disfrutar de una cena completa antes de continuar hacia Sélestat.',
    specialties: [
      'Choucroute',
      'Baeckeoffe',
      'Codillo al Munster',
      'Cordon bleu',
    ],
    price: '21–35 €',
    groupPrice: '105–175 €',
    menuPrices: [
      'Platos principales: 20,90–27,90 €',
      'Menú de tres platos: desde 31,90 €',
      'Menú infantil: 10,90–12,50 €; consultar edad máxima',
    ],
    rating: 4.3,
    reviews: 6000,
    reviewSummary:
      'Buena valoración de la cocina regional y de las raciones. Algunas opiniones señalan un servicio apresurado cerca de la hora de cierre.',
    recommended: true,
    bookingAdvice:
      'Intentar reservar una mesa para cinco a las 19:00.',
    tags: ['Nuestra elección', 'Con encanto', 'Tradicional'],
    reason:
      'Primera opción para una cena alsaciana especial en Estrasburgo.',
  }),

  restaurant({
    id: 'fink-stuebel',
    name: 'Fink Stuebel',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Cena',
    category: 'Winstub',
    description:
      'Taberna tradicional de ambiente íntimo y acogedor, con decoración de madera y recetas regionales.',
    specialties: [
      'Cocina alsaciana',
      'Guisos tradicionales',
      'Especialidades regionales',
    ],
    price: '25–35 €',
    groupPrice: '125–175 €',
    rating: 4.6,
    reviews: 1100,
    reviewSummary:
      'Se valora especialmente el ambiente auténtico, la cocina casera y la decoración tradicional.',
    bookingAdvice:
      'Consultar reserva anticipada.',
    tags: ['Mucho encanto', 'Tradicional'],
    reason:
      'Alternativa especialmente interesante por su ambiente.',
  }),

  restaurant({
    id: 'flams',
    name: 'Flam’s Strasbourg – Rue des Frères',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Cena · 19:00',
    category: 'Restaurante',
    cuisine: 'Cocina tradicional alsaciana',
    address: '29 rue des Frères, 67000 Strasbourg, Francia',
    description:
      'Restaurante de flammekueches ilimitadas preparadas al momento, en pleno centro histórico y cerca de la catedral de Estrasburgo.',
    specialties: [
      'Flammekueches ilimitadas',
      'Fórmulas clásicas, creativas y gourmet',
    ],
    price: 'Fórmula Navidad: 23,90 € por persona',
    groupPrice: '119,50 € para cinco personas',
    officialUrl: 'https://flams.fr/',
    menuUrl: 'https://flams.fr/index.php/carte-flams-freres/',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Flams+29+rue+des+Freres+Strasbourg',
    phone: '+33388363690',
    hours:
      'Lunes–jueves 11:30–23:00 · viernes y sábado 11:30–00:00 · domingo 11:30–23:00',
    bookingAdvice:
      'Recomendado para las 19:00 del viernes 11. Pendiente de reserva; confirmar especialmente la disponibilidad de la fórmula Navidad.',
    recommended: true,
    tags: ['Nuestra recomendación', 'Flammekueches ilimitadas', 'Centro histórico'],
    formulas: [
      {
        name: 'Alsaciana',
        pricePerPerson: '15,90 € por persona',
        groupPrice: '79,50 € los cinco',
        inclusions: [
          'Flammekueches clásicas y de pollo ilimitadas',
          'Una ensalada verde pequeña',
        ],
      },
      {
        name: 'Hopla',
        pricePerPerson: '21,90 € por persona',
        groupPrice: '109,50 € los cinco',
        inclusions: [
          'Flammekueches clásicas, de pollo, creaciones especiales y gourmet ilimitadas',
          'Un entrante o un postre por persona',
        ],
      },
      {
        name: 'Navidad',
        pricePerPerson: '23,90 € por persona',
        groupPrice: '119,50 € los cinco',
        inclusions: [
          'Todas las flammekueches saladas ilimitadas',
          'Una bebida de aperitivo por persona: cerveza, Kir tradicional o navideño, vino blanco, zumo, refresco o agua mineral',
          'Un entrante o un postre por persona; postres de carta o media flammekueche dulce',
        ],
        recommended: true,
        note:
          'Confirmar que esta fórmula especial esté disponible el 11 de diciembre.',
      },
    ],
    formulaNotice:
      'Toda la mesa debe contratar la misma fórmula. Los cinco viajeros aplican tarifa de adulto.',
    reason:
      'Primera opción para la cena del viernes: está cerca de la catedral y permite una cena ágil y compartida a las 19:00.',
  }),

  restaurant({
    id: 'pont-saint-martin',
    name: 'Au Pont Saint-Martin',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Cena',
    category: 'Restaurante',
    description:
      'Restaurante situado en un entorno histórico junto al canal de Petite France. Su principal atractivo es la arquitectura y las vistas.',
    specialties: [
      'Cocina regional',
      'Especialidades alsacianas',
    ],
    price: '25–40 €',
    groupPrice: '125–200 €',
    rating: 3.6,
    reviews: 4700,
    reviewSummary:
      'Las vistas y el edificio destacan positivamente, aunque existen opiniones irregulares sobre el servicio y la relación calidad-precio.',
    tags: ['Vistas', 'Edificio histórico'],
    reason:
      'Alternativa de menor prioridad, interesante principalmente por su ubicación.',
  }),

  restaurant({
    id: 'bockel-strasbourg',
    name: 'Jacques Bockel',
    town: 'Estrasburgo',
    day: '11',
    moment: 'Dulces y compras',
    category: 'Chocolatería',
    description:
      'Chocolate artesanal alsaciano y productos especiales de temporada.',
    specialties: [
      'Bombones',
      'Figuras navideñas',
      'Chocolate artesanal',
    ],
    price: 'Según producto',
    officialUrl: 'https://www.chocolats.alsace/',
    tags: ['Chocolate artesanal', 'Navidad'],
    reason:
      'Consultar los puntos de venta durante los mercados navideños.',
  }),

  /* ---------------------------------------------------
     SÁBADO 12 · RIBEAUVILLÉ
     --------------------------------------------------- */

  restaurant({
    id: 'mercado-medieval',
    name: 'Mercado medieval de Ribeauvillé',
    town: 'Ribeauvillé',
    day: '12',
    moment: 'Almuerzo',
    category: 'Experiencia gastronómica',
    description:
      'Comer en el mercado forma parte de la experiencia medieval. Los puestos, personajes de época, músicos y ambiente festivo convierten el almuerzo en una actividad turística.',
    specialties: [
      'Carnes asadas',
      'Gastronomía medieval',
      'Productos alsacianos',
      'Bebidas calientes',
    ],
    price: 'Según puesto',
    groupPrice: '50–80 € estimados',
    hours: '10:00–19:00',
    officialUrl:
      'https://www.ribeauville.fr/fr/marche-de-noel-medieval-1.html',
    recommended: true,
    tags: ['Imprescindible', 'Especial Navidad'],
    reason:
      'Nuestra primera opción para almorzar y disfrutar de la ambientación medieval.',
  }),

  restaurant({
    id: 'pfifferhus',
    name: 'Winstub Zum Pfifferhus',
    town: 'Ribeauvillé',
    day: '12',
    moment: 'Almuerzo alternativo',
    category: 'Winstub',
    description:
      'Taberna tradicional de ambiente rústico situada en el casco histórico. Una buena alternativa para comer a cubierto si hace demasiado frío.',
    specialties: [
      'Choucroute',
      'Tartes flambées',
      'Cocina alsaciana',
    ],
    price: '20–30 €',
    groupPrice: '100–150 €',
    rating: 4.2,
    reviews: 830,
    tags: ['Con encanto', 'Tradicional'],
    bookingAdvice:
      'Consultar disponibilidad durante el mercado medieval.',
    reason:
      'Alternativa a cubierto si la meteorología no acompaña.',
  }),

  restaurant({
    id: 'schaal',
    name: 'Schaal & Co',
    town: 'Ribeauvillé',
    day: '12',
    moment: 'Desayuno o pausa dulce',
    category: 'Pastelería',
    address: '28 Grand Rue',
    description:
      'Pastelería artesanal situada en plena calle histórica. Interesante para probar repostería alsaciana y chocolate caliente durante la mañana.',
    specialties: [
      'Chocolate caliente',
      'Kougelhopf',
      'Pastelería artesanal',
    ],
    price: '6–12 € estimados',
    groupPrice: '30–60 €',
    officialUrl: 'https://schaalandco.com/',
    hours:
      'Horario habitual recopilado: 07:00–12:00 y 14:00–17:00. Confirmar horario especial.',
    tags: ['Chocolate caliente', 'Repostería'],
    reason:
      'Una pausa dulce antes del almuerzo medieval.',
  }),

  /* ---------------------------------------------------
     SÁBADO 12 · GENGENBACH
     --------------------------------------------------- */

  restaurant({
    id: 'birnbrauer',
    name: 'Café Birnbräuer',
    town: 'Gengenbach',
    country: 'Alemania',
    day: '12',
    moment: 'Merienda',
    category: 'Pastelería y cafetería',
    description:
      'Confitería tradicional propuesta para disfrutar de la repostería alemana y probar una auténtica tarta Selva Negra.',
    specialties: [
      'Schwarzwälder Kirschtorte',
      'Bombones',
      'Tartas artesanales',
      'Café y chocolate caliente',
    ],
    price: '7–12 €',
    groupPrice: '35–60 €',
    hours:
      'Confirmar nombre comercial, horario y disponibilidad de tarta Selva Negra.',
    recommended: true,
    tags: ['Nuestra elección', 'Experiencia especial'],
    reason:
      'Probar la tarta Selva Negra en su región de origen. Preguntar si contiene kirsch.',
  }),

  restaurant({
    id: 'zum-turm',
    name: 'Gasthaus Zum Turm',
    town: 'Gengenbach',
    country: 'Alemania',
    day: '12',
    moment: 'Cena',
    category: 'Taberna alemana',
    cuisine: 'Cocina tradicional alemana',
    description:
      'Taberna tradicional propuesta para nuestra última cena del viaje, con especialidades regionales y un ambiente acogedor.',
    specialties: [
      'Schweinshaxe',
      'Salchichas alemanas',
      'Cocina regional de Baden',
    ],
    price: '11–30 €',
    groupPrice: '55–150 €',
    rating: 4.6,
    reviews: 575,
    reviewSummary:
      'Se destacan las raciones abundantes, el trato cercano y el ambiente tradicional.',
    recommended: true,
    bookingAdvice:
      'Confirmar apertura y reservar sobre las 18:30 si el servicio permite salir a tiempo.',
    tags: ['Nuestra elección', 'Tradicional', 'Con encanto'],
    reason:
      'Despedir el viaje con una cena alemana tradicional.',
  }),

  restaurant({
    id: 'cocotte',
    name: 'Cocotte – Die Schwarzwald Brasserie',
    town: 'Gengenbach',
    country: 'Alemania',
    day: '12',
    moment: 'Cena alternativa',
    category: 'Brasserie',
    description:
      'Restaurante de cocina regional de Baden con una presentación más contemporánea.',
    specialties: [
      'Cocina regional',
      'Especialidades de temporada',
    ],
    price: '20–30 €',
    groupPrice: '100–150 €',
    rating: 4.5,
    reviews: 460,
    reviewSummary:
      'Buena valoración de la cocina regional y del servicio.',
    tags: ['Comida especial', 'Cocina regional'],
    reason:
      'Alternativa si Gasthaus Zum Turm está completo.',
  }),

  restaurant({
    id: 'mercado-gengenbach',
    name: 'Mercado de Adviento de Gengenbach',
    town: 'Gengenbach',
    country: 'Alemania',
    day: '12',
    moment: 'Merienda o cena informal',
    category: 'Mercado navideño',
    address: 'Marktplatz',
    description:
      'El mercado alemán es una excelente alternativa para cenar después de la apertura de la ventana del calendario de Adviento. Permite probar diferentes productos y continuar disfrutando del ambiente navideño.',
    specialties: [
      'Bratwurst',
      'Flammkuchen',
      'Gebrannte Mandeln',
      'Lebkuchen',
      'Stollen',
      'Glühwein',
      'Kinderpunsch',
    ],
    price: 'Según puesto',
    groupPrice: '40–75 € estimados',
    hours: '11:30–20:00, según el programa recopilado',
    tags: ['Especial Navidad', 'Económico'],
    reason:
      'La mejor alternativa si queremos cenar sin retrasar la salida hacia el alojamiento.',
  }),
];

/* =====================================================
   GUÍA GASTRONÓMICA POR JORNADAS
   ===================================================== */

export const gastronomyDays: GastronomyDayRecommendation[] = [
  {
    day: 'Miércoles 9',
    title: 'Colmar',
    text:
      'Nuestra primera tarde navideña. Podemos tomar chocolate caliente en L’Artémise, descubrir chocolates artesanales y cenar junto a Petite Venise después de escuchar los villancicos en las barcas. Flamm’Anna es nuestra primera opción; Schwendi, Wistub Brenner y el Marché Gourmand son buenas alternativas.',
    href: '/itinerario/09-diciembre/',
  },
  {
    day: 'Jueves 10',
    title: 'Eguisheim, Riquewihr y Turckheim',
    text:
      'Almuerzo tradicional en Eguisheim, dulces artesanales en Riquewihr y una bebida caliente en Turckheim antes del calendario de Adviento. Regresaremos a Colmar para cenar tartes flambées en La Soï o disfrutar de alguna de nuestras winstubs seleccionadas.',
    href: '/itinerario/10-diciembre/',
  },
  {
    day: 'Viernes 11',
    title: 'Kaysersberg y Estrasburgo',
    text:
      'Almuerzo temprano en Kaysersberg, visita a una chocolatería artesanal y merienda especial en el salón de té Christian de Estrasburgo. Para cenar a las 19:00, Flam’s Strasbourg – Rue des Frères es nuestra recomendación; Le Tire-Bouchon y Fink Stuebel se mantienen como alternativas.',
    href: '/itinerario/11-diciembre/',
  },
  {
    day: 'Sábado 12',
    title: 'Ribeauvillé y Gengenbach',
    text:
      'Almuerzo entre los puestos del mercado medieval de Ribeauvillé. Por la tarde, una auténtica tarta Selva Negra en Gengenbach y una cena alemana tradicional después de la apertura del calendario de Adviento.',
    href: '/itinerario/12-diciembre/',
  },
  {
    day: 'Domingo 13',
    title: 'Regreso a Sevilla',
    text:
      'Preparar la noche anterior un pequeño desayuno con panadería alemana, fruta y otros productos fáciles de transportar. El vuelo sale muy temprano, por lo que no programaremos visitas gastronómicas.',
    href: '/itinerario/13-diciembre/',
  },
];

/* =====================================================
   ESPECIALIDADES GASTRONÓMICAS
   Solo se asignan imágenes específicas disponibles.
   ===================================================== */

export const gastronomy: GastronomyItem[] = [
  {
    id: 'flammekueche',
    name: 'Tarte flambée',
    spanishName: 'Tarta flambada alsaciana',
    description:
      'Una de las grandes especialidades de Alsacia. Consiste en una masa de pan extremadamente fina cubierta con crema, cebolla y pequeños trozos de panceta. Tradicionalmente se cocinaba en hornos de leña y servía para comprobar su temperatura antes de introducir el pan. Se come caliente y resulta perfecta para compartir.',
    ingredients: [
      'Masa fina',
      'Crème fraîche',
      'Cebolla',
      'Panceta',
    ],
    category: 'Cocina tradicional alsaciana',
    region: 'Alsacia',
    towns: ['Colmar', 'Eguisheim', 'Kaysersberg'],
    image: img('flammkueche'),
    alt: 'Tarte flambée tradicional alsaciana',
    tip:
      'Pedid varias para compartir y probad la versión tradicional y la gratinada.',
    days: ['09', '10', '11'],
  },
  {
    id: 'choucroute',
    name: 'Choucroute garnie',
    spanishName: 'Chucrut con guarnición',
    description:
      'Plato emblemático de la cocina alsaciana elaborado con col fermentada, cocinada lentamente y acompañada de diferentes carnes, salchichas y patatas. Su sabor ligeramente ácido contrasta con la contundencia de las carnes.',
    ingredients: [
      'Col fermentada',
      'Salchichas',
      'Patatas',
      'Carne de cerdo',
    ],
    category: 'Cocina tradicional alsaciana',
    region: 'Alsacia',
    towns: ['Colmar', 'Eguisheim', 'Estrasburgo'],
    image: img('choucroute'),
    alt: 'Choucroute garnie con carnes y patatas',
    tip:
      'Es un plato abundante. Mejor pedirlo cuando dispongamos de tiempo para comer tranquilamente.',
    days: ['09', '10', '11'],
  },
  {
    id: 'baeckeoffe',
    name: 'Baeckeoffe',
    spanishName: 'Guiso alsaciano al horno',
    description:
      'Guiso tradicional de carnes marinadas en vino blanco, patatas y cebolla, cocinado lentamente en una cazuela de barro. Su nombre está relacionado con el horno del panadero, donde antiguamente se llevaban a cocinar las cazuelas familiares.',
    ingredients: [
      'Patatas',
      'Cerdo',
      'Ternera',
      'Cordero',
      'Vino blanco',
    ],
    category: 'Cocina tradicional alsaciana',
    region: 'Alsacia',
    towns: ['Eguisheim', 'Kaysersberg', 'Estrasburgo'],
    image: img('baeckeoffe'),
    alt: 'Baeckeoffe alsaciano en cazuela tradicional',
    tip:
      'Consultar disponibilidad, porque su elaboración requiere varias horas.',
    days: ['10', '11'],
  },
  {
    id: 'coq-riesling',
    name: 'Coq au Riesling',
    spanishName: 'Pollo al vino Riesling',
    description:
      'Receta alsaciana en la que el pollo se cocina lentamente con vino blanco Riesling, verduras y una salsa cremosa. Es una expresión de la importancia de los vinos blancos en la gastronomía regional.',
    ingredients: [
      'Pollo',
      'Riesling',
      'Champiñones',
      'Nata',
    ],
    category: 'Cocina tradicional alsaciana',
    region: 'Alsacia',
    towns: ['Colmar', 'Estrasburgo'],
    image: '',
    alt: '',
    tip: 'Buscarlo en las cartas de las winstubs tradicionales.',
    days: ['09', '10', '11'],
  },
  {
    id: 'spatzle',
    name: 'Spätzle',
    spanishName: 'Pasta fresca centroeuropea',
    description:
      'Pequeñas piezas de pasta elaboradas con huevo y harina, muy habituales en el sur de Alemania y en Alsacia. Se sirven como acompañamiento de guisos o como plato principal con queso y cebolla.',
    ingredients: ['Harina', 'Huevo', 'Mantequilla'],
    category: 'Cocina tradicional alsaciana',
    region: 'Alsacia y Alemania',
    towns: ['Estrasburgo', 'Gengenbach'],
    image: '',
    alt: '',
    tip: 'Buena opción para quienes prefieren sabores suaves.',
    days: ['11', '12'],
  },
  {
    id: 'munster',
    name: 'Munster',
    spanishName: 'Queso tradicional de Alsacia',
    description:
      'Queso de leche de vaca originario de los Vosgos, reconocido por su corteza lavada, textura cremosa y aroma intenso. Se consume solo, acompañado de pan o incorporado a platos calientes.',
    ingredients: ['Leche de vaca', 'Sal'],
    category: 'Cocina tradicional alsaciana',
    region: 'Valle de Munster',
    towns: ['Colmar', 'Kaysersberg', 'Estrasburgo'],
    image: '',
    alt: '',
    tip:
      'Probarlo en una tarte flambée o acompañado de pan y comino.',
    days: ['09', '10', '11'],
  },
  {
    id: 'fondue',
    name: 'Fondue de fromage',
    spanishName: 'Fondue de queso',
    description:
      'Aunque la fondue se asocia especialmente con Suiza y las regiones alpinas, también puede encontrarse en establecimientos alsacianos. Consiste en compartir una cazuela de queso fundido en la que se sumergen pequeños trozos de pan.',
    ingredients: ['Queso', 'Pan', 'Vino blanco'],
    category: 'Cocina tradicional alsaciana',
    region: 'Europa central',
    towns: ['Eguisheim', 'Colmar'],
    image: '',
    alt: '',
    tip:
      'Una comida diferente para compartir. Consultar qué quesos utilizan.',
    days: ['09', '10'],
  },
  {
    id: 'bretzel',
    name: 'Bretzel',
    spanishName: 'Pretzel salado',
    description:
      'Pieza de pan de forma entrelazada, corteza tostada y pequeños cristales de sal. Es habitual tanto en Alsacia como en Alemania y puede encontrarse en panaderías y mercados navideños.',
    ingredients: ['Harina', 'Levadura', 'Sal'],
    category: 'Dulces y panadería',
    region: 'Alsacia y Alemania',
    towns: ['Colmar', 'Estrasburgo', 'Gengenbach'],
    image: '',
    alt: '',
    tip: 'Ideal como tentempié durante los recorridos.',
    days: ['09', '11', '12'],
  },
  {
    id: 'kougelhopf',
    name: 'Kougelhopf',
    spanishName: 'Brioche tradicional alsaciano',
    description:
      'Bollo tradicional horneado en un molde alto y estriado que le proporciona su característica forma. La versión dulce suele incorporar pasas y almendras, aunque también existen versiones saladas.',
    ingredients: [
      'Harina',
      'Mantequilla',
      'Huevos',
      'Pasas',
      'Almendras',
    ],
    category: 'Dulces y panadería',
    region: 'Alsacia',
    towns: ['Colmar', 'Riquewihr', 'Kaysersberg'],
    image: '',
    alt: '',
    tip:
      'Comprar uno artesanal para compartir en el desayuno del día siguiente.',
    days: ['09', '10', '11'],
  },
  {
    id: 'bredele',
    name: 'Bredele',
    spanishName: 'Galletas navideñas alsacianas',
    description:
      'Pequeñas galletas que las familias alsacianas preparan tradicionalmente durante el Adviento. Existen numerosas variedades, con mantequilla, almendras, canela, anís y diferentes formas navideñas.',
    ingredients: [
      'Mantequilla',
      'Harina',
      'Almendras',
      'Especias',
    ],
    category: 'Dulces y panadería',
    region: 'Alsacia',
    towns: ['Colmar', 'Turckheim', 'Kaysersberg'],
    image: '',
    alt: '',
    tip:
      'Especialmente interesantes en Turckheim por el motivo del calendario del 10 de diciembre.',
    days: ['09', '10', '11'],
  },
  {
    id: 'mannala',
    name: 'Mannala',
    spanishName: 'Muñeco de brioche',
    description:
      'Pequeño bollo con forma humana asociado a la festividad de San Nicolás, celebrada el 6 de diciembre. Es uno de los productos más representativos de la repostería alsaciana de Adviento.',
    ingredients: [
      'Harina',
      'Leche',
      'Mantequilla',
      'Huevos',
    ],
    category: 'Dulces y panadería',
    region: 'Alsacia',
    towns: ['Colmar', 'Kaysersberg'],
    image: '',
    alt: '',
    tip:
      'Buscarlo en panaderías artesanales si continúa disponible después de San Nicolás.',
    days: ['09', '10', '11'],
  },
  {
    id: 'berawecka',
    name: 'Berawecka',
    spanishName: 'Pan navideño de frutas',
    description:
      'Especialidad navideña densa y aromática elaborada principalmente con frutas secas, peras deshidratadas, frutos secos y especias. Se consume en pequeñas porciones y se conserva durante bastante tiempo.',
    ingredients: [
      'Peras secas',
      'Frutas deshidratadas',
      'Nueces',
      'Especias',
    ],
    category: 'Dulces y panadería',
    region: 'Alsacia',
    towns: ['Kaysersberg', 'Estrasburgo'],
    image: '',
    alt: '',
    tip: 'Un producto interesante para comprar como recuerdo.',
    days: ['11'],
  },
  {
    id: 'pain-epices',
    name: 'Pain d’épices',
    spanishName: 'Pan de especias',
    description:
      'Dulce aromático elaborado con miel y especias, especialmente popular durante la Navidad. Puede encontrarse en forma de bizcocho, pequeñas figuras decoradas o piezas de repostería.',
    ingredients: [
      'Miel',
      'Harina',
      'Canela',
      'Anís',
    ],
    category: 'Dulces y panadería',
    region: 'Alsacia',
    towns: ['Riquewihr', 'Kaysersberg', 'Estrasburgo'],
    image: '',
    alt: '',
    tip: 'Combina especialmente bien con chocolate caliente.',
    days: ['10', '11'],
  },
  {
    id: 'bratwurst',
    name: 'Bratwurst',
    spanishName: 'Salchicha alemana a la parrilla',
    description:
      'Salchicha tradicional alemana preparada a la parrilla y servida habitualmente dentro de un panecillo. Es una de las comidas más populares de los mercados navideños alemanes.',
    ingredients: [
      'Carne',
      'Sal',
      'Especias',
      'Pan',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Alemania',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Una buena alternativa para cenar rápidamente después del calendario de Adviento.',
    days: ['12'],
  },
  {
    id: 'flammkuchen',
    name: 'Flammkuchen',
    spanishName: 'Tarta fina de Baden y Alsacia',
    description:
      'Nombre alemán de la tarte flambée. Es una especialidad compartida por las regiones situadas a ambos lados del Rin, con numerosas variantes de queso, cebolla y otros ingredientes.',
    ingredients: [
      'Masa fina',
      'Nata agria',
      'Cebolla',
      'Panceta',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Baden y Alsacia',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip: 'Comparar la versión alemana con la alsaciana.',
    days: ['12'],
  },
  {
    id: 'black-forest-cake',
    name: 'Schwarzwälder Kirschtorte',
    spanishName: 'Tarta Selva Negra',
    description:
      'Una de las tartas más famosas de Alemania. Combina capas de bizcocho de chocolate, nata montada y cerezas. La receta tradicional incorpora kirsch, un aguardiente de cerezas asociado a la región de la Selva Negra.',
    ingredients: [
      'Chocolate',
      'Nata',
      'Cerezas',
      'Kirsch',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Selva Negra',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Nuestra merienda imprescindible en Alemania. Preguntar por una versión sin alcohol para el adolescente y el conductor.',
    days: ['12'],
  },
  {
    id: 'schweinshaxe',
    name: 'Schweinshaxe',
    spanishName: 'Codillo de cerdo asado',
    description:
      'Plato contundente de la gastronomía alemana, preparado mediante una cocción prolongada que consigue una carne tierna y una piel dorada y crujiente. Suele acompañarse de patatas o col.',
    ingredients: [
      'Codillo de cerdo',
      'Patatas',
      'Especias',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Alemania',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Consultar la carta de Gasthaus Zum Turm. Puede resultar suficiente para compartir.',
    days: ['12'],
  },
  {
    id: 'almonds',
    name: 'Gebrannte Mandeln',
    spanishName: 'Almendras caramelizadas',
    description:
      'Almendras recubiertas de azúcar caramelizado, normalmente aromatizadas con canela. Su olor es uno de los más característicos de los mercados de Navidad alemanes.',
    ingredients: [
      'Almendras',
      'Azúcar',
      'Canela',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Mercados alemanes',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip: 'Comprar una bolsa pequeña para compartir.',
    days: ['12'],
  },
  {
    id: 'lebkuchen',
    name: 'Lebkuchen',
    spanishName: 'Dulce alemán de especias',
    description:
      'Repostería tradicional alemana elaborada con miel, frutos secos y especias. Durante la Navidad es frecuente encontrarla recubierta de chocolate o decorada con glaseado.',
    ingredients: [
      'Miel',
      'Especias',
      'Frutos secos',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Alemania',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Ideal para comprar como recuerdo gastronómico.',
    days: ['12'],
  },
  {
    id: 'stollen',
    name: 'Christstollen',
    spanishName: 'Pan dulce navideño alemán',
    description:
      'Pan dulce de Navidad elaborado con mantequilla, frutas confitadas, pasas y, en algunas versiones, mazapán. Se cubre con azúcar glas y se corta en pequeñas porciones.',
    ingredients: [
      'Harina',
      'Mantequilla',
      'Pasas',
      'Frutas confitadas',
      'Azúcar glas',
    ],
    category: 'Sabores de Alemania y la Selva Negra',
    region: 'Alemania',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Una buena compra para llevar a casa o preparar el desayuno del domingo.',
    days: ['12'],
  },
  {
    id: 'vin-chaud',
    name: 'Vin chaud',
    spanishName: 'Vino caliente especiado',
    description:
      'Bebida tradicional de los mercados navideños franceses, preparada calentando vino con especias, cítricos y azúcar. En Alsacia también pueden encontrarse versiones elaboradas con vino blanco.',
    ingredients: [
      'Vino',
      'Canela',
      'Cítricos',
      'Especias',
    ],
    category: 'Bebidas navideñas',
    region: 'Alsacia',
    towns: ['Colmar', 'Turckheim', 'Estrasburgo'],
    image: '',
    alt: '',
    tip:
      'Solo para adultos que no vayan a conducir. Preguntar por alternativas sin alcohol.',
    days: ['09', '10', '11'],
  },
  {
    id: 'gluhwein',
    name: 'Glühwein',
    spanishName: 'Vino caliente alemán',
    description:
      'Bebida emblemática de los mercados alemanes de Adviento. Se sirve caliente en tazas que frecuentemente llevan motivos navideños y pueden requerir una fianza reembolsable.',
    ingredients: [
      'Vino',
      'Canela',
      'Clavo',
      'Cítricos',
    ],
    category: 'Bebidas navideñas',
    region: 'Alemania',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Reservarlo para los adultos que no conduzcan. Consultar el sistema de devolución de la taza.',
    days: ['12'],
  },
  {
    id: 'kinderpunsch',
    name: 'Kinderpunsch',
    spanishName: 'Ponche caliente sin alcohol',
    description:
      'Bebida caliente elaborada con zumos de frutas y especias, concebida como alternativa al vino caliente. Es muy habitual en los mercados navideños alemanes.',
    ingredients: [
      'Zumo de frutas',
      'Canela',
      'Cítricos',
      'Especias',
    ],
    category: 'Bebidas navideñas',
    region: 'Alemania',
    towns: ['Gengenbach'],
    image: '',
    alt: '',
    tip:
      'Una excelente alternativa para el conductor y el adolescente.',
    days: ['12'],
  },
  {
    id: 'hot-chocolate',
    name: 'Chocolat chaud',
    spanishName: 'Chocolate caliente artesanal',
    description:
      'Una de nuestras experiencias gastronómicas favoritas del viaje. En las pastelerías francesas podemos encontrar chocolates calientes elaborados con chocolate fundido, de textura más intensa y cremosa que las preparaciones instantáneas.',
    ingredients: [
      'Chocolate',
      'Leche',
      'Cacao',
    ],
    category: 'Bebidas navideñas',
    region: 'Alsacia y Alemania',
    towns: [
      'Colmar',
      'Kaysersberg',
      'Estrasburgo',
      'Ribeauvillé',
      'Gengenbach',
    ],
    image: '',
    alt: '',
    tip:
      'Priorizar L’Artémise, Pâtisserie Christian y Bistrot & Chocolat.',
    days: ['09', '10', '11', '12'],
  },
];

/* =====================================================
   ATRIBUCIONES DE LAS FOTOGRAFÍAS EXISTENTES
   ===================================================== */

export const imageAttributions = [
  {
    title: 'Tarte flambée alsacienne 514471722',
    license: 'CC BY 2.0',
    url:
      'https://commons.wikimedia.org/wiki/File:Tarte_flamb%C3%A9e_alsacienne_514471722.jpg',
  },
  {
    title: 'Choucroute garnie servie au restaurant Stam',
    license: 'CC BY-SA 4.0',
    url:
      'https://commons.wikimedia.org/wiki/File:Choucroute_garnie_servie_au_restaurant_Stam,_%C3%A0_Lyon_(mars_2023).jpg',
  },
  {
    title: 'Baeckeoffe 01',
    license: 'CC BY-SA 4.0',
    url:
      'https://commons.wikimedia.org/wiki/File:Baeckeoffe_01.JPG',
  },
];

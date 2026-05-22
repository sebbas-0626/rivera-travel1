import { TourPackage, Product, BlogPost, GalleryItem, Ecosystem, ProductGroup } from "./types";

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "tayrona",
    title: "Paraíso Tayrona",
    duration: "4 Días / 3 Noches",
    priceCOP: 1850000,
    rating: 4.9,
    ecosystem: Ecosystem.PLAYAS_OCEANOS,
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200",
    highlights: [
      "Caminata por senderos de selva tropical hasta Cabo San Juan",
      "Snorkeling guiado en los arrecifes de coral de La Piscina",
      "Visita exclusiva y ritual de respeto en asentamiento Kogui",
      "Hospedaje de lujo ecológico en Ecohabs integrados a la montaña"
    ],
    includes: [
      "Hospedaje campestre prémium",
      "Alimentos típicos de base local (pesca artesanal)",
      "Transporte privado e ingresos al Parque Nacional",
      "Guías nativos certificados locales"
    ],
    description: "Conéctate profundamente con el sagrado territorio Tayrona, donde el mar Caribe abraza las estribaciones de la Sierra Nevada."
  },
  {
    id: "tatacoa",
    title: "Mística Tatacoa",
    duration: "3 Días / 2 Noches",
    priceCOP: 1250000,
    rating: 4.8,
    ecosystem: Ecosystem.DESIERTOS,
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200",
    highlights: [
      "Expedición por los laberintos rojizos de Cuzco y grises de Los Hoyos",
      "Sesión privada de astrofotografía y observación estelar nocturna",
      "Baño refrescante en el oasis de piscina de agua mineral del desierto",
      "Recorrido histórico y degustación del dulce tradicional en Villavieja"
    ],
    includes: [
      "Hotel boutique campestre",
      "Desayunos gourmet y refrigerios hidratantes",
      "Transporte todo terreno 4x4 privado",
      "Astrónomo y guía científico local"
    ],
    description: "Adéntrate en los cañones esculpidos de arcilla ocre y gris, y descubre uno de los cielos más limpios del planeta para observar las estrellas."
  },
  {
    id: "amazonas",
    title: "Amazonía Profunda",
    duration: "5 Días / 4 Noches",
    priceCOP: 2400000,
    rating: 5.0,
    ecosystem: Ecosystem.SELVA_SALVAJE,
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1200",
    highlights: [
      "Avistamiento de delfines rosados y grises en el gran Lago Tarapoto",
      "Senderismo nocturno guiado para descubrir fauna y hongos bioluminiscentes",
      "Tallado tradicional en palo de sangre con maestros artesanos Ticuna",
      "Intercambio gastronómico con cocina nativa en el pueblo libre de Puerto Nariño"
    ],
    includes: [
      "Eco-lodge flotante y cabañas comunitarias",
      "Alimentación completa tradicional de la selva",
      "Lancha rápida y equipos de navegación fluvial",
      "Intérprete ambiental indígena local"
    ],
    description: "Una inmersión auténtica en el pulmón del mundo. Conoce los misterios milenarios de las comunidades indígenas Ticuna y Yagua."
  },
  {
    id: "cocora",
    title: "Secretos de Cocora",
    duration: "4 Días / 3 Noches",
    priceCOP: 1450000,
    rating: 4.9,
    ecosystem: Ecosystem.BOSQUES_MONTANAS,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200",
    highlights: [
      "Trekking privado hacia la cima del Valle de Cocora entre palmas de cera gigantes",
      "Siembra participativa de palma de cera en reserva privada de conservación",
      "Taller de cosecha y catada premium de café de origen en finca orgánica ancestral",
      "Exploración de la arquitectura colonial de Salento y Filandia en Willys privados"
    ],
    includes: [
      "Hacienda cafetera tradicional del siglo XIX",
      "Desayunos típicos montañeros y almuerzos de origen",
      "Willys Jeep tradicional privado para traslados",
      "Guía técnico experto en barismo y ecosistemas"
    ],
    description: "Descubre el místico bosque de niebla, hogar de la palma más alta del mundo, y el fascinante proceso de los cafés de especialidad más suaves del planeta."
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "cafe-sierra",
    name: "Café Especial de Origen (Sierra Nevada)",
    category: ProductGroup.CAFE,
    priceCOP: 45000,
    unit: "Bolsa de 500g (Grano entero o Molido)",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400",
    description: "Nacido en las laderas de la mística Sierra Nevada de Santa Marta. Cultivado bajo un denso dosel de sombra forestal por 45 familias de productores del pueblo indígena Arhuaco. Presenta un balance exquisito con un cuerpo sedoso, acidez cítrica moderada y complejas notas a chocolate negro amargo, caramelo artesanal y frutos rojos maduros.",
    familiesBenefited: 45,
    organicCertified: true,
    impactScore: "Excelente (Pago de prima social del 35% sobre valor mercantil estándar)"
  },
  {
    id: "panela-miel",
    name: "Panela Orgánica Granulada",
    category: ProductGroup.ORGANICOS,
    priceCOP: 18000,
    unit: "Empaque ecológico de 1kg",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=400",
    description: "Endulzante biológico 100% natural y sin filtrar, elaborado a base de melaza de caña pura. Exprimida e hidratada mediante molienda artesanal en minitrapiches tradicionales de Utica, Cundinamarca. Perfectamente soluble, libre de agentes químicos clarificantes, rica en minerales esenciales y vitaminas.",
    familiesBenefited: 12,
    organicCertified: true,
    impactScore: "Justo (Soporta la transición productiva de trapiches familiares campesinos)"
  },
  {
    id: "mochila-wayuu",
    name: "Mochila Wayuu Ancestral",
    category: ProductGroup.ARTESANIAS,
    priceCOP: 180000,
    unit: "Pieza Única Irrepetible",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400",
    description: "Tejida completamente a mano con técnica tradicional de ganchillo de una sola hebra por maestras artesanas de la comunidad Wayuu en Uribia, La Guajira. Cada patrón geométrico representativo (Kanaas) plasma un relato mítico del cosmos y del diario vivir en el desierto guajiro.",
    familiesBenefited: 28,
    organicCertified: false,
    impactScore: "Directo (El 100% de la utilidad se transfiere a la tejedora líder de la ranchería)"
  },
  {
    id: "bolso-fique",
    name: "Bolsos de Fique Modernos",
    category: ProductGroup.ARTESANIAS,
    priceCOP: 120000,
    unit: "Unidad con correa tejida",
    image: "https://images.unsplash.com/photo-1565192647048-f997ded87970?q=80&w=400",
    description: "Diseño contemporáneo y elegante tejido a partir de hilos pulidos de fique salvaje en Curití, Santander. Tinturados artesanalmente con pigmentos 100% biodegradables extraídos de raíces locales, cáscara de nuez de nogal, rastrojo e índigo silvestre. Producto compostable, resistente y de gran impacto cultural.",
    familiesBenefited: 18,
    organicCertified: true,
    impactScore: "Sostenible (Revaloriza el cultivo tradicional del fique en zonas de ladera)"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Atardecer caribeño en Cabo San Juan",
    location: "Parque Nacional Tayrona",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800",
    category: "Paisajes"
  },
  {
    id: "g2",
    title: "Tejido ancestral en telar vertical",
    location: "Uribia, La Guajira",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800",
    category: "Artesanías"
  },
  {
    id: "g3",
    title: "Palmeras de Cera bajo la niebla andina",
    location: "Valle de Cocora, Quindío",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800",
    category: "Paisajes"
  },
  {
    id: "g4",
    title: "Canotaje ecológico en el Río Amazonas",
    location: "Puerto Nariño, Amazonas",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800",
    category: "Fauna"
  },
  {
    id: "g5",
    title: "Recolección manual de granos selectos",
    location: "Hacienda El Ocaso, Quindío",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800",
    category: "Community" as any // "Comunidad"
  },
  {
    id: "g6",
    title: "Laberinto de tierras ocres iluminado",
    location: "Desierto de la Tatacoa",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=800",
    category: "Paisajes"
  }
];

// Map actual spanish labels
GALLERY_ITEMS.forEach(item => {
  if ((item as any).category === "Community") {
    item.category = "Comunidad";
  }
});

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-tatacoa",
    title: "Guía completa para visitar el Desierto de la Tatacoa: Consejos, clima y misterios estelares",
    excerpt: "Todo lo que necesitas saber antes de aventurarte en los laberintos bermellones del desierto más alucinante de Colombia.",
    publishDate: "Octubre 18, 2026",
    readTime: "7 min de lectura",
    author: "Mateo Rivera, Co-fundador",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=800",
    category: "Destinos",
    content: "El Desierto de la Tatacoa, la segunda zona árida más grande de Colombia después de La Guajira, no es en realidad un desierto en términos técnicos, sino un bosque seco tropical. Esta diferenciación biogeográfica le confiere características únicas: una fauna resiliente compuesta por cactus candelabro, lagartijas multicolores y águilas, así como una formación de cañones de tierra rojiza tallados por la erosión milenaria del viento y las lluvias esporádicas.\n\nPara llegar a este magnífico paraje, debes emprender un trayecto de aproximadamente 45 minutos desde la ciudad de Neiva hasta el municipio de Villavieja, cruzando el majestuoso Río Magdalena en canoa o lancha. La mejor época para visitarlo es entre los meses de mayo a septiembre, cuando la probabilidad de lluvias es sustancialmente menor y los cielos resplandecen por completo en las noches.\n\nEl punto estelar de la visita es su increíble Observatorio Astronómico Municipal. Al estar libre de contaminación lumínica y sonora, y ubicado muy cerca de la línea del ecuador terrestre, los astrónomos especializados y viajeros pueden deleitarse con observaciones nítidas de constelaciones completas del hemisferio boreal y austral simultáneamente. Recomendamos empacar ropa fresca y holgada para el día, protector solar biodegradable y abundante hidratación pura embotellada desde el hotel sustentable para evitar el impacto de residuos plásticos excesivos en este sagrado ecosistema."
  },
  {
    id: "blog-fique",
    title: "El arte detrás de los bolsos de fique: La fibra que sostiene el sustento de Santander",
    excerpt: "Conoce el origen artesanal del fique en Curití, donde las hojas espinosas de la planta se transforman en exclusivos accesorios de moda sostenible.",
    publishDate: "Septiembre 29, 2026",
    readTime: "5 min de lectura",
    author: "Clara Inés Becerra, Curadora de Arte",
    image: "https://images.unsplash.com/photo-1565192647048-f997ded87970?q=80&w=800",
    category: "Comunidades",
    content: "El fique es una fibra natural rica en celulosa que brota de la planta del furcraea. En el municipio de Curití, cuyo nombre nativo en lengua Guane significa 'pueblo de tejedores', más de setecientas familias conservan vivo el saber tradicional de tejer el fique, una labor declarada patrimonio inmaterial local.\n\nEl proceso inicia con el 'deshije' y raspado de las hojas espinosas para extraer la fibra hilable cruda. Luego, el fique pasa por un lavado intensivo y un secado natural al sol por tres o cuatro días. Las fibras rubias y secas son cardadas y tejidas en telares verticales, donde los hilos son teñidos de manera orgánica utilizando extractos de maderas locales, barro negro, aserrín de café y plantas silvestres. Cada bolso y mochila terminados representan horas de dedicación concentrada, uniendo elegancia contemporánea y resiliencia ecológica."
  },
  {
    id: "blog-cafe",
    title: "Café de origen vs. café comercial: Cómo diferenciar la calidad real",
    excerpt: "No todos los granos de café colombiano son iguales. Aprende a catar las finas diferencias de notas aromáticas que ofrece un verdadero café bajo sombra.",
    publishDate: "Noviembre 02, 2026",
    readTime: "4 min de lectura",
    author: "Juan Sebastián, Caficultor y Barista Q-Grader",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800",
    category: "Sabores",
    content: "Cuando compramos café en los supermercados tradicionales, es común toparnos con empaques que muestran hermosos paisajes pero que en realidad contienen granos pasillas mezclados, sometidos a una tostión extremadamente alta para enmascarar imperfecciones. Esto destruye por completo los delicados aromas nativos frutales, entregando una bebida amarga que requiere un exceso de endulzante para ser consumida.\n\nPor el contrario, un café de origen y especialidad de la Sierra Nevada conserva una trazabilidad exhaustiva. Son cosechados estrictamente a mano, seleccionando de manera rigurosa uno a uno los frutos perfectamente maduros (color cerezo encendido). Este café se beneficia de un proceso de fermentación controlada y de secado en camas solares suspendidas. Al beberlo sin azúcar, se pueden descubrir nítidamente notas florales o de caña de azúcar, dando como resultado un elixir limpio y suave que no agrede el estómago."
  }
];

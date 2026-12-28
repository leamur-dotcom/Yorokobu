import { COLLECTION_ITEMS } from './ceramics';

/** Piezas que aparecen primero en la home. Edita este array para cambiar el orden. */
export const FEATURED_IDS = [
  'azulejo-mural-mediterraneo',
  'retratos-mascotas-cuerda-seca',
  'utilitaria-volumetrica-vajilla',
  'jarron-volumetrico-cuerda-seca',
] as const;

export const FEATURED_ITEMS = FEATURED_IDS.map(
  (id) => COLLECTION_ITEMS.find((item) => item.id === id)!,
).filter(Boolean);

export const CRAFT_STEPS = [
  {
    number: '01',
    title: 'Dibujo sobre gres',
    text: 'El motivo se traza a mano sobre la pieza cruda. Cada línea anticipa el límite del color.',
  },
  {
    number: '02',
    title: 'La cuerda de cera',
    text: 'Un cordón de cera y manganeso separa los campos. Es la frontera que impide que los esmaltes se mezclen.',
  },
  {
    number: '03',
    title: 'Esmaltes minerales',
    text: 'El color se vierte a un lado y al otro del trazo. Cobalto, ocre, terracota: óxidos que el fuego convertirá en vidrio.',
  },
  {
    number: '04',
    title: 'Cocción a 1220 °C',
    text: 'La cera se quema y deja una línea oscura permanente. Lo que queda es gres vitrificado, para interior o exterior.',
  },
];

export const VALUES = [
  {
    number: '01',
    title: 'Hecho a mano',
    text: 'Sin torno industrial ni series masivas. Cada pieza se modela, se dibuja y se esmalta una a una en el taller de Barcelona.',
  },
  {
    number: '02',
    title: 'Cuerda seca',
    text: 'Técnica tradicional hispano-musulmana: el cordón de cera sostiene el color y deja un relieve que se ve y se toca.',
  },
  {
    number: '03',
    title: 'Piezas únicas',
    text: 'El fuego no repite. Pequeñas variaciones de esmalte y trazo son la firma de que nadie más tiene una igual.',
  },
  {
    number: '04',
    title: 'Encargos a medida',
    text: 'Murales, retratos, vajilla o identidad para un local. Partimos de tu idea y te devolvemos una pieza pensada para su sitio.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'El mural de la cocina cambió por completo la casa. Se nota el oficio: el color, el relieve, cómo vive con la luz. No es decoración; es una pieza.',
    name: 'Marina Soler',
    role: 'Interiorista · Barcelona',
  },
  {
    quote:
      'Encargué el retrato de nuestra gata como regalo. Llegó envuelto con un cuidado que ya decía todo. Ahora es lo primero que ve quien entra.',
    name: 'Daniel Ruiz',
    role: 'Coleccionista · Madrid',
  },
  {
    quote:
      'Queríamos un rótulo para el local que no pareciera de catálogo. La cuerda seca le dio peso y carácter. Los clientes preguntan quién lo hizo.',
    name: 'Clara & Oriol',
    role: 'Taller Vilató · Gràcia',
  },
];

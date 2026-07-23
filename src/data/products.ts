import { Product } from '../types';

// Importing generated images
import plushBearImage from '../assets/images/plush_bear_gift_1784841704476.jpg';
import flowerBouquetImage from '../assets/images/flower_bouquet_gift_1784841713849.jpg';
import surpriseBoxImage from '../assets/images/surprise_gift_box_1784841724916.jpg';

export const productsData: Product[] = [
  // --- PELUCHITOS ---
  {
    id: 'p1',
    name: 'Oso Gigante "Abrazo Infinito"',
    category: 'peluchitos',
    categoryLabel: 'Peluchitos',
    description: 'Espectacular oso gigante de 1.80m, suave al tacto, con moño de satén y tarjeta personalizada.',
    fullDetails: [
      'Tamaño: 1.80 metros de altura',
      'Material: Peluche antialérgico ultra suave',
      'Relleno: Plumón siliconado premium',
      'Incluye moño satinado dorado y tarjeta decorativa'
    ],
    price: 89.90,
    image: plushBearImage,
    rating: 5,
    reviewsCount: 48,
    badge: 'Más Vendido',
    occasion: 'San Valentín',
    popular: true
  },
  {
    id: 'p2',
    name: 'Dúo Stitch & Ángela Enamorados',
    category: 'peluchitos',
    categoryLabel: 'Peluchitos',
    description: 'Hermosa pareja de peluches Stitch y Ángela de 45cm con corazón bordado "Love You".',
    fullDetails: [
      'Incluye los 2 peluches (Stitch y Ángela)',
      'Detalles bordados de alta resolución',
      'Relleno de fibra sintética lavable'
    ],
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1558679908-541bcf1249ff?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 32,
    badge: 'Edición Especial',
    occasion: 'Aniversarios',
    popular: true
  },
  {
    id: 'p3',
    name: 'Osito Clásico "Te Amo"',
    category: 'peluchitos',
    categoryLabel: 'Peluchitos',
    description: 'Lindo osito de felpa suave sosteniendo un corazón rojo bordado con la frase "Te Amo".',
    fullDetails: [
      'Altura: 35cm',
      'Textura afelpada de gran suavidad',
      'Ideal para acompañar arreglos de flores'
    ],
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 27,
    occasion: 'San Valentín'
  },
  {
    id: 'p4',
    name: 'Conejito "Ternura de Primavera"',
    category: 'peluchitos',
    categoryLabel: 'Peluchitos',
    description: 'Adorable conejo con orejas largas afelpadas, acompañado de mini ramo de flores secas.',
    fullDetails: [
      'Altura: 40cm',
      'Incluye bouquet de flores secas perennes',
      'Súper tierno para nacimientos o cumpleaños'
    ],
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 19,
    badge: 'Nuevo',
    occasion: 'Cumpleaños'
  },

  // --- FLORES ---
  {
    id: 'f1',
    name: 'Ramo Imperial "24 Rosas de Pasión"',
    category: 'flores',
    categoryLabel: 'Flores',
    description: 'Magestuoso ramo con 24 rosas rojas seleccionadas, gippsófila y papel fino importado.',
    fullDetails: [
      '24 Rosas rojas frescas de grado exportación',
      'Acompañamiento de follaje eucalipto y gippsófila',
      'Empaque de lujo impermeable en tonos rosa y dorado',
      'Incluye alimento floral para prolongar su frescura'
    ],
    price: 55.00,
    image: flowerBouquetImage,
    rating: 5,
    reviewsCount: 64,
    badge: 'Favorito',
    occasion: 'San Valentín',
    popular: true
  },
  {
    id: 'f2',
    name: 'Box Elegante de Tulipanes Multicolor',
    category: 'flores',
    categoryLabel: 'Flores',
    description: 'Caja sombrerera cilíndrica con 15 tulipanes holandeses frescos de colores radiantes.',
    fullDetails: [
      '15 Tulipanes naturales importados',
      'Caja de lujo con detalles dorados',
      'Lazo de satén personalizado'
    ],
    price: 68.00,
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 41,
    badge: 'Exclusivo',
    occasion: 'Día de la Madre'
  },
  {
    id: 'f3',
    name: 'Ramo "Sol Radiante" de Girasoles',
    category: 'flores',
    categoryLabel: 'Flores',
    description: 'Aalegre ramo con 6 girasoles grandes, rosas amarillas y papel Kraft artesanal.',
    fullDetails: [
      '6 Girasoles de gran apertura',
      'Rosas amarillas y margaritas blancas',
      'Perfecto para graduaciones y felicitaciones'
    ],
    price: 38.50,
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 38,
    occasion: 'Graduaciones',
    popular: true
  },
  {
    id: 'f4',
    name: 'Rosa Eterna "Bella y Bestia"',
    category: 'flores',
    categoryLabel: 'Flores',
    description: 'Rosa preservada 100% natural que dura hasta 5 años, en cúpula de vidrio con luces LED.',
    fullDetails: [
      'Rosa preservada natural de larga duración (3-5 años)',
      'Cúpula de cristal con base de madera noble',
      'Iluminación LED cálida a baterías incluidas'
    ],
    price: 49.90,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    rating: 5,
    reviewsCount: 53,
    badge: 'Best Seller',
    occasion: 'Aniversarios'
  },

  // --- DETALLES ---
  {
    id: 'd1',
    name: 'Caja Sorpresa "Magic Explosion"',
    category: 'detalles',
    categoryLabel: 'Detalles',
    description: 'Caja interactiva que se despliega al abrirse revelando chocolates, fotos y mensajes.',
    fullDetails: [
      'Diseño personalizado con hasta 8 fotografías',
      'Incluye chocolates Ferrero Rocher y KitKat',
      'Luces micro LED interiores y lazo dorado superior'
    ],
    price: 42.00,
    image: surpriseBoxImage,
    rating: 5,
    reviewsCount: 59,
    badge: 'Súper Creativo',
    occasion: 'Cumpleaños',
    popular: true
  },
  {
    id: 'd2',
    name: 'Desayuno Sorpresa Gourmet Premium',
    category: 'detalles',
    categoryLabel: 'Detalles',
    description: 'Bandeja de madera decorada con waffles, ensalada de frutas, jugo natural, café y rosas.',
    fullDetails: [
      'Bandeja de madera pintada a mano',
      'Waffles esponjosos con miel y frutos rojos',
      'Jugo de naranja natural + café recién colado',
      'Globo metalizado + mini arreglo de 3 rosas'
    ],
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 45,
    badge: 'Desayuno',
    occasion: 'Día de la Madre'
  },
  {
    id: 'd3',
    name: 'Globo Burbuja Personalizado con Helio',
    category: 'detalles',
    categoryLabel: 'Detalles',
    description: 'Globo transparente gigante con plumas o mini globos en su interior, texto vinil personalizado.',
    fullDetails: [
      'Globo de microfoil cristalino de 24 pulgadas',
      'Texto Vinil personalizado (hasta 6 palabras)',
      'Duración de helio: 3 a 5 días'
    ],
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 31,
    occasion: 'Graduaciones'
  },
  {
    id: 'd4',
    name: 'Taza Mágica Personalizada + Chocolates',
    category: 'detalles',
    categoryLabel: 'Detalles',
    description: 'Taza cerámica sensible al calor que revela tu foto al servir café caliente, en caja regalable.',
    fullDetails: [
      'Taza cerámica de 11oz termocromática',
      'Apta para microondas',
      'Incluye 6 chocolates artesanales variados'
    ],
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewsCount: 22,
    occasion: 'Navidad'
  },
  {
    id: 'd5',
    name: 'Portarretratos "Nuestros Momentos"',
    category: 'detalles',
    categoryLabel: 'Detalles',
    description: 'Portarretratos de madera noble grabado con nombres, fecha especial y 4 fotos Polaroids.',
    fullDetails: [
      'Marco de madera 20x25cm',
      'Grabado láser personalizado',
      'Incluye impresión fotográfica de alta resolución'
    ],
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 18,
    occasion: 'Aniversarios'
  },
  {
    id: 'd6',
    name: 'Cofre Ferrero & Rosas "Sabor y Amor"',
    category: 'detalles',
    categoryLabel: 'Detalles',
    description: 'Cofre de regalo en forma de corazón lleno de chocolates Ferrero Rocher y 12 rosas rojas.',
    fullDetails: [
      '16 Chocolates Ferrero Rocher',
      '12 Rosas rojas frescas',
      'Caja rígida acorazonada con tapa transparente'
    ],
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    rating: 5,
    reviewsCount: 39,
    badge: 'Delicioso',
    occasion: 'San Valentín'
  }
];

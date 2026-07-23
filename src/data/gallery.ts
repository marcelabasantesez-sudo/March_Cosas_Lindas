import { GalleryItem } from '../types';

import plushBearImage from '../assets/images/plush_bear_gift_1784841704476.jpg';
import flowerBouquetImage from '../assets/images/flower_bouquet_gift_1784841713849.jpg';
import surpriseBoxImage from '../assets/images/surprise_gift_box_1784841724916.jpg';

export const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Arreglo Aniversario de Ensueño',
    category: 'flores',
    categoryLabel: 'Flores',
    image: flowerBouquetImage,
    description: 'Hermoso bouquet con 24 rosas rojas y detalles en dorado para un aniversario inolvidable.',
    occasion: 'Aniversarios'
  },
  {
    id: 'g2',
    title: 'Oso Gigante Abrazo Dulce',
    category: 'peluchitos',
    categoryLabel: 'Peluchitos',
    image: plushBearImage,
    description: 'Sorpresa con oso gigante de peluche y globos para cumpleaños especial.',
    occasion: 'Cumpleaños'
  },
  {
    id: 'g3',
    title: 'Caja Explotable con Recuerdos',
    category: 'detalles',
    categoryLabel: 'Detalles',
    image: surpriseBoxImage,
    description: 'Caja sorpresa llena de fotografías, luces LED y chocolates finos.',
    occasion: 'San Valentín'
  },
  {
    id: 'g4',
    title: 'Ramo de Girasoles Graduación',
    category: 'flores',
    categoryLabel: 'Flores',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80',
    description: 'Felicidades al nuevo profesional con girasoles radiantes y diploma decorativo.',
    occasion: 'Graduaciones'
  },
  {
    id: 'g5',
    title: 'Peluche Stitch con Corazón',
    category: 'peluchitos',
    categoryLabel: 'Peluchitos',
    image: 'https://images.unsplash.com/photo-1558679908-541bcf1249ff?auto=format&fit=crop&w=800&q=80',
    description: 'Detalle tierno para sorprender a tu persona favorita.',
    occasion: 'San Valentín'
  },
  {
    id: 'g6',
    title: 'Desayuno Sorpresa Día de la Madre',
    category: 'detalles',
    categoryLabel: 'Detalles',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    description: 'Consentimiento para mamá con waffles recién preparados, jugo natural y rosas.',
    occasion: 'Día de la Madre'
  },
  {
    id: 'g7',
    title: 'Tulipanes Multicolor en Caja Sombrerera',
    category: 'flores',
    categoryLabel: 'Flores',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80',
    description: 'Elegancia pura en tulipanes seleccionados uno a uno.',
    occasion: 'Cumpleaños'
  },
  {
    id: 'g8',
    title: 'Cúpula de Rosa Eterna Iluminada',
    category: 'flores',
    categoryLabel: 'Flores',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    description: 'Un regalo mágico que perdura años iluminando su espacio.',
    occasion: 'Aniversarios'
  },
  {
    id: 'g9',
    title: 'Cofre Corazón Ferrero Rocher',
    category: 'detalles',
    categoryLabel: 'Detalles',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    description: 'Dulces momentos compartidos con chocolates y rosas rojas.',
    occasion: 'Ocasión Especial'
  }
];

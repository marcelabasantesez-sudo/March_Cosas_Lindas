export type CategoryType = 'todos' | 'peluchitos' | 'flores' | 'detalles';

export type OccasionType = 
  | 'Todas'
  | 'Cumpleaños'
  | 'Aniversarios'
  | 'San Valentín'
  | 'Día de la Madre'
  | 'Graduaciones'
  | 'Navidad'
  | 'Ocasión Especial';

export interface Product {
  id: string;
  name: string;
  category: 'peluchitos' | 'flores' | 'detalles';
  categoryLabel: string;
  description: string;
  fullDetails?: string[];
  price: number;
  image: string;
  rating: number;
  reviewsCount?: number;
  badge?: string;
  occasion: OccasionType;
  popular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'peluchitos' | 'flores' | 'detalles' | 'especiales';
  categoryLabel: string;
  image: string;
  description: string;
  occasion: OccasionType;
}

export interface CartItem {
  product: Product;
  quantity: number;
  personalizedCardText?: string;
  recipientName?: string;
  selectedOccasion?: string;
  addChocolates?: boolean;
  addBalloon?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  occasion: string;
  comment: string;
  avatar: string;
  rating: number;
  date?: string;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconClass: string;
}

export interface ContactFormData {
  nombre: string;
  correo: string;
  telefono: string;
  mensaje: string;
}

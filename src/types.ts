export enum Ecosystem {
  PLAYAS_OCEANOS = "Playas y Océanos",
  BOSQUES_MONTANAS = "Bosques y Montañas",
  DESIERTOS = "Desiertos de Ensueño",
  SELVA_SALVAJE = "Selva Salvaje"
}

export enum ProductGroup {
  TODOS = "Todos",
  CAFE = "Café de Origen",
  ARTESANIAS = "Artesanías",
  ORGANICOS = "Orgánicos"
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  priceCOP: number;
  rating: number;
  ecosystem: Ecosystem;
  image: string;
  highlights: string[];
  includes: string[];
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductGroup;
  priceCOP: number;
  unit: string;
  image: string;
  description: string;
  impactScore?: string;
  familiesBenefited?: number;
  organicCertified?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishDate: string;
  readTime: string;
  author: string;
  image: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  image: string;
  category: "Paisajes" | "Comunidad" | "Artesanías" | "Fauna";
}

export interface CartItem {
  product: Product;
  quantity: number;
}

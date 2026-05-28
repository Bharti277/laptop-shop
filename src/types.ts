export interface Product {
  id: string;
  name: string;
  brand: 'NovaTech' | 'AeroBlade' | 'ZenithSystems' | 'Titan';
  category: 'Gaming' | 'Business' | 'Student' | 'Ultrabooks';
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  price: number;
  originalPrice?: number;
  badge?: 'New' | 'Sale' | 'New Release';
  image: string;
  gallery?: string[];
  description?: string;
  specs?: Record<string, string>;
}

export interface CartItem {
  id: string; // unique cart item ID (can combine product ID and specs)
  product: Product;
  quantity: number;
  selectedRam: string;
  selectedStorage: string;
  addedPrice: number; // dynamically calculated price based on selections
}

export type ScreenType = 'Home' | 'Gaming' | 'Business' | 'Student' | 'Ultrabooks' | 'Detail' | 'Checkout';

export interface FilterState {
  brands: string[];
  processors: string[];
  rams: string[];
  searchQuery: string;
  sortBy: string;
}

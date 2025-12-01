export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  sales: number;
  stock: number;
  specs?: ProductSpec[];
}

export interface ProductSpec {
  id: string;
  name: string;
  options: SpecOption[];
}

export interface SpecOption {
  id: string;
  name: string;
  price?: number;
  stock?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSpecs?: Record<string, string>;
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  sortBy: 'default' | 'priceAsc' | 'priceDesc' | 'sales';
  searchQuery: string;
  itemsPerPage: number;
}

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}
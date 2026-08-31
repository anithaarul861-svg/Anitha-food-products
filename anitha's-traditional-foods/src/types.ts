export interface ProductWeightOption {
  weight: string;
  price: number;
}

export interface Product {
  id: string;
  number: string;
  name: string;
  category: 'Preserves' | 'Elixirs' | 'Spices' | 'Utensils';
  provenance: string;
  subtitle: string;
  description: string;
  detailedDescription?: string[];
  notes?: string;
  basePrice: number;
  weightOptions: ProductWeightOption[];
  batchNo: string;
  images: string[];
  tastingNotes?: string;
  provenanceDetails?: string;
  processDetails?: string;
  originDistrict?: string;
  isOrganic?: boolean;
}

export interface CartItem {
  product: Product;
  selectedWeight: string;
  price: number;
  quantity: number;
}

export type PageRoute = 'heritage' | 'collection' | 'provenance' | 'artisan' | 'product-detail' | 'checkout' | 'confirmation';

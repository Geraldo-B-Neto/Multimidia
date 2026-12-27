export type CategorySlug =
  | 'Acessórios'
  | 'Presentes'
  | 'Utilidades'
  | 'Ofertas';

export type CatalogFilterSlug =
  | 'todos'
  | 'novidade'
  | 'fones'
  | 'presentes'
  | 'carregadores'
  | 'smartwatches'
  | 'utilidades'
  | 'acessorios'
  | 'ofertas';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductOption {
  label: string;
  values: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: CategorySlug;
  tags: CatalogFilterSlug[];
  image: string;
  gallery: string[];
  unit: string;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  options?: ProductOption;
  badge?: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  variant?: string | null;
  quantity: number;
}

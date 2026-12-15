export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export type Category = string;

/** Our own paginated contract. The upstream API has no pagination. */
export interface ProductPage {
  items: Product[];
  total: number;
  nextOffset: number | null;
}

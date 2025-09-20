
export interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export interface Product {
  id: number;
  title: string;
  shortDescription: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  tag?: string;
  longDescription: string;
  chapters: string[];
  features: string[];
  reviews: Review[];
}

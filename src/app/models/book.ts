export interface Book {
  id?: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  price: number;
  stock: number;
  available: boolean;
  coverUrl?: string;
  description?: string;
  publishedAt?: string;
}

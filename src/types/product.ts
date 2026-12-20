export interface Product {
  id: number;
  name: string;
  price: number;
  createdAt?: string;
  categoryId?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalPage: number;
}

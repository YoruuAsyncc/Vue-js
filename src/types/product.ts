export interface Product {
  id: number;
  name: string;
  price: number;
  createdAt?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalPage: number;
}

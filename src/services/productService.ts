import { api } from "./api";
import type { Product } from "../types/product";
import type { ProductSchemaType } from "../schemas/product.schema";

export const productService = {
  async getAll() {
    const res = await api.get<Product[]>(`/products`);
    return res.data;
  },

  async getPaginated(page: number, limit: number, search?: string, categoryId?: number | null, sortBy?: string | null, order?: "asc" | "desc" | null) {
    const res = await api.get<Product[]>("/products", {
      params: {
        _page: page,
        _limit: limit,
        q: search?.trim() || undefined,
        categoryId: categoryId ?? undefined,
        _sort: sortBy || undefined,
        _order: order || undefined,
      },
    });
    return {
      data: res.data,
      total: Number(res.headers["x-total-count"] ?? 0),
    };
  },
  async getById(id: number) {
    const res = await api.get<Product>(`/products/${id}`);
    return res.data;
  },

  async create(product: ProductSchemaType) {
    const res = await api.post<Product>("/products", {
      ...product,
      createdAt: new Date().toISOString(),
    });
    return res.data;
  },

  async update(id: number, product: ProductSchemaType) {
    const res = await api.patch<Product>(`/products/${id}`, product);
    return res.data;
  },

  async delete(id: number) {
    await api.delete(`/products/${id}`);
  },
};

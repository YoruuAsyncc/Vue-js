import { api } from "./api";
import type { Category } from "../types/category";
import type { CategorySchemaType } from "../schemas/category.schema";

export const categoryService = {
  async getAll() {
    const res = await api.get<Category[]>("/categories");
    return res.data;
  },

  async getById(id: number) {
    const res = await api.get<Category>(`/categories/${id}`);
    return res.data;
  },

  async create(category: CategorySchemaType) {
    const res = await api.post<Category>("/categories", {
      ...category,
      createdAt: new Date().toISOString(),
    });
    return res.data;
  },

  async update(id: number, category: CategorySchemaType) {
    const res = await api.patch<Category>(`/categories/${id}`, category);
    return res.data;
  },

  async delete(id: number) {
    await api.delete(`/categories/${id}`);
  },
};

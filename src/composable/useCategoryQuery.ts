import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import type { CategorySchemaType } from "../schemas/category.schema";
import { categoryService } from "../services/categoryService";

export function useCategoryQuery() {
  const queryClient = useQueryClient();

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return categoryService.getAll();
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (category: CategorySchemaType) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return categoryService.create(category);
    },
    onSuccess: () => {
      invalidateCategoriesQuery();
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: CategorySchemaType;
    }) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return categoryService.update(id, data);
    },
    onSuccess: () => {
      invalidateCategoriesQuery();
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: categoryService.delete,
    onSuccess: () => {
      invalidateCategoriesQuery();
    },
  });

  function invalidateCategoriesQuery() {
    queryClient.invalidateQueries({ queryKey: ["categories"] });
    queryClient.invalidateQueries({ queryKey: ["products"] });
  }

  return {
    categoriesQuery,
    createCategoryMutation,
    deleteCategoryMutation,
    updateCategoryMutation,
  };
}

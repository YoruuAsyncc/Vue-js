import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/vue-query";
import { productService } from "../services/productService";
import type { ProductSchemaType } from "../schemas/product.schema";
import { computed, type MaybeRefOrGetter, toValue } from "vue";

export function useProductsQuery() {
  const queryClient = useQueryClient();

  const productsQuery = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return productService.getAll();
    },
  });

  const createProductMutation = useMutation({
    mutationFn: async (product: ProductSchemaType) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return productService.create(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: ProductSchemaType;
    }) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return productService.update(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: productService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  return {
    productsQuery,
    createProductMutation,
    deleteProductMutation,
    updateProductMutation,
  };
}

export const useProductDetail = (id: MaybeRefOrGetter<number>) => {
  return useQuery({
    queryKey: computed(() => ["products", "detail", toValue(id)]),
    queryFn: () => productService.getById(toValue(id)),
    enabled: computed(() => {
      const value = toValue(id);
      return Number.isInteger(value) && value > 0;
    }),
  });
};

export const useProductsPaginated = (
  page: MaybeRefOrGetter<number>,
  limit: MaybeRefOrGetter<number>,
  search: MaybeRefOrGetter<string>,
  categoryId: MaybeRefOrGetter<number | null | undefined>,
  sortBy: MaybeRefOrGetter<string | null | undefined>,
  order: MaybeRefOrGetter<"asc" | "desc" | null | undefined>,
) => {
  const query = useQuery({
    placeholderData: keepPreviousData,
    queryKey: computed(() => [
      "products",
      "paginated",
      toValue(page),
      toValue(limit),
      toValue(search),
      toValue(categoryId),
      toValue(sortBy),
      toValue(order),
    ]),
    queryFn: () =>
      productService.getPaginated(
        toValue(page),
        toValue(limit),
        toValue(search),
        toValue(categoryId),
        toValue(sortBy),
        toValue(order)
      ),
  });
  return query;
};

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import ProductForm from "../components/ProductForm.vue";
import ProductCard from "../components/ProductCard.vue";
import {
  useProductsPaginated,
  useProductsQuery,
} from "../composable/useProductQuery";
import { useCategoryQuery } from "../composable/useCategoryQuery";
import BaseToast from "../components/BaseToast.vue";
import type { ProductSchemaType } from "../schemas/product.schema";
import type { Product } from "../types/product";
import { useToast } from "../composable/useToast";
import BaseInput from "../components/BaseInput.vue";
import { useLocalStorage, useDebounceFn } from "@vueuse/core";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import Select from "primevue/select";
import { Plus } from "@lucide/vue";
import { getErrorMessage } from "../utils/getErrorMessage.ts";

const isFormDialog = ref(false);
const editingProduct = ref<Product | null>(null);
const search = useLocalStorage("Product-Search", "");
const selectedCategory = ref<number | null>(null);
const debouncedSearch = ref("");
const page = ref(1);
const limit = ref(2);
const selectedSort = ref<string | null>(null);
const sortOptions = [
  { value: "name:asc", label: "Name A-Z" },
  { value: "name:desc", label: "Name Z-A" },
  { value: "price:asc", label: "Price: Low to High" },
  { value: "price:desc", label: "Price: High to Low" },
  { value: "createdAt:desc", label: "Newest" },
  { value: "createdAt:asc", label: "Oldest" },
];

const { createProductMutation, deleteProductMutation, updateProductMutation } =
  useProductsQuery();

const { categoriesQuery } = useCategoryQuery();

const sortBy = computed(() => {
  if (!selectedSort.value) {
    return null;
  }
  return selectedSort.value.split(":")[0];
});

const order = computed(() => {
  if (!selectedSort.value) {
    return null;
  }
  return selectedSort.value.split(":")[1] as "asc" | "desc";
});

const {
  data: paginatedData,
  isLoading,
  isError,
  error,
  isFetching,
} = useProductsPaginated(
  page,
  limit,
  debouncedSearch,
  selectedCategory,
  sortBy,
  order,
);

const productsApi = computed(() => paginatedData.value?.data ?? []);
const totalProducts = computed(() => paginatedData.value?.total ?? 0);
const totalPages = computed(() =>
  Math.max(1, Math.ceil(totalProducts.value / limit.value)),
);
const categories = computed(() => categoriesQuery.data.value ?? []);

watch(totalPages, (newTotal) => {
  if (page.value > newTotal) {
    page.value = newTotal;
  }
});

watch([selectedSort, selectedCategory], () => {
  page.value = 1;
});

const { isPending: isCreating } = createProductMutation;

const { isPending: isUpdating } = updateProductMutation;

const { reset: resetCreateMutation } = createProductMutation;

const { reset: resetUpdateMutation } = updateProductMutation;

const { toast, showToast, hideToast } = useToast();

async function handleSubmitProduct(product: ProductSchemaType) {
  try {
    if (editingProduct.value) {
      resetUpdateMutation();
      await updateProductMutation.mutateAsync({
        id: editingProduct.value.id,
        data: product,
      });
      editingProduct.value = null;
      showToast("Product Berhasil Di Update", "success");
    } else {
      resetCreateMutation();
      await createProductMutation.mutateAsync(product);
      showToast("Product Berhasil Di Tambahkan", "success");
    }
    isFormDialog.value = false;
  } catch (error) {
    showToast(getErrorMessage(error), "error");
  }
}

const updateSearch = useDebounceFn((value: string) => {
  debouncedSearch.value = value;
  page.value = 1;
}, 500);

watch(
  search,
  (value) => {
    updateSearch(value);
  },
  { immediate: true },
);

const isSubmitting = computed(() => isCreating.value || isUpdating.value);

function editProduct(id: number) {
  const product = productsApi.value?.find((product) => product.id === id);
  if (product) {
    editingProduct.value = product;
    isFormDialog.value = true;
  }
}
async function handleDeleteProduct(id: number) {
  try {
    await deleteProductMutation.mutateAsync(id);
    showToast("Product berhasil dihapus!", "success");
  } catch (error) {
    showToast(getErrorMessage(error), "error");
  }
}

const openCreateDialog = () => {
  editingProduct.value = null;
  isFormDialog.value = true;
};
</script>

<template>
  <div class="mb-4 flex items-center justify-between gap-3">
    <h2 class="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
      Daftar Produk
    </h2>
    <Button label="Tambah Produk" @click="openCreateDialog">
      <template #icon>
        <Plus class="h-4 w-4" aria-hidden="true" />
      </template>
    </Button>
  </div>
  <Dialog
    v-model:visible="isFormDialog"
    modal
    :header="editingProduct ? 'Edit Product' : 'Tambah Product'"
    class="w-[92vw]! max-w-md!"
  >
    <ProductForm
      :product="editingProduct ?? undefined"
      :loading="isSubmitting"
      @submit="handleSubmitProduct"
      @cancel="isFormDialog = false"
    />
  </Dialog>
  <div
    class="my-4 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row lg:items-end dark:border-zinc-800 dark:bg-zinc-900"
  >
    <div class="flex-1">
      <BaseInput v-model="search" />
    </div>
    <div class="flex flex-col gap-1.5">
      <label
        for="category-products"
        class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Category
      </label>
      <Select
        inputId="category-products"
        v-model="selectedCategory"
        :options="categories"
        optionLabel="name"
        optionValue="id"
        placeholder="Semua Kategori"
        showClear
        aria-label="Filter berdasarkan kategori"
        class="w-full lg:w-52"
      />
    </div>
    <div class="flex flex-col gap-1.5 lg:w-52">
      <label
        for="sort-products"
        class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Sort By
      </label>
      <Select
        inputId="sort-products"
        v-model="selectedSort"
        :options="sortOptions"
        optionLabel="label"
        optionValue="value"
        placeholder="Default"
        showClear
        class="w-full lg:w-52"
      />
    </div>
  </div>

  <!-- CREATE FEEDBACK -->
  <p v-if="isCreating">Sedang Menyimpan Product ...</p>
  <p v-if="isFetching && !isLoading">Memperbarui Data Product...</p>
  <p v-if="isLoading">Loading...</p>
  <p v-else-if="isError" class="text-red-500">{{ error?.message }}</p>

  <!-- UPDATE FEEDBACK -->
  <p v-if="isUpdating">Sedang memperbarui...</p>
  <BaseToast
    :show="toast.show"
    :message="toast.message"
    :type="toast.type"
    @close="hideToast"
  />
  <div class="space-y-3">
    <p
      class="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400"
      v-if="!isLoading && !isError && productsApi.length === 0"
    >
      Tidak ada data
    </p>
    <ProductCard
      v-for="product in productsApi"
      :key="product.id"
      :product="product"
      @delete="handleDeleteProduct"
      @edit="editProduct"
    />
    <div
      class="mt-6 flex items-center justify-between gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800"
    >
      <p class="text-sm text-zinc-600 dark:text-zinc-400">
        Page
        <span class="font-semibold text-zinc-900 dark:text-zinc-100">{{
          page
        }}</span>
        of {{ totalPages }}
      </p>
      <div class="flex items-center gap-2">
        <Button
          label="Prev"
          severity="secondary"
          variant="outlined"
          size="small"
          :disabled="page <= 1"
          @click="page--"
        />
        <Button
          label="Next"
          severity="secondary"
          variant="outlined"
          size="small"
          :disabled="page >= totalPages"
          @click="page++"
        />
      </div>
    </div>
  </div>
</template>

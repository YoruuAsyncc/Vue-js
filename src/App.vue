<script setup lang="ts">
import { ref, provide, computed, watch } from "vue";
import ProductCard from "./components/ProductCard.vue";
import ProductForm from "./components/ProductForm.vue";
import { userNameKey } from "./keys/injectionKeys";
import type { Product } from "./types/product";
import type { ProductSchemaType } from "./schemas/product.schema";
import { useProductsQuery } from "./composable/useProductQuery.ts";
import BaseToast from "./components/baseToast.vue";
import { useToast } from "./composable/useToast";
import { useDebounceFn, useLocalStorage } from "@vueuse/core";
import BaseInput from "./components/BaseInput.vue";
import AppLayout from "./components/layout/AppLayout.vue";
import DashboardOverview from "./components/dashboard/DashboardOverview.vue";
import Dialog from "primevue/dialog";
import Button from "primevue/button";
import { Plus } from "@lucide/vue";

const userName = ref("Rinaru");
const isFormDialog = ref(false);
const editingProduct = ref<Product | null>(null);
const search = useLocalStorage("Product-Search", "");
const debouncedSearch = ref("");

provide(userNameKey, userName);

const {
  productsQuery,
  createProductMutation,
  deleteProductMutation,
  updateProductMutation,
} = useProductsQuery();

const { isPending: isCreating } = createProductMutation;

const { isPending: isUpdating } = updateProductMutation;

const { reset: resetCreateMutation } = createProductMutation;

const { reset: resetUpdateMutation } = updateProductMutation;

const {
  data: productsApi,
  isLoading,
  isFetching,
  isError,
  error,
} = productsQuery;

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
    showToast("Gagal menyimpan produk!", "error");
  }
}

const updateSearch = useDebounceFn((value: string) => {
  debouncedSearch.value = value;
}, 500);

watch(
  search,
  (value) => {
    updateSearch(value);
  },
  { immediate: true },
);

const filteredProducts = computed(() => {
  const products = productsApi.value ?? [];

  return products.filter((product) =>
    product.name.toLowerCase().includes(debouncedSearch.value.toLowerCase()),
  );
});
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
    showToast("Gagal menghapus produk!", "error");
  }
}

const openCreateDialog = () => {
  editingProduct.value = null;
  isFormDialog.value = true;
};
</script>

<template>
  <AppLayout>
    <DashboardOverview :products="productsApi ?? []" class="mb-6" />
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
      class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm my-4"
    >
      <BaseInput v-model="search" />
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

    <ProductCard
      v-for="product in filteredProducts"
      :key="product.id"
      :product="product"
      @delete="handleDeleteProduct"
      @edit="editProduct"
    />
  </AppLayout>
</template>

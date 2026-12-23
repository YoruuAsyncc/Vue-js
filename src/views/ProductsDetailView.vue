<script setup lang="ts">
import { useRoute } from "vue-router";
import { computed } from "vue";
import { useProductDetail } from "../composable/useProductQuery";
import { formatDate } from "../utils/formatDate";
import { formatPrice } from "../utils/formatPrice";
import { useCategoryQuery } from "../composable/useCategoryQuery";
import { isAxiosError } from "axios";
import { ArrowLeft, Tag, Calendar, FileText } from "@lucide/vue";

const route = useRoute();
const productId = computed(() => Number(route.params.id));
const isValidId = computed(() => {
  return Number.isInteger(productId.value) && productId.value > 0;
});

const { categoriesQuery } = useCategoryQuery();

const {
  data: product,
  isPending,
  error,
  isError,
} = useProductDetail(productId);

const isNotFound = computed(() => {
  return isAxiosError(error.value) && error.value.response?.status === 404;
});

const categoryName = computed(() => {
  return (
    categoriesQuery.data.value?.find(
      (cat) => cat.id === product.value?.categoryId,
    )?.name ?? "Tanpa Kategori"
  );
});
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6">
    <!-- Top Navigation -->
    <div>
      <RouterLink
        :to="{ name: 'products' }"
        class="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>Back to Products</span>
      </RouterLink>
    </div>

    <!-- Invalid ID / Error State -->
    <div
      v-if="!isValidId || isError"
      class="rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm dark:border-red-500/30 dark:bg-zinc-900"
    >
      <p class="text-sm font-medium text-red-600 dark:text-red-400">
        {{
          !isValidId
            ? "Invalid Product ID."
            : isNotFound
              ? "Produk tidak ditemukan."
              : "Terjadi kesalahan saat memuat detail produk."
        }}
      </p>
    </div>

    <!-- Loading State -->
    <div
      v-else-if="isPending"
      class="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <p class="text-sm text-zinc-500 dark:text-zinc-400">
        Memuat detail produk...
      </p>
    </div>

    <!-- product detail product -->
    <div
      v-else-if="product"
      class="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <!-- Header: Kategori, Nama, Harga -->
      <div
        class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
      >
        <div class="space-y-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
          >
            <Tag class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{{ categoryName }}</span>
          </span>

          <h1
            class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl"
          >
            {{ product.name }}
          </h1>
        </div>

        <p
          class="text-xl font-bold tabular-nums text-blue-600 dark:text-blue-400 sm:text-2xl"
        >
          {{ formatPrice(product.price) }}
        </p>
      </div>

      <div class="my-5 border-t border-zinc-200 dark:border-zinc-800" />

      <!-- Deskripsi -->
      <div class="space-y-2">
        <h2
          class="flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          <FileText class="h-4 w-4 text-zinc-400" aria-hidden="true" />
          <span>Deskripsi</span>
        </h2>
        <p
          v-if="product.description"
          class="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
        >
          {{ product.description }}
        </p>
        <p v-else class="text-sm italic text-zinc-400 dark:text-zinc-500">
          Belum ada deskripsi untuk produk ini.
        </p>
      </div>

      <div class="my-5 border-t border-zinc-200 dark:border-zinc-800" />

      <!-- tanggal pembuatan -->
      <div
        class="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400"
      >
        <Calendar class="h-4 w-4" aria-hidden="true" />
        <span>Dibuat pada {{ formatDate(product.createdAt) }}</span>
      </div>
    </div>
  </div>
</template>

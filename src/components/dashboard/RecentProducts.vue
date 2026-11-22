<script setup lang="ts">
import { computed } from "vue";
import type { Product } from "../../types/product";
import Card from "primevue/card";
import { formatPrice } from "../../utils/formatPrice";
import { formatDate } from "../../utils/formatDate";

const props = defineProps<{ products: Product[] }>();

const recentProducts = computed(() => [...props.products].slice(-5).reverse());
</script>

<template>
  <Card>
    <template #title>
      <div class="flex items-center justify-between">
        <span class="text-base font-semibold text-zinc-900 dark:text-zinc-100"
          >Recent Products</span
        >
        <span class="text-xs font-normal text-zinc-500 dark:text-zinc-400"
          >Last 5 items</span
        >
      </div>
    </template>
    <template #content>
      <p
        v-if="recentProducts.length === 0"
        class="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400"
      >
        No products added yet.
      </p>
      <ul v-else class="divide-y divide-zinc-100 dark:divide-zinc-800">
        <li
          v-for="product in recentProducts"
          :key="product.id"
          class="flex items-center justify-between gap-4 py-3 text-sm"
        >
          <div class="min-w-0">
            <p class="truncate font-medium text-zinc-800 dark:text-zinc-200">
              {{ product.name }}
            </p>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              {{ formatDate(product.createdAt) }}
            </p>
          </div>

          <span
            class="shrink-0 font-semibold tabular-nums text-zinc-900 dark:text-zinc-100"
          >
            {{ formatPrice(product.price) }}
          </span>
        </li>
      </ul>
    </template>
  </Card>
</template>

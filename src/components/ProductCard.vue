<script setup lang="ts">
import type { Product } from "../types/product";
import { RouterLink } from "vue-router";
import Card from "primevue/card";
import { Pencil, Trash2, Eye } from "@lucide/vue";
import { formatPrice } from "../utils/formatPrice";

defineProps<{
  product: Product;
}>();

const emit = defineEmits<{
  delete: [id: number];
  edit: [id: number];
}>();
</script>

<template>
  <Card>
    <template #content>
      <div
        class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      >
        <div class="min-w-0">
          <h3
            class="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100"
          >
            {{ product.name }}
          </h3>
          <p
            class="mt-1 text-sm font-medium tabular-nums text-zinc-600 dark:text-zinc-400"
          >
            {{ formatPrice(product.price) }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 sm:shrink-0">
          <RouterLink
            :to="{ name: 'product-detail', params: { id: product.id } }"
            :aria-label="`View detail of ${product.name}`"
            class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:border-blue-500/30 dark:bg-zinc-900 dark:text-blue-400 dark:hover:bg-blue-500/10"
          >
            <Eye class="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Detail</span>
          </RouterLink>
          <button
            type="button"
            :aria-label="`Edit ${product.name}`"
            class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
            @click="emit('edit', product.id)"
          >
            <Pencil class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            :aria-label="`Delete ${product.name}`"
            class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-500/30 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-500/10 cursor-pointer"
            @click="emit('delete', product.id)"
          >
            <Trash2 class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </template>
  </Card>
</template>

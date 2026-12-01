<script setup lang="ts">
import { useRoute } from "vue-router";
import { computed } from "vue";
import { useProductDetail } from "../composable/useProductQuery";
import { isAxiosError } from "axios";
import { ArrowLeft } from "@lucide/vue";
import { onBeforeRouteUpdate } from "vue-router";

const route = useRoute();
const productId = computed(() => Number(route.params.id));
const isValidId = computed(() => {
  return Number.isInteger(productId.value) && productId.value > 0;
});

const {
  data: product,
  isPending,
  error,
  isError,
} = useProductDetail(productId);

const isNotFound = computed(() => {
  return isAxiosError(error.value) && error.value.response?.status === 404;
});

onBeforeRouteUpdate((to, from) => {
  console.log("ID sebelumnya: ", from.params.id);
  console.log("ID barusan: ", to.params.id);
});
</script>

<template>
  <div>
    <h1>Product Detail</h1>

    <p v-if="!isValidId">Invalid Product ID</p>

    <p v-else-if="isPending">Loading product...</p>

    <div v-else-if="isError">
      <p v-if="isNotFound">Product not found</p>
      <p v-else>Something went wrong</p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-3 inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>Back to Products</span>
      </RouterLink>
    </div>
    <div v-else-if="product">
      <h2>{{ product.name }}</h2>
      <p>Price: {{ product.price }}</p>
    </div>
  </div>
</template>

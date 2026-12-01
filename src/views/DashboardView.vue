<script setup lang="ts">
import DashboardOverview from "../components/dashboard/DashboardOverview.vue";
import { useProductsQuery } from "../composable/useProductQuery";

const { productsQuery } = useProductsQuery();

const {
  data: productsApi,
  isLoading,
  isError,
  error,
  isFetching,
} = productsQuery;
</script>

<template>
  <p v-if="isFetching && !isLoading">Memperbarui Data Product...</p>
  <p v-if="isLoading">Loading...</p>
  <p v-else-if="isError" class="text-red-500">{{ error?.message }}</p>
  <DashboardOverview v-else :products="productsApi ?? []" class="mb-6" />
</template>

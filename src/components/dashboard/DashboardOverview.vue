<script setup lang="ts">
import { computed } from "vue";
import { Package, Wallet, DollarSign, TrendingUp } from "@lucide/vue";
import type { Product } from "../../types/product";
import StatsCard from "./StatsCard.vue";
import { formatPrice } from "../../utils/formatPrice.ts";
import RecentProducts from "./RecentProducts.vue";

const props = defineProps<{
  products: Product[];
}>();

//total smua produk
const totalProducts = computed(() => props.products.length);

//jumlahkan smua harga produk
const inventoryValue = computed(() =>
  props.products.reduce((total, product) => total + product.price, 0),
);

//menghindari pemabgian dengan nol ketika belum ada produk
const averagePrice = computed(() => {
  if (props.products.length === 0) return 0;
  return inventoryValue.value / props.products.length;
});

//mencari harga paling mahal dari smua produkb
const highestPrice = computed(() =>
  props.products.reduce((max, product) => Math.max(max, product.price), 0),
);
</script>
<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard
        title="Total Products"
        :value="totalProducts"
        :icon="Package"
        description="Products registered"
      />
      <StatsCard
        title="Inventory Value"
        :value="formatPrice(inventoryValue)"
        :icon="Wallet"
        description="Total value of all products"
      />
      <StatsCard
        title="Average Price"
        :value="formatPrice(averagePrice)"
        :icon="DollarSign"
        description="Average product price"
      />
      <StatsCard
        title="Highest Price"
        :value="formatPrice(highestPrice)"
        :icon="TrendingUp"
        description="Most expensive product"
      />
    </div>
    <RecentProducts :products="props.products" />
  </div>
</template>

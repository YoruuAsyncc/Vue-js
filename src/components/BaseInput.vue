<script setup lang="ts">
import { Search } from "@lucide/vue";
import InputText from "primevue/inputtext";

const model = defineModel<string>();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label
      for="searching-products"
      class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
    >
      Search Product
    </label>
    <div class="relative">
      <Search
        aria-hidden="true"
        class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
      />
      <InputText
        id="searching-products"
        v-model="model"
        type="text"
        fluid
        placeholder="Ketik nama produk..."
        class="pl-9!"
      />
    </div>
  </div>
</template>

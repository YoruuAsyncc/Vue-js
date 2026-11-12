<script setup lang="ts">
import InputText from "primevue/inputtext";
const model = defineModel<string>();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label
      for="searching-products"
      class="text-sm font-medium text-slate-700 dark:text-slate-300"
      >Searching Product:</label
    >
    <InputText
      class="rounded border-2 p-2 m-3"
      placeholder="Ketik nama produk..."
      id="searching-products"
      v-model="model"
      type="text"
    />
  </div>
</template>

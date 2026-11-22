<script setup lang="ts">
import { ref, watch } from "vue";
import {
  productSchema,
  type ProductSchemaType,
} from "../schemas/product.schema";
import InputText from "primevue/inputtext";
import InputNumber from "primevue/inputnumber";
import Button from "primevue/button";

interface props {
  product?: ProductSchemaType;
  loading?: boolean;
}

const props = defineProps<props>();
const name = ref(props.product?.name ?? "");
const price = ref(props.product?.price ?? 0);

const errors = ref<{
  name?: string[];
  price?: string[];
}>({});

watch(
  () => props.product,
  (product) => {
    if (product) {
      name.value = product.name;
      price.value = product.price;
    } else {
      name.value = "";
      price.value = 0;
    }
  },
  { immediate: true },
);

const emit = defineEmits<{
  submit: [product: ProductSchemaType];
  cancel: [];
}>();

const handleSubmit = () => {
  // Clear previous errors
  errors.value.name = [];
  errors.value.price = [];

  const result = productSchema.safeParse({
    name: name.value,
    price: price.value,
  });

  if (!result.success) {
    errors.value = result.error.flatten().fieldErrors;
    return;
  }

  emit("submit", result.data);

  name.value = "";
  price.value = 0;
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
    <!-- field nama produk -->
    <div class="flex flex-col gap-1.5">
      <label
        for="product-name"
        class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Nama Produk
      </label>
      <InputText
        id="product-name"
        v-model="name"
        fluid
        placeholder="Contoh: Keyboard Mechanical"
        :invalid="Boolean(errors.name?.[0])"
      />
    </div>
    <small v-if="errors.name?.[0]" class="text-red-500">
      {{ errors.name[0] }}
    </small>

    <div class="flex flex-col gap-1.5">
      <label
        for="product-price"
        class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Harga Produk
      </label>
      <InputNumber
        input-id="product-price"
        :model-value="price"
        mode="currency"
        currency="IDR"
        locale="id-ID"
        :min="0"
        :min-fraction-digits="0"
        :max-fraction-digits="0"
        fluid
        :invalid="Boolean(errors.price?.[0])"
        @update:model-value="(val) => (price = val ?? 0)"
      />
    </div>
    <small v-if="errors.price?.[0]" class="text-red-500">
      {{ errors.price[0] }}
    </small>

    <div class="mt-2 flex justify-end gap-2">
      <Button
        type="button"
        label="Batal"
        severity="secondary"
        variant="outlined"
        @click="emit('cancel')"
      />
      <Button
        type="submit"
        :label="loading ? 'Menyimpan...' : 'Simpan Produk'"
        :loading="loading"
      />
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useCategoryQuery } from "../composable/useCategoryQuery";
import { useToast } from "../composable/useToast";
import type { Category } from "../types/category";
import { categorySchema } from "../schemas/category.schema";
import { getErrorMessage } from "../utils/getErrorMessage";
import { useAuthStore } from "../stores/auth.store";
import StatsCard from "../components/dashboard/StatsCard.vue";
import { useProductsQuery } from "../composable/useProductQuery.ts";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import BaseToast from "../components/BaseToast.vue";
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import ConfirmDialog from "primevue/confirmdialog";
import { useConfirm } from "primevue/useconfirm";
import { Plus, Pencil, Trash2, Tags, Package, Search } from "@lucide/vue";
import { formatDate } from "../utils/formatDate";

const isFormDialog = ref(false);
const editingCategory = ref<Category | null>(null);
const searchTerm = ref("");
const name = ref("");
const description = ref("");
const errors = ref<{
  name?: string[];
  description?: string[];
}>({});

const confirm = useConfirm();

const authStore = useAuthStore();

const { toast, showToast, hideToast } = useToast();

const {
  categoriesQuery,
  createCategoryMutation,
  deleteCategoryMutation,
  updateCategoryMutation,
} = useCategoryQuery();

const { productsQuery } = useProductsQuery();

const { data: categories, isLoading, isError, error } = categoriesQuery;

const { mutateAsync: createCategory, isPending: isCreating } =
  createCategoryMutation;

const { mutateAsync: deleteCategory, isPending: isDeleting } =
  deleteCategoryMutation;

const { mutateAsync: updateCategory, isPending: isUpdating } =
  updateCategoryMutation;

const isSubmitting = computed(() => {
  return isCreating.value || isUpdating.value;
});

const isAdmin = computed(() => {
  return authStore.userRole === "admin";
});

const totalCategory = computed(() => {
  return categories.value?.length ?? 0;
});

const totalProducts = computed(() => {
  return productsQuery.data.value?.length ?? 0;
});

const filteredCategories = computed(() => {
  const list = categories.value ?? [];
  const query = searchTerm.value.trim().toLowerCase();

  if (!query) return list;

  return list.filter((cat) => cat.name.toLowerCase().includes(query));
});

const productCountByCategory = computed(() => {
  const products = productsQuery.data.value ?? [];
  const categoryCounts: Record<number, number> = {};

  for (const product of products) {
    if (product.categoryId !== undefined) {
      categoryCounts[product.categoryId] =
        (categoryCounts[product.categoryId] || 0) + 1;
    }
  }
  return categoryCounts;
});

async function handleSubmit() {
  errors.value = {};
  try {
    const result = categorySchema.safeParse({
      name: name.value,
      description: description.value,
    });

    if (!result.success) {
      errors.value = result.error.flatten().fieldErrors;
      return;
    }
    const categoryData = result.data;
    if (editingCategory.value) {
      await updateCategory({
        id: editingCategory.value.id,
        data: categoryData,
      });
      editingCategory.value = null;
      showToast("category Berhasil Di Update", "success");
    } else {
      await createCategory(categoryData);
      showToast("category Berhasil Di Tambah", "success");
    }
    name.value = "";
    description.value = "";
    isFormDialog.value = false;
  } catch (error) {
    showToast(getErrorMessage(error), "error");
  }
}

async function handleDelete(id: number) {
  try {
    await deleteCategory(id);
    showToast("Category Berhasil Di Hapus", "success");
  } catch (error) {
    showToast(getErrorMessage(error), "error");
  }
}

function openCreateDialog() {
  editingCategory.value = null;
  errors.value = {};
  name.value = "";
  isFormDialog.value = true;
  description.value = "";
}

function openEditDialog(cat: Category) {
  editingCategory.value = cat;
  name.value = cat.name;
  errors.value = {};
  isFormDialog.value = true;
  description.value = cat.description ?? "";
}

function confirmDelete(cat: Category) {
  const count = productCountByCategory.value[cat.id] ?? 0;

  if (count > 0) {
    showToast(
      `Kategori "${cat.name}" tidak bisa dihapus karena masih digunakan oleh
          ${count} produk.`,
      "error",
    );
    return;
  }

  return confirm.require({
    message: `Kamu yakin mau hapus ${cat.name} ?`,
    header: "Perhatian!!",
    rejectProps: {
      label: "Cancel",
      severity: "secondary",
      outlined: true,
    },
    acceptProps: {
      label: "Delete",
      severity: "danger",
    },
    accept: () => {
      handleDelete(cat.id);
    },
  });
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header & Tombol Tambah -->
    <div
      class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h1
          class="text-base font-semibold text-zinc-900 dark:text-zinc-100 sm:text-lg"
        >
          Category Management
        </h1>
        <p class="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
          Kelola daftar kategori produk.
        </p>
      </div>
      <Button
        v-if="isAdmin"
        label="Tambah Category"
        size="small"
        class="self-start sm:self-auto"
        @click="openCreateDialog"
      >
        <template #icon>
          <Plus class="h-4 w-4" aria-hidden="true" />
        </template>
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <StatsCard
        title="Total Category"
        :value="totalCategory"
        :icon="Tags"
        description="Registered categories"
      />
      <StatsCard
        title="Total Products"
        :value="totalProducts"
        :icon="Package"
        description="Products across all categories"
      />
    </div>

    <div class="relative max-w-sm">
      <Search
        class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
        aria-hidden="true"
      />
      <InputText
        v-model="searchTerm"
        fluid
        placeholder="Cari nama category..."
        aria-label="Search category"
        class="pl-9!"
      />
    </div>

    <!-- Loading, Error & Empty State -->

    <p v-if="isError" class="text-sm text-red-500">
      {{ getErrorMessage(error) }}
    </p>

    <!-- table category -->
    <div
      v-if="!isError"
      class="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <DataTable
        :value="filteredCategories"
        :loading="isLoading"
        striped-rows
        table-style="min-width: 42rem"
      >
        <Column header="Category Name">
          <template #body="{ data }">
            <span class="font-medium text-zinc-900 dark:text-zinc-100">
              {{ data.name }}
            </span>
          </template>
        </Column>

        <Column header="Description">
          <template #body="{ data }">
            <span class="text-sm text-zinc-600 dark:text-zinc-400">
              {{ data.description || "-" }}
            </span>
          </template>
        </Column>

        <Column header="Product Count">
          <template #body="{ data }">
            <span class="tabular-nums text-sm text-zinc-700 dark:text-zinc-300">
              {{ productCountByCategory[data.id] ?? 0 }}
            </span>
          </template>
        </Column>

        <Column header="Created At">
          <template #body="{ data }">
            <span class="text-sm text-zinc-500 dark:text-zinc-400">
              {{ formatDate(data.createdAt) }}
            </span>
          </template>
        </Column>

        <Column v-if="isAdmin" header="Actions">
          <template #body="{ data }">
            <div class="flex items-center gap-2">
              <button
                type="button"
                :aria-label="`Edit ${data.name}`"
                class="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                @click="openEditDialog(data)"
              >
                <Pencil class="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit</span>
              </button>

              <button
                type="button"
                :aria-label="`Delete ${data.name}`"
                :disabled="isDeleting"
                class="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-2.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50 dark:border-red-500/30 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-500/10 cursor-pointer"
                @click="confirmDelete(data)"
              >
                <Trash2 class="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>
          </template>
        </Column>

        <template #empty>
          <p class="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
            {{
              searchTerm.trim()
                ? "Kategori tidak ditemukan."
                : "Belum ada kategori."
            }}
          </p>
        </template>
      </DataTable>
    </div>

    <!-- Modal Form Tambah / Edit Category -->
    <Dialog
      v-model:visible="isFormDialog"
      modal
      :header="editingCategory ? 'Edit Category' : 'Tambah Category'"
      class="w-[92vw]! max-w-md!"
    >
      <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
        <div class="flex flex-col gap-1.5">
          <label
            for="category-name"
            class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Nama Category
          </label>
          <InputText
            id="category-name"
            v-model="name"
            fluid
            placeholder="Contoh: Accessories"
            :invalid="Boolean(errors.name?.[0])"
          />
          <small v-if="errors.name?.[0]" class="text-red-500">
            {{ errors.name[0] }}
          </small>
        </div>
        <div class="flex flex-col gap-1.5">
          <label
            for="category-description"
            class="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Description (Opsional)
          </label>
          <InputText
            id="category-description"
            v-model="description"
            fluid
            placeholder="Deskripsi singkat kategori..."
            :invalid="Boolean(errors.description?.[0])"
          />
          <small v-if="errors.description?.[0]" class="text-red-500">
            {{ errors.description[0] }}
          </small>
        </div>

        <div class="mt-2 flex justify-end gap-2">
          <Button
            type="button"
            label="Batal"
            severity="secondary"
            variant="outlined"
            @click="isFormDialog = false"
          />
          <Button
            type="submit"
            :label="isSubmitting ? 'Menyimpan...' : 'Simpan'"
            :loading="isSubmitting"
          />
        </div>
      </form>
    </Dialog>
    <ConfirmDialog />
    <BaseToast
      :show="toast.show"
      :message="toast.message"
      :type="toast.type"
      @close="hideToast"
    />
  </div>
</template>

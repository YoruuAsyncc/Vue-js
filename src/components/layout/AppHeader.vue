<script setup lang="ts">
import { Package, Menu } from "@lucide/vue";
import ThemeToggle from "../ThemeToggle.vue";
import DropDownMenu from "../DropDownMenu.vue";
import { useAuthStore } from "../../stores/auth.store";
import { storeToRefs } from "pinia";

const authStore = useAuthStore();
//state + getter
const { user, userRole, isAuthenticated } = storeToRefs(authStore);

const emit = defineEmits<{
  "toggle-menu": [];
}>();
</script>

<template>
  <div class="flex h-16 items-center justify-between px-4 sm:px-6">
    <div class="flex items-center gap-2.5">
      <button
        type="button"
        aria-label="Open navigation menu"
        @click="emit('toggle-menu')"
        class="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 md:hidden cursor-pointer"
      >
        <Menu class="h-5 w-5" aria-hidden="true" />
      </button>
      <div
        class="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm"
      >
        <Package class="h-5 w-5" aria-hidden="true" />
      </div>
      <span
        class="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
      >
        ProductHub
      </span>
    </div>
    <div
      v-if="isAuthenticated"
      class="hidden text-sm text-zinc-600 dark:text-zinc-400 md:block"
    >
      Welcome {{ user?.username }} Role: {{ userRole }}
    </div>

    <div class="flex items-center gap-2 sm:gap-4">
      <ThemeToggle />
      <DropDownMenu />
    </div>
  </div>
</template>

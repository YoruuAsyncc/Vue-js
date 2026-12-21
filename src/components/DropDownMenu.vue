<script setup lang="ts">
import { ref } from "vue";
import { onClickOutside } from "@vueuse/core";
import { ChevronDown, User } from "@lucide/vue";
import { useAuthStore } from "../stores/auth.store";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const { logout } = authStore;

const dropdown = ref<HTMLElement | null>(null);
const isOpen = ref(false);

//gunakan router replace bukan push
const handleLogout = () => {
  logout();
  router.replace({ name: "login" });
  isOpen.value = false;
};

onClickOutside(dropdown, () => {
  isOpen.value = false;
});
</script>

<template>
  <div
    ref="dropdown"
    class="relative inline-block text-left"
    @keydown.escape="isOpen = false"
  >
    <button
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      aria-label="Account Menu"
      @click="isOpen = !isOpen"
      class="flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
    >
      <User
        class="h-4 w-4 text-zinc-500 dark:text-zinc-400"
        aria-hidden="true"
      />
      <span class="hidden sm:inline">Account</span>
      <ChevronDown
        class="h-4 w-4 text-zinc-400 transition-transform duration-150"
        :class="{ 'rotate-180': isOpen }"
        aria-hidden="true"
      />
    </button>
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute right-0 z-50 mt-2 flex w-44 origin-top-right flex-col rounded-lg border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
      >
        <button
          type="button"
          @click="isOpen = false"
          class="w-full rounded-md px-3 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
        >
          Profile
        </button>
        <button
          type="button"
          @click="isOpen = false"
          class="w-full rounded-md px-3 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
        >
          Settings
        </button>
        <button
          @click="handleLogout"
          type="button"
          class="w-full rounded-md px-3 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
        >
          Logout
        </button>
      </div>
    </Transition>
  </div>
</template>

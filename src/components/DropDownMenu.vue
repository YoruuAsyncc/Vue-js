<script setup lang="ts">
import { ref } from "vue";
import { onClickOutside } from "@vueuse/core";

const dropdown = ref<HTMLElement | null>(null);
const isOpen = ref(false);

onClickOutside(dropdown, () => {
  isOpen.value = false;
});
</script>

<template>
  <div ref="dropdown" class="relative inline-block text-left">
    <button
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      @click="isOpen = !isOpen"
      class="px-4 py-2 m-3 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors cursor-pointer"
    >
      Account
    </button>
    <Transition
      enter-active-class="transition duration-150   
          ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-100   
          ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute left-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-md p-1 z-50 origin-top-left flex flex-col"
      >
        <button
          @click="isOpen = false"
          class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
        >
          Profile
        </button>
        <button
          @click="isOpen = false"
          class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
        >
          Settings
        </button>
        <button
          @click="isOpen = false"
          class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
        >
          Logout
        </button>
      </div>
    </Transition>
  </div>
</template>

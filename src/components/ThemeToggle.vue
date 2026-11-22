<script setup lang="ts">
import { useDark, useToggle } from "@vueuse/core";
import { Sun, Moon } from "@lucide/vue";

const isDark = useDark();
const toggleTheme = useToggle(isDark);
</script>

<template>
  <div>
    <button
      type="button"
      :aria-pressed="isDark"
      :aria-label="isDark ? 'Toggle dark mode' : 'Toggle light mode'"
      class="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
      @click="toggleTheme()"
    >
      <Sun v-if="isDark" class="h-4 w-4" aria-hidden="true" />
      <Moon v-else class="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
</template>

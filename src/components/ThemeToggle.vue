<script setup lang="ts">
import { useDark, useToggle } from "@vueuse/core";

const isDark = useDark();
const toggleTheme = useToggle(isDark);
</script>

<template>
  <div>
    <button
      class="bg-blue-500 p-2 rounded m-2 text-white hover:bg-blue-600"
      @click="toggleTheme()"
    >
      {{ isDark ? "Light Mode" : "Dark Mode" }}
    </button>
  </div>
</template>

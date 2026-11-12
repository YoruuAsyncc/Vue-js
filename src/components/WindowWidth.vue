<script setup lang="ts">
import { computed } from "vue";
import { useWindowSize } from "@vueuse/core";

const { width, height } = useWindowSize();

const isMobile = computed(() => width.value < 768);
</script>

<template>
  <div>
    <p v-if="isMobile">Mobile Layout</p>
    <p v-else>Desktop Layout</p>
    <p>Window Width: {{ width }}</p>
    <p>Window Height: {{ height }}</p>
  </div>
</template>

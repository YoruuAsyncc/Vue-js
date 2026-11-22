<script setup lang="ts">
import Card from "primevue/card";
import type { Component } from "vue";

const props = defineProps<{
  title: string;
  value: string | number;
  icon: Component;
  description: string;
}>();
</script>

<template>
  <Card>
    <template #content>
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {{ props.title }}
        </h3>
        <component
          :is="props.icon"
          class="h-5 w-5 shrink-0 text-zinc-500 dark:text-zinc-400"
          aria-hidden="true"
        />
      </div>
      <div class="mt-3">
        <p
          class="text-2xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100"
        >
          {{ props.value }}
        </p>
        <p class="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          {{ props.description }}
        </p>
      </div>
    </template>
  </Card>
</template>

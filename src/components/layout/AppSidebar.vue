<script setup lang="ts">
import { LayoutDashboard, List, Tags } from "@lucide/vue";
import type { Component } from "vue";
import { useRoute, RouterLink } from "vue-router";

interface MenuItem {
  label: string;
  icon: Component;
  path: string;
}

//route untuk side bar
const route = useRoute();

const menuItems: MenuItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Products", icon: List, path: "/products" },
  { label: "Category", icon: Tags, path: "/category" },
];
</script>

<template>
  <div class="flex flex-col gap-4">
    <h2
      class="px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500"
    >
      Main Menu
    </h2>

    <!-- route current -->
    <nav class="flex flex-col gap-1">
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        :aria-current="route.path === item.path ? 'page' : undefined"
        :class="[
          'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
          route.path === item.path
            ? 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100',
        ]"
      >
        <component :is="item.icon" class="h-5 w-5 shrink-0" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </div>
</template>

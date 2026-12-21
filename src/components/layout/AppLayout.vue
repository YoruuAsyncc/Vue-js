<script setup lang="ts">
import { ref } from "vue";
import Drawer from "primevue/drawer";
import AppHeader from "./AppHeader.vue";
import AppSidebar from "./AppSidebar.vue";
import { RouterView } from "vue-router";

const isMobileMenuOpen = ref(false);
</script>

<template>
  <div
    class="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col antialiased"
  >
    <header
      class="sticky top-0 z-30 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-zinc-900/80"
    >
      <AppHeader @toggle-menu="isMobileMenuOpen = true" />
    </header>
    <Drawer
      v-model:visible="isMobileMenuOpen"
      header="Product Hub"
      class="w-72!"
    >
      <AppSidebar />
    </Drawer>

    <div class="flex-1 flex w-full">
      <aside
        class="hidden md:block w-64 shrink-0 border-r border-zinc-200 bg-white transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div class="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4">
          <AppSidebar />
        </div>
      </aside>

      <main class="flex-1 min-w-0 overflow-x-hidden p-4 sm:p-6 lg:p-8">
        <div class="mx-auto max-w-7xl">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

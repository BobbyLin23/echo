<script setup lang="ts">
import Button from "@echo/ui/components/ui/button/Button.vue";
import { Moon, Sun } from "lucide-vue-next";

const route = useRoute();

const isDark = ref(false);

onMounted(() => {
  isDark.value = document.documentElement.classList.contains("dark");
});

function toggleColorMode() {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
}
</script>

<template>
  <header class="border-b">
    <div class="container mx-auto flex h-16 items-center justify-between px-4">
      <nav class="flex items-center gap-6">
        <NuxtLink
          to="/"
          class="text-sm font-medium"
          :class="{ 'text-primary': route.path === '/' }"
        >
          Home
        </NuxtLink>
      </nav>

      <Button variant="ghost" size="icon" aria-label="Toggle color mode" @click="toggleColorMode">
        <Sun v-if="isDark" class="size-4" />
        <Moon v-else class="size-4" />
      </Button>
    </div>
  </header>
</template>

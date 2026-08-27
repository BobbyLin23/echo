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

      <div class="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle color mode"
          @click="toggleColorMode"
        >
          <Sun v-if="isDark" class="size-4" />
          <Moon v-else class="size-4" />
        </Button>

        <!-- Clerk registers Show/SignInButton/SignUpButton/UserButton globally. -->
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost" size="sm">Sign in</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="sm">Sign up</Button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </div>
  </header>
</template>

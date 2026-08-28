<script setup lang="ts">
import { Spinner } from "#/components/ui/spinner";

const { isAuthenticated, isLoading } = useConvexAuth();
</script>

<template>
  <div v-if="isLoading" class="flex min-h-screen items-center justify-center">
    <Spinner />
  </div>
  <slot v-else-if="isAuthenticated" />
  <div v-else class="flex min-h-screen items-center justify-center">
    <SignIn routing="hash" />
  </div>
</template>

<script setup lang="ts">
import { Loader2Icon, XCircleIcon } from "lucide-vue-next";

const { isAuthenticated, isLoading } = useConvexAuth();

let a = 1;
</script>

<template>
  <div class="container mx-auto py-8">
    <div class="mt-6 grid gap-6">
      <div class="flex items-center gap-2 text-sm">
        <Loader2Icon v-if="isLoading" class="size-4 animate-spin" />
        <template v-else-if="isAuthenticated">
          <UserButton />
        </template>
        <template v-else>
          <XCircleIcon class="size-4 text-destructive" />
          <span>Signed out</span>
        </template>
      </div>
    </div>
  </div>
</template>

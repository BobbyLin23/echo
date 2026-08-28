<script setup lang="ts">
import { useOrganization } from "@clerk/vue";

const { organization } = useOrganization();
</script>

<template>
  <template v-if="!organization">
    <div class="flex min-h-screen items-center justify-center">
      <OrganizationList />
    </div>
  </template>
  <template v-else>
    <slot />
  </template>
</template>

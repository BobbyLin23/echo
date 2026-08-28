<script lang="ts" setup></script>

<template>
  <AuthGuard>
    <OrganizationGuard>
      <slot />
    </OrganizationGuard>
  </AuthGuard>
</template>

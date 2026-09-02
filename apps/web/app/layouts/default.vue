<script lang="ts" setup>
import { SidebarProvider } from "@echo/ui/components/ui/sidebar";
</script>

<template>
  <AuthGuard>
    <OrganizationGuard>
      <SidebarProvider>
        <DashboardSidebar />
        <main class="flex flex-1 flex-col">
          <slot />
        </main>
      </SidebarProvider>
    </OrganizationGuard>
  </AuthGuard>
</template>

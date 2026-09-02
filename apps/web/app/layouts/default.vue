<script lang="ts" setup>
import { SidebarProvider } from "@echo/ui/components/ui/sidebar";
import { useCookies } from "@vueuse/integrations/useCookies";

const cookie = useCookies(["sidebar_state"]);

const defaultOpen = computed(() => cookie.get("sidebar_state"));
</script>

<template>
  <AuthGuard>
    <OrganizationGuard>
      <SidebarProvider :default-open="defaultOpen">
        <DashboardSidebar />
        <main class="flex flex-1 flex-col">
          <slot />
        </main>
      </SidebarProvider>
    </OrganizationGuard>
  </AuthGuard>
</template>

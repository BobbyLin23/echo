<script lang="ts" setup>
import { SidebarProvider } from "@echo/ui/components/ui/sidebar";
import { useCookies } from "@vueuse/integrations/useCookies";
import { SIDEBAR_COOKIE_NAME } from "#/components/ui/sidebar/utils";

const cookie = useCookies([SIDEBAR_COOKIE_NAME]);

const defaultOpen = computed(() => cookie.get(SIDEBAR_COOKIE_NAME));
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

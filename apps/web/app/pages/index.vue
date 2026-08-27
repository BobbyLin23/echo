<script setup lang="ts">
import { api } from "@echo/backend/convex/_generated/api";
import { useConvexQuery } from "convex-vue";
import { Loader2Icon, CheckCircle2Icon, XCircleIcon } from "lucide-vue-next";

const healthCheck = useConvexQuery(api.healthCheck.get, {});
</script>

<template>
  <div class="container mx-auto py-8">
    <div class="mt-6 grid gap-6">
      <div class="font-medium">API Status</div>
      <div class="flex items-center gap-2">
        <Loader2Icon v-if="healthCheck === undefined" class="size-4 animate-spin" />
        <CheckCircle2Icon v-else-if="healthCheck.data.value === 'OK'" class="size-4 text-success" />
        <XCircleIcon v-else class="size-4 text-destructive" />
        <span class="text-sm">
          {{
            healthCheck === undefined
              ? "Checking..."
              : healthCheck.data.value === "OK"
                ? "Connected"
                : "Error"
          }}
        </span>
      </div>
    </div>
  </div>
</template>

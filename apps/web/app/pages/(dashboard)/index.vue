<script setup lang="ts">
import { api } from "@echo/backend/convex/_generated/api";
import { Button } from "#/components/ui/button";

const { data: users } = useConvexQuery(api.users.getMany, {});

const { mutate: addUser } = useConvexMutation(api.users.add);
</script>

<template>
  <div class="flex min-h-svh flex-col items-center justify-center">
    <p>apps/web</p>
    <UserButton />
    <OrganizationSwitcher hide-personal />
    <Button @click="() => addUser({})">Add</Button>
    <div class="mx-auto w-full max-w-sm">
      {{ JSON.stringify(users, null, 2) }}
    </div>
  </div>
</template>

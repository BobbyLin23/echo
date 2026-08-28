<script setup lang="ts">
import { api } from "@echo/backend/convex/_generated/api";
import { Button } from "#/components/ui/button";

const { data: users } = useConvexQuery(api.users.getMany, {});

const { mutate: addUser } = useConvexMutation(api.users.add);
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-svh">
    <p>apps/web</p>
    <UserButton />
    <OrganizationSwitcher hide-personal />
    <Button @click="() => addUser({})">Add</Button>
    <div class="max-w-sm w-full mx-auto">
      {{ JSON.stringify(users, null, 2) }}
    </div>
  </div>
</template>

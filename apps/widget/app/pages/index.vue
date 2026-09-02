<script setup lang="ts">
import { Button } from "#/components/ui/button";

const {
  startCall,
  isConnected,
  isSpeaking,
  endCall,
  isConnecting,
  transcript,
} = useVapi();
</script>

<template>
  <div
    class="mx-auto flex min-h-svh w-full max-w-md flex-col items-center justify-center"
  >
    <Button @click="() => startCall()"> Start call </Button>
    <Button variant="destructive" @click="() => endCall()"> End call </Button>
    <p>isConnected: {{ `${isConnected}` }}</p>
    <p>isConnecting: {{ `${isConnecting}` }}</p>
    <p>isSpeaking: {{ `${isSpeaking}` }}</p>
    <p>{{ JSON.stringify(transcript, null, 2) }}</p>
  </div>
</template>

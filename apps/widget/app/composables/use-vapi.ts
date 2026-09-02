import Vapi from "@vapi-ai/web";
import { onBeforeUnmount, onMounted, ref } from "vue";

interface TranscriptMessage {
  role: "user" | "assistant";
  text: string;
}

export const useVapi = () => {
  const vapi = ref<Vapi | null>(null);
  const isConnected = ref(false);
  const isConnecting = ref(false);
  const isSpeaking = ref(false);
  const transcript = ref<TranscriptMessage[]>([]);

  onMounted(() => {
    const vapiInstance = new Vapi("e845f9e3-b977-4d04-a609-d52223959de3");
    vapi.value = vapiInstance;

    vapiInstance.on("call-start", () => {
      isConnected.value = true;
      isConnecting.value = false;
      transcript.value = [];
    });

    vapiInstance.on("call-end", () => {
      isConnected.value = false;
      isConnecting.value = false;
      isSpeaking.value = false;
    });

    vapiInstance.on("speech-start", () => {
      isSpeaking.value = true;
    });

    vapiInstance.on("speech-end", () => {
      isSpeaking.value = false;
    });

    vapiInstance.on("error", (error) => {
      console.log(error, "VAPI_ERROR");
      isConnecting.value = false;
    });

    vapiInstance.on("message", (message) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        transcript.value = [
          ...transcript.value,
          {
            role: message.role === "user" ? "user" : "assistant",
            text: message.transcript,
          },
        ];
      }
    });
  });

  onBeforeUnmount(() => {
    vapi.value?.stop();
  });

  const startCall = () => {
    isConnecting.value = true;

    if (vapi.value) {
      vapi.value.start("f770585e-d09b-4032-b19c-8db1e2bb5c69");
    }
  };

  const endCall = () => {
    if (vapi.value) {
      vapi.value.stop();
    }
  };

  return {
    isSpeaking,
    isConnecting,
    isConnected,
    transcript,
    startCall,
    endCall,
  };
};

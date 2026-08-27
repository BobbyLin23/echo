import "@echo/env/web";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "latest",
  devtools: { enabled: true },
  experimental: {
    payloadExtraction: "client",
  },
  modules: ["convex-nuxt", "@clerk/nuxt"],
  css: ["~/assets/css/main.css"],
  alias: {
    "#": fileURLToPath(new URL("../../packages/ui/src", import.meta.url)),
    "@echo/ui": fileURLToPath(
      new URL("../../packages/ui/src", import.meta.url),
    ),
  },
  vite: {
    plugins: [tailwindcss()],
  },
  devServer: {
    port: 3091,
  },
  convex: {
    url: process.env.NUXT_PUBLIC_CONVEX_URL,
  },
  clerk: {
    signInUrl: "/sign-in",
    signUpUrl: "/sign-up",
    afterSignOutUrl: "/sign-in",
    signInFallbackRedirectUrl: "/",
    signUpFallbackRedirectUrl: "/",
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        noUnusedLocals: true,
        noUnusedParameters: true,
      },
    },
  },
});

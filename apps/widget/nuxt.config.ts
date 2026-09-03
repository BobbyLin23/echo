import "@echo/env/widget";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "latest",
  devtools: { enabled: true },
  experimental: {
    payloadExtraction: "client",
  },
  modules: ["convex-nuxt"],
  convex: {
    url: process.env.NUXT_PUBLIC_CONVEX_URL,
  },
  css: ["@echo/ui/styles/main.css"],
  sourcemap: {
    client: "hidden",
  },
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
    port: 3092,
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

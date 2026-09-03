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
  modules: [
    "convex-nuxt",
    "@clerk/nuxt",
    "@sentry/nuxt/module",
    "@vueuse/nuxt",
  ],
  css: ["@echo/ui/styles/main.css"],
  sourcemap: {
    client: "hidden",
  },
  sentry: {
    org: "chestnut-studio",
    project: "echo",
    authToken: process.env.SENTRY_AUTH_TOKEN,
    telemetry: false,
    sourcemaps: {
      filesToDeleteAfterUpload: [".output/**/public/**/*.map"],
    },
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

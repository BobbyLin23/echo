import type { AuthFn } from "@clerk/nuxt/server";
import { useConvexHttpClient } from "convex-vue";

/**
 * `useConvexQuery` runs through Convex's HTTP client while rendering on the
 * server, and that client knows nothing about Clerk's browser session. Without
 * forwarding the request's token, every authenticated query would render as
 * signed out and then flip once the client connects.
 */
export default defineNuxtPlugin(async (nuxtApp) => {
  const event = useRequestEvent();
  // Set by the server middleware that `@clerk/nuxt` registers.
  const auth = event?.context.auth as AuthFn | undefined;

  if (!auth) {
    return;
  }

  const { getToken, sessionClaims, userId } = auth();

  if (!userId) {
    return;
  }

  const token = await getToken(
    sessionClaims?.aud === "convex" ? undefined : { template: "convex" },
  ).catch(() => null);

  if (!token) {
    return;
  }

  nuxtApp.vueApp.runWithContext(() => {
    useConvexHttpClient().setAuth(token);
  });
});

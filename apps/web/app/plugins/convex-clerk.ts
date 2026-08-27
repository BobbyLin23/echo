import { useAuth } from "@clerk/vue";
import { useConvexClient } from "convex-vue";

/**
 * Convex ships `ConvexProviderWithClerk` only for its React SDKs, and
 * `convex-vue` exposes no auth API, so this plugin is the Vue equivalent: it
 * feeds Clerk tokens into the Convex websocket client via `setAuth` and tracks
 * whether the Convex backend accepted them.
 *
 * Clerk and `convex-vue` both `provide()` at the app level, so their
 * composables have to be called inside `vueApp.runWithContext`.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const isLoading = ref(true);
  const isAuthenticated = ref(false);

  if (import.meta.client) {
    nuxtApp.vueApp.runWithContext(() => {
      const convex = useConvexClient();
      const {
        getToken,
        isLoaded,
        isSignedIn,
        orgId,
        orgRole,
        sessionClaims,
        sessionId,
      } = useAuth();

      const fetchToken = async ({
        forceRefreshToken,
      }: {
        forceRefreshToken: boolean;
      }) => {
        try {
          // Clerk's Convex integration already mints tokens with a "convex"
          // audience; only the older JWT-template setup needs `template`.
          return await getToken.value(
            sessionClaims.value?.aud === "convex"
              ? { skipCache: forceRefreshToken }
              : { template: "convex", skipCache: forceRefreshToken },
          );
        } catch {
          return null;
        }
      };

      watch(
        // Re-running setAuth on these swaps the token Convex uses, so
        // organization switches and re-logins reach the backend.
        [isLoaded, isSignedIn, sessionId, orgId, orgRole],
        () => {
          if (!isLoaded.value) {
            isLoading.value = true;
            return;
          }

          if (!isSignedIn.value) {
            convex.client.clearAuth();
            isAuthenticated.value = false;
            isLoading.value = false;
            return;
          }

          isLoading.value = true;
          convex.setAuth(fetchToken, (authenticated) => {
            isAuthenticated.value = authenticated;
            isLoading.value = false;
          });
        },
        { immediate: true },
      );
    });
  }

  return {
    provide: {
      convexAuth: {
        isLoading: readonly(isLoading),
        isAuthenticated: readonly(isAuthenticated),
      },
    },
  };
});

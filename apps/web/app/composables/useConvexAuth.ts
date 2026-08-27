/**
 * Vue equivalent of Convex's React `useConvexAuth()`.
 *
 * Prefer this over Clerk's `useAuth()` when gating Convex queries: Clerk
 * reports `isSignedIn` as soon as it has a session, but Convex has not yet
 * fetched and validated the token at that point, so authenticated queries would
 * still run unauthenticated.
 */
export function useConvexAuth() {
  return useNuxtApp().$convexAuth;
}

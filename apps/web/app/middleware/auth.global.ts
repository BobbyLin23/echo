export default defineNuxtRouteMiddleware((to) => {
  if (!to.meta.groups?.includes("dashboard")) return;

  const { isSignedIn, orgId, userId } = useAuth();

  if (!isSignedIn.value) {
    return navigateTo("/sign-in");
  }

  if (userId.value && !orgId.value) {
    return navigateTo("/org-selection");
  }
});

export default defineNuxtRouteMiddleware((to) => {
  // Only guard pages in the `protected` route group
  if (!to.meta.groups?.includes("protected")) return;

  const { isSignedIn } = useAuth();
  if (!isSignedIn.value) {
    return navigateTo("/sign-in");
  }
});

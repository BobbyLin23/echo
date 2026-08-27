export default defineNuxtRouteMiddleware((to) => {
  if (!to.meta.groups?.includes("protected")) return;

  const { isSignedIn } = useAuth();
  if (!isSignedIn.value) {
    return navigateTo("/sign-in");
  }
});

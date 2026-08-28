import type { AuthConfig } from "convex/server";

/**
 * CLERK_JWT_ISSUER_DOMAIN is a Convex deployment variable, not a local `.env`
 * value, so it must be set per deployment:
 *   npx convex env set CLERK_JWT_ISSUER_DOMAIN https://<your-app>.clerk.accounts.dev
 *
 * `applicationID` matches the `aud` claim Clerk puts in the token, which is
 * "convex" for both the Clerk Convex integration and a "convex" JWT template.
 */
export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN as string,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;

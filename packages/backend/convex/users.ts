import { v } from "convex/values";
import { query } from "./_generated/server";

/**
 * Returns the identity Convex extracted from the caller's Clerk token, or null
 * when the request carried no valid token. Returning null instead of throwing
 * lets the client render a signed-out state without treating it as an error,
 * which matters because Convex runs this query once before the token arrives.
 */
export const currentUser = query({
  args: {},
  returns: v.union(
    v.object({
      subject: v.string(),
      email: v.union(v.string(), v.null()),
      name: v.union(v.string(), v.null()),
    }),
    v.null(),
  ),
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      return null;
    }

    return {
      subject: identity.subject,
      email: identity.email ?? null,
      name: identity.name ?? null,
    };
  },
});

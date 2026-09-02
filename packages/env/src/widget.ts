import { createEnv } from "@t3-oss/env-nuxt";
import { z } from "zod";

const convexUrlSchema = (exampleHost: string) =>
  z.url().refine((url) => new URL(url).hostname !== exampleHost, {
    message: `Replace the ${exampleHost} placeholder before running the app`,
  });

export const env = createEnv({
  client: {
    NUXT_PUBLIC_CONVEX_URL: convexUrlSchema("example.convex.cloud"),
  },
  emptyStringAsUndefined: true,
});

# Echo

## Repository shape

This is a pnpm 11 Turborepo monorepo:

- `apps/web`: Nuxt 4 frontend, Vue, Tailwind CSS v4, and Clerk authentication.
- `packages/backend`: Convex functions and generated Convex client/server types.
- `packages/ui`: shadcn-vue components, imported as
  `@echo/ui/components/ui/<name>/<Component>.vue`. There is no barrel export.
- `packages/env`: shared environment-variable validation.
- `packages/config`: shared TypeScript configuration.

Keep package-specific code in its owning workspace. Share code through workspace
packages rather than reaching across unrelated package directories.

## Working rules

- Use pnpm commands from the repository root. Dependencies are managed through
  the workspace and the catalog in `pnpm-workspace.yaml`.
- Follow the existing TypeScript, Vue, and Convex patterns before introducing a
  new abstraction or dependency.
- Keep environment-specific values in `.env` files and update the relevant
  validation in `packages/env` when adding variables. Never commit secrets.
- Treat files under `packages/backend/convex/_generated` and Nuxt build output
  as generated artifacts. Change the source that produces them instead of
  hand-editing generated files.
- Preserve user changes already present in the working tree. Keep changes
  focused and avoid unrelated formatting or dependency updates.

## Authentication

Clerk authenticates the web app and Convex validates its tokens. Convex only
ships a Clerk provider for React, and `convex-vue` exposes no auth API, so the
bridge is hand-written in `apps/web/app/plugins/`: one plugin calls
`ConvexClient.setAuth` with Clerk tokens on the client, and a `.server.ts`
plugin forwards the request's token to the Convex HTTP client that `convex-vue`
uses while rendering.

- Gate Convex queries on `useConvexAuth()`, not Clerk's `useAuth()`. Clerk
  reports a session before Convex has validated the token, so Clerk's state
  leaves a window where authenticated queries still run unauthenticated.
- `CLERK_JWT_ISSUER_DOMAIN` is a Convex deployment variable, not a `.env` value.
  Set it with `pnpm exec convex env set` from `packages/backend`; `convex
  codegen` fails while it is unset.
- Read the caller's identity in Convex through `ctx.auth.getUserIdentity()`, and
  validate `args` and `returns` on every function.

## Common commands

Run these from the repository root:

```bash
pnpm install
pnpm dev
pnpm dev:web
pnpm dev:server
pnpm check
pnpm check-types
pnpm build
```

Use `pnpm dev:setup` when Convex needs initial local configuration. The
backend's Convex development process regenerates its generated client files.

## Validation

Before finishing a change:

1. Run `pnpm check` for linting and formatting.
2. Run `pnpm check-types` when TypeScript, Vue, environment, or Convex code
   changed.
3. Run `pnpm build` for changes affecting application integration or production
   output.

Report any validation command that could not be run and why.

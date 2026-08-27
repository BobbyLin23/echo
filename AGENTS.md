# Echo

## Repository shape

This is a pnpm 11 Turborepo monorepo:

- `apps/web`: Nuxt 4 frontend, Vue, Tailwind CSS, and Nuxt UI.
- `packages/backend`: Convex functions and generated Convex client/server types.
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

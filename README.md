# tdmg-monorepo

Turborepo + pnpm monorepo for TDMG.

## Stack

- **Turborepo** for task orchestration and caching
- **pnpm@10.26.0** for fast, workspace-aware package management
- **TypeScript** everywhere (shared config in `@tdmg/typescript-config`)
- **ESLint + Prettier** for linting/formatting (shared config in `@tdmg/eslint-config`)
- **Vitest** for testing
- **Changesets** for versioning shared packages
- **Tailwind CSS** for styling

## Workspace layout

```
apps/
  docs/      # React + Vite docs site
  tdmgui/    # Next.js 15 (App Router) main UI
packages/
  ui/             # @tdmg/ui — composed React components (Vite library build)
  shadcn/         # @tdmg/shadcn — shadcn-style primitives (Vite library build)
  util/           # @tdmg/util — TS helpers
  fonts/          # @tdmg/fonts — shared font tokens
  typescript-config/  # @tdmg/typescript-config — shared tsconfigs
  eslint-config/      # @tdmg/eslint-config — shared eslint flat configs
```

## Getting started

```bash
# Install (pnpm 10.26.0 is pinned via packageManager)
corepack enable
pnpm install

# Run everything in dev
pnpm dev

# Build everything (respects dependency graph)
pnpm build

# Test / lint / typecheck
pnpm test
pnpm lint
pnpm typecheck

# Versioning shared packages
pnpm changeset
pnpm version-packages
pnpm release
```

## Dependency graph

| Workspace | Type | Depends on |
| --- | --- | --- |
| `docs` | React + Vite app | `@tdmg/ui`, `@tdmg/util`, `@tdmg/fonts`, `@tdmg/shadcn`, `@tdmg/typescript-config`, `@tdmg/eslint-config` |
| `tdmgui` | Next.js app | `@tdmg/ui`, `@tdmg/util`, `@tdmg/fonts`, `@tdmg/shadcn`, `@tdmg/typescript-config`, `@tdmg/eslint-config` |
| `@tdmg/ui` | React library (Vite) | `@tdmg/util`, `@tdmg/fonts`, `@tdmg/shadcn`, `@tdmg/typescript-config`, `@tdmg/eslint-config` |
| `@tdmg/util` | TS library | `@tdmg/typescript-config`, `@tdmg/eslint-config` |
| `@tdmg/shadcn` | React library (Vite) | `@tdmg/fonts`, `@tdmg/typescript-config`, `@tdmg/eslint-config` |
| `@tdmg/fonts` | TS library | — |
| `@tdmg/typescript-config` | TS configs | — |
| `@tdmg/eslint-config` | ESLint configs | — |

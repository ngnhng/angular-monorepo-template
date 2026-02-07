# Frontend Monorepo

PNPM workspace for an Angular 21 frontend app and shared TypeScript libraries.

## Requirements

- Node.js `>=22.12.0 <23`
- `pnpm` (workspace package manager)

## Workspace Packages

- `packages/app`: Angular application.
- `packages/api-client`: API client helpers.
- `packages/design-tokens`: design token setup/utilities.
- `packages/domain-auth`: auth domain utilities.
- `packages/pkg1`: standalone TypeScript package (`tsdown` build).

## Repository Layout

```text
.
├── AGENTS.md
├── package.json
├── pnpm-workspace.yaml
└── packages/
    ├── app/
    ├── api-client/
    ├── design-tokens/
    ├── domain-auth/
    └── pkg1/
```

## Setup

```sh
pnpm install
```

## Root Commands

```sh
pnpm build
pnpm fmt
pnpm fmt-ci
pnpm lint
pnpm fix
pnpm test
pnpm test-ci
```

## App Commands

From repository root:

```sh
pnpm app:start
pnpm app:build
pnpm app:test
pnpm app:test-ci
pnpm app:fmt
pnpm app:fmt-check
pnpm app:lint
pnpm app:fix
```

Equivalent filtered form:

```sh
pnpm --filter @author/app <script>
```

## Package Workflow

- Keep app-only UI/components in `packages/app/src/app`.
- Keep reusable domain logic in dedicated packages.
- Run package scripts with `pnpm --filter <pkg> <script>`.

## Documentation

- Repo-level contributor guidance: `AGENTS.md`.
- App-specific details: `packages/app/README.md`.
- `pkg1` package usage/build notes: `packages/pkg1/README.md`.

# @author/package (`pkg1`)

TypeScript library package in this monorepo, built with `tsdown`.

## Scripts

Run from repository root:

```sh
pnpm --filter @author/package build
pnpm --filter @author/package dev
pnpm --filter @author/package test
pnpm --filter @author/package lint
pnpm --filter @author/package fix
```

## Package Layout

- Source: `src/`
- Tests: `tests/`
- Build output: `dist/`
- Build config: `tsdown.config.ts`
- TS config: `tsconfig.json`

## Notes

- The package exports from `dist` (ESM + type declarations).
- Keep this package framework-agnostic and reusable.
- Use strict TypeScript and keep tests alongside package behavior changes.

# @author/app

Angular 21 application package in the workspace monorepo.

## Run Commands

Prefer running from repository root:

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

From this package directory, equivalent commands are:

```sh
pnpm start
pnpm build
pnpm test
pnpm test-ci
```

## Structure

- App source: `src/`
- Main Angular code: `src/app/`
- Public assets: `public/`
- Angular config: `angular.json`
- TS configs: `tsconfig.json`, `tsconfig.app.json`, `tsconfig.spec.json`

## App Organization Guidelines

- Keep feature routes and screens under `src/app/features`.
- Keep singleton services and app-wide concerns under `src/app/core`.
- Keep reusable app-only UI helpers/components under `src/app/shared`.
- Use kebab-case for Angular filenames and PascalCase for classes.

## Code Generation

From repository root:

```sh
pnpm --filter @author/app ng generate component features/example/example-page
pnpm --filter @author/app ng generate service core/services/example-api
```

## Validation Before PR

```sh
pnpm app:fmt-check
pnpm app:lint
pnpm app:test-ci
pnpm app:build
```

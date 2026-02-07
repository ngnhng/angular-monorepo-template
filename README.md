# Frontend Monorepo

PNPM workspace containing an Angular 21 application and supporting TypeScript packages.

## Stack and Tooling

- Workspace manager: `pnpm`
- App framework: Angular 21 (`@angular/* ^21.1.x`) in `packages/app`
- App build/dev: Angular CLI + `@angular/build`
- Formatting: `oxfmt` (VoidZero)
- Linting: `oxlint` (VoidZero)
- Unit testing: `vitest` (root and Angular app via Angular unit-test builder)

## Repository Layout

```text
.
├── package.json                 # workspace scripts + shared tooling
├── pnpm-workspace.yaml
├── packages/
│   ├── app/                     # Angular app package
│   │   ├── angular.json
│   │   ├── package.json
│   │   ├── src/
│   │   └── public/
│   └── pkg1/                    # TypeScript library package
├── .oxfmtrc.jsonc
├── .oxlintrc.jsonc
└── vitest.config.ts
```

## Setup

```sh
pnpm install
```

## Root Workspace Commands

```sh
pnpm build        # build all packages that expose a build script
pnpm fmt          # format workspace files with oxfmt
pnpm fmt-ci       # check formatting
pnpm lint         # run workspace-level oxlint
pnpm fix          # apply oxlint fixes
```

## Angular App Commands (`packages/app`)

Run from repository root:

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

Direct package form:

```sh
pnpm --filter @author/app <script>
```

## Angular Code Generation

```sh
pnpm --filter @author/app ng generate component features/auth/login
pnpm --filter @author/app ng generate service core/api/user
```

## Notes

- Keep Angular app code inside `packages/app/src/app` (prefer `core`, `shared`, `features` organization).
- Keep reusable non-app logic in separate `packages/*` libraries.
- Use an LTS Node.js version (odd-numbered Node releases are not recommended for production).

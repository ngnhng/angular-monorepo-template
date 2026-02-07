# Repository Guidelines

## Monorepo Shape

This repository is a PNPM workspace with packages under `packages/*`.

Current packages:

- `packages/app`: Angular 21 app (main product).
- `packages/api-client`: shared API helpers.
- `packages/design-tokens`: design token utilities.
- `packages/domain-auth`: auth domain logic.
- `packages/pkg1`: generic TypeScript library built with `tsdown`.

## Architecture Boundaries

- Keep app-specific UI, routes, and screens in `packages/app`.
- Keep cross-app, framework-agnostic domain logic in workspace libraries.
- For UI pieces only used by the Angular app, keep them in `packages/app/src/app/shared`.
- Promote code to a separate package only when reused by multiple consumers.

## Runtime and Tooling Baseline

- Package manager: `pnpm` (workspace-aware; do not use npm/yarn here).
- Formatter: `oxfmt`.
- Linter: `oxlint` with type-aware checks.

## Common Commands

Run from repository root unless noted.

- `pnpm install`: install workspace deps.
- `pnpm app:start`: run Angular dev server.
- `pnpm app:build`: production app build.
- `pnpm app:test-ci`: run app tests once.
- `pnpm app:lint`: lint app package.
- `pnpm build`: run every package `build` script that exists.
- `pnpm fmt` / `pnpm fmt-ci`: format or check formatting.
- `pnpm lint` / `pnpm fix`: lint or auto-fix repository files.

## Package Development Workflow

- Add package-local scripts in that package’s `package.json`.
- Run a package script via filter:
  `pnpm --filter <package-name> <script>`

Examples:

- `pnpm --filter @author/app build`
- `pnpm --filter @author/pkg1 build`

## Angular App Conventions

- App source: `packages/app/src`.
- Feature code: `packages/app/src/app`.
- Prefer `core/`, `shared/`, and `features/` folders for app organization.
- Angular filenames: kebab-case.
- Angular class names: PascalCase.
- App selectors: `app-*`.

## Testing Guidelines

- Keep tests close to source (`*.spec.ts`).
- Focus tests on component behavior, service logic, and routing-critical flows.
- Run at least `pnpm app:test-ci` and `pnpm app:build` before PR.

## Commit and PR Guidelines

- Use Conventional Commit format:
  `<type>(optional-scope): short imperative summary`

Common types:

- `feat`
- `fix`
- `chore`
- `deps`

PR checklist:

- clear summary and rationale
- linked issue(s) if applicable
- verification steps and results
- screenshots/GIFs for UI changes

# Repository Guidelines

## Project Structure & Module Organization

This repository is a PNPM monorepo.

- Workspace packages live in `packages/*`.
- Main frontend app: `packages/app` (Angular 21).
- App source: `packages/app/src`.
- App architecture: `packages/app/src/app` with `core/`, `shared/`, and `features/`.
- Static assets: `packages/app/public`.
- Angular config: `packages/app/angular.json`, `packages/app/tsconfig*.json`.
- Additional reusable packages (example): `packages/pkg1`.

Keep package boundaries clear: app-specific UI/flows in `packages/app`, shared logic in separate library packages.

## Build, Test, and Development Commands

Run commands from repository root.

- `pnpm install`: install all workspace dependencies.
- `pnpm app:start`: start Angular dev server.
- `pnpm app:build`: build Angular app for production.
- `pnpm app:test`: run app tests in watch mode.
- `pnpm app:test-ci`: run app tests once (CI-friendly).
- `pnpm app:fmt` / `pnpm app:fmt-check`: format or verify formatting.
- `pnpm app:lint` / `pnpm app:fix`: lint or auto-fix lint issues.
- `pnpm build`: run `build` scripts across packages.

## Coding Style & Naming Conventions

- Language: TypeScript (strict settings where configured).
- Indentation: use tabs to match repository formatter defaults.
- Angular files: kebab-case (e.g., `user-profile.component.ts`).
- Class names: PascalCase (`UserProfileComponent`, `AuthService`).
- Selector names: prefixed kebab-case (`app-user-profile`).
- Formatting: `oxfmt`.
- Linting: `oxlint` (type-aware checks).

## Testing Guidelines

- App tests run with Angular’s unit-test builder using Vitest integration.
- Test files use `*.spec.ts`, colocated with related source files.
- Focus tests on component behavior, service logic, and routing-critical flows.
- Run `pnpm app:test-ci` before opening a PR.

## Commit & Pull Request Guidelines

Git history follows Conventional Commit-style prefixes, such as `feat:`, `fix:`, `chore:`, and `deps(npm):`.

- Commit format: `<type>(optional-scope): short imperative summary`.
- Keep commits focused and reviewable.

PRs should include:

- Clear summary and rationale.
- Linked issue(s) where applicable.
- Verification steps/results (build, test, lint).
- Screenshots or GIFs for UI changes.

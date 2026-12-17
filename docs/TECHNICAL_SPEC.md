# Initial technical specification

## 1. Product scope

Build a private browser application that provides one coherent dashboard shell and several independently developed personal tools. The first domain module is a nutrition calculator. The initial release is local-only: no account system, API server, telemetry, cloud database, or cross-device synchronization.

## 2. Architecture decision

Use a **modular monolith**. One React application and one deployable static bundle contain multiple feature modules. Modules are independent at the code/domain/data boundary, not independently deployed microfrontends.

### Module contract

Each feature under `src/features/<feature-id>/` owns:

- UI components and route pages;
- domain types and pure business rules;
- application/use-case functions;
- persistence adapters and feature-specific schema migrations;
- unit/component tests;
- a small public entry point (`index.ts`).

The application shell may import only the feature's public entry point through `src/app/toolRegistry.ts`. A feature must not import another feature's internals. Shared behavior belongs in `src/platform/` only when it is platform infrastructure, or `src/shared/` when it is truly generic and reused.

### Initial boundaries

```text
src/
  app/                 # Shell, navigation, route/tool registry
  platform/             # Theme, storage infrastructure, settings
  shared/               # Generic reusable UI/utilities (introduced as needed)
  features/
    nutrition/          # Nutrition domain, UI, tests, storage
```

Avoid a generic plugin framework, event bus, dependency injection container, or microfrontend setup until concrete requirements justify them.

## 3. Technology choices

| Concern              | Choice                                        | Reason                                                |
| -------------------- | --------------------------------------------- | ----------------------------------------------------- |
| UI                   | React 19 + TypeScript                         | Component model and strong typing                     |
| Build/dev server     | Vite 8                                        | Fast local workflow and static production bundle      |
| Component library    | Material UI 9                                 | Reuse accessible, mature components and theming       |
| Routing              | React Router                                  | Feature route boundaries and lazy loading             |
| Styling              | MUI theme + small CSS overrides               | Avoid a second competing design system                |
| Persistence          | IndexedDB behind a platform adapter (planned) | Structured, larger local datasets without a server    |
| Unit/component tests | Vitest + React Testing Library                | Fast test feedback and user-oriented component tests  |
| Browser tests        | Playwright                                    | Validate actual browser navigation and critical flows |
| Static checks        | TypeScript + ESLint                           | Type errors and maintainability issues                |
| Formatting           | Prettier                                      | Consistent formatting without style debates           |
| Code quality         | SonarQube Cloud or Server (optional)          | Maintainability/security findings and quality gate    |
| CI/CD                | GitHub Actions                                | Repeatable validation and tagged release packaging    |

Use the Node 26 LTS line in local development and CI. The `.nvmrc` file and Actions workflow establish the same runtime.

## 4. Design system

- Default to dark mode.
- Base surfaces use near-black navy rather than pure black.
- Primary accent: mint/neon cyan (`#62F5D0`). Secondary accent: violet (`#A78BFA`).
- Glow effects are faint and selective: active navigation, focus rings, key primary actions, and small icon containers only.
- Use Material UI components and theme overrides first; add custom components only when the design or interaction is not served well by MUI.
- Preserve visible focus indicators, adequate text contrast, keyboard navigation, and reduced-motion behavior. Neon glow is decoration, never the only indication of state.

## 5. Local data and privacy

The first release is local-only. Each feature will use a storage interface rather than accessing browser storage directly from React components. Nutrition will use IndexedDB through a small adapter (Dexie is the proposed wrapper, to be added with the first persisted feature).

Requirements before users depend on stored nutrition data:

- versioned schema and explicit migration strategy;
- feature-specific object stores/namespaces;
- validation at the persistence boundary;
- export and restore in a documented format;
- clear destructive-action confirmation;
- no personal profiles, nutrition exports, or secrets committed to Git.

Browser storage is scoped to an origin. Pick one stable local URL for real data. Dev and preview ports are different origins and do not share IndexedDB.

## 6. Nutrition module scope

Initial calculator requirements:

- collect required inputs with explicit units;
- calculate BMR using a documented equation variant;
- estimate TDEE using an editable activity multiplier;
- calculate an adjustable calorie target;
- calculate protein and fat targets and derive carbohydrates from remaining calories;
- reject impossible or contradictory targets;
- display assumptions and indicate that outputs are estimates;
- save named configurations locally and support export/restore.

Keep calculations as pure TypeScript functions in a domain layer, with no React or MUI imports. Cover known examples, boundary conditions, invalid inputs, rounding, unit handling, and calorie reconciliation before connecting the functions to the UI.

## 7. Testing strategy and TDD

Use a test pyramid:

1. **Domain/unit tests:** most tests; deterministic calculations, validation, transformations, and storage adapters.
2. **Component tests:** forms, validation messages, navigation, and accessible interactions using Testing Library.
3. **End-to-end tests:** a small number of high-value Playwright journeys, including application load and critical user workflows.

For each new behavior:

1. Write a failing test that describes observable behavior.
2. Implement the smallest change that passes.
3. Refactor while keeping tests green.
4. Add edge cases and regression tests.
5. Run `npm run validate` before merge.

Do not chase a high coverage percentage by testing implementation details. Coverage thresholds are a guardrail, not the definition of quality.

## 8. Code quality and maintenance

- ESLint flat configuration with TypeScript and React Hooks rules.
- Prettier owns formatting; ESLint does not duplicate formatting rules.
- Husky/lint-staged provides fast local feedback on staged files.
- TypeScript strict mode is enabled, including unused symbols and unchecked indexed access.
- `npm audit --audit-level=high` checks the resolved dependency tree in CI.
- Dependabot checks npm packages and GitHub Actions weekly.
- SonarQube is optional until the project is imported and credentials are configured. Configure the quality gate explicitly; avoid failing the base pipeline due to missing optional credentials.

## 9. CI/CD

### Pull request / main CI

1. Install exact dependency graph via `npm ci` (requires committed `package-lock.json`).
2. Check formatting.
3. Run ESLint.
4. Run TypeScript checks.
5. Run Vitest and generate LCOV coverage.
6. Run Playwright Chromium smoke tests.
7. Build the production static bundle.
8. Upload `dist/` as a workflow artifact.

### Release

A `v*` tag triggers validation and creates a GitHub Release containing a zip of `dist/`. This is a private distribution artifact, not a public hosted site. A later self-hosted runner or local pull-based updater can automate copying a release to the target computer.

## 10. Non-goals for the foundation milestone

- Backend/API, authentication, user accounts, cloud sync, or public hosting.
- Microfrontends, microservices, or runtime-loaded third-party plugins.
- Full nutrition tracking, food database integration, barcode scanning, or meal logging.
- In-app project management board. GitHub Projects is the development Kanban initially; a personal planning tool can later be a separate feature module.

# Personal Dashboard

A private, local-first web application that hosts independent personal tools. The first feature module is Nutrition.

## Technology

- React 19 + TypeScript
- Vite 8
- Material UI 9 with a custom dark theme and restrained neon accents
- React Router for module routes
- Vitest + React Testing Library for unit/component tests
- Playwright for browser-level smoke tests
- ESLint + Prettier + Husky/lint-staged
- GitHub Actions for CI and tagged release packaging
- SonarQube Cloud/Server integration (optional until configured)

## Prerequisites

- Node.js 26 LTS (Node 22.12+ is the minimum supported by the selected Vite/Vitest toolchain)
- npm 10+
- Git

Use `nvm use` (or install the version named in `.nvmrc`) where nvm is available. Initialize Git before installing if you want the Husky hook installed during `npm install`:

```bash
git init -b main
```

## First-time setup

The starter intentionally does not include a generated lockfile. Generate and commit one on the first install:

```bash
npm install
npm run format
npx playwright install chromium
```

Then run the application:

```bash
npm run dev
```

Open <http://127.0.0.1:5173>.

For a production-like local run:

```bash
npm run build
npm run preview
```

Open <http://127.0.0.1:4173>. The preview server binds to loopback only; it is not exposed to your LAN or the public internet.

**Important:** browser storage is origin-scoped. Development at port `5173` and preview at port `4173` have separate IndexedDB/local storage areas. Once the Nutrition module adds persistent data, use the same local origin consistently and implement export/restore before relying on it as the only copy.

## Quality commands

```bash
npm run format          # Format source and docs
npm run format:check    # Verify formatting without changing files
npm run audit           # Check known dependency advisories
npm run lint            # ESLint
npm run typecheck       # TypeScript checks
npm run test            # Unit and component tests
npm run test:coverage   # Tests plus coverage thresholds
npm run test:e2e        # Playwright browser smoke tests
npm run validate        # Run the complete local quality gate
```

The pre-commit hook formats staged files and fixes supported lint issues. CI remains authoritative; hooks can be bypassed locally and are not a substitute for review.

## Project planning

Use GitHub Issues for actionable, reviewable work and GitHub Projects for the Kanban view. See [`docs/PROJECT_BOARD.md`](docs/PROJECT_BOARD.md) and [`docs/INITIAL_BACKLOG.md`](docs/INITIAL_BACKLOG.md). Keep each issue small enough to finish in roughly one focused session to a few sessions; split anything larger.

## Architecture

See [`docs/TECHNICAL_SPEC.md`](docs/TECHNICAL_SPEC.md). Each tool lives under `src/features/<tool>` and owns its UI, domain rules, tests, and persistence adapter. Cross-feature imports are prohibited. The app shell discovers features only through `src/app/toolRegistry.ts`.

## CI and release workflow

See [`docs/CI_CD.md`](docs/CI_CD.md) for first-push steps, branch protection, SonarQube variables/secrets, and release instructions.

- Pull requests and pushes to `main` run formatting, lint, type-checking, unit/component tests with coverage, Playwright smoke tests, and a production build.
- Successful CI uploads the static `dist/` folder as a short-lived workflow artifact.
- Pushing a tag like `v0.1.0` runs the full validation suite and publishes a zip of the static site as a GitHub Release asset.
- This is release packaging, not automatic deployment to your private computer. A GitHub-hosted runner cannot safely deploy into a computer that is offline or behind your home network. A later self-hosted runner or pull-based updater can provide that final deployment step if you need it.

## Privacy and data

The current shell does not collect or transmit personal data. Feature persistence will be implemented locally (IndexedDB) and separated by feature namespace. GitHub will contain source code and project metadata, not personal nutrition profiles or health-related entries. Do not commit real personal data, exports, or `.env` files.

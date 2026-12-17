# CI/CD setup checklist

## First push

1. Create a **private** GitHub repository.
2. Initialize the local project with `git init -b main`.
3. Run `npm install` once and commit the generated `package-lock.json`; subsequent local installs and all CI/release installs use `npm ci`.
4. Run `npm run format`, `npx playwright install chromium`, and `npm run validate`.
5. Commit and push the starter. GitHub Actions will run the CI workflow on `main` and pull requests.

## Repository protection

After the first successful workflow run, configure a ruleset or branch protection for `main`:

- require pull requests before merging;
- require the `Quality gates` status check;
- require conversation resolution;
- block force pushes and branch deletion;
- use squash merge unless you have a reason to preserve merge commits.

Keep `main` in a releasable state. Use short-lived branches linked to issues.

## SonarQube configuration

The Sonar workflow is disabled until explicitly enabled. After creating/importing the project in SonarQube Cloud or SonarQube Server, add:

**Repository secret**

- `SONAR_TOKEN`: analysis token.

**Repository variables**

- `SONAR_ENABLED`: set to `true` to enable the job.
- `SONAR_PROJECT_KEY`: the exact project key shown by SonarQube.
- `SONAR_ORGANIZATION`: required for SonarQube Cloud; leave unset for a self-hosted Server unless your setup requires it.
- `SONAR_HOST_URL`: set for a self-hosted Server; for SonarQube Cloud, use its documented default or configure the Cloud URL explicitly.

The scan imports LCOV coverage from Vitest and waits for the quality gate. Choose a gate that emphasizes new-code reliability, maintainability, and security rather than trying to make every historic metric perfect on day one. Check current plan and licensing requirements before using a hosted service with a private repository.

## Release and local use

Create a version tag after merging a validated change:

```bash
git tag v0.1.0
git push origin v0.1.0
```

The Release workflow builds the static application and attaches a zip of `dist/` to a GitHub Release. Run the application on the private computer with `npm run start` from a working copy; it builds and serves the production bundle at `http://127.0.0.1:4173`.

This is intentionally not a remote hosting deployment. A GitHub-hosted runner cannot reach a private local computer. If one-click delivery to a home server or another machine becomes a requirement, add a self-hosted runner or a local updater that authenticates to GitHub and pulls a signed/tagged release. Do not expose a self-hosted runner to untrusted pull-request code.

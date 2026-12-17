# Project Kanban board

Use **GitHub Issues + GitHub Projects** as the development planning system. This keeps ideas, implementation tasks, bugs, reviews, and pull requests connected to the repository. The board is for building this dashboard; a future in-dashboard personal task planner would be a separate tool module.

## Board setup

Create a GitHub Project named **Personal Dashboard — Delivery Board** and add the repository's issues and pull requests. Choose a Board view grouped by the `Status` field.

Recommended columns/statuses:

| Status      | Meaning                                        |
| ----------- | ---------------------------------------------- |
| Ideas       | Unfiltered thoughts; no commitment yet         |
| Backlog     | Accepted idea, but not ready to start          |
| Ready       | Small, understood, and has acceptance criteria |
| In Progress | Actively being implemented                     |
| Review      | Pull request open; waiting for review/CI       |
| Done        | Acceptance criteria met and merged             |

Recommended fields:

- **Priority:** P0 (blocking), P1 (next), P2 (normal), P3 (later).
- **Size:** XS, S, M, L. Split items estimated above M.
- **Area:** Platform, Nutrition, Testing, CI/CD, Documentation, UX.
- **Type:** Feature, Bug, Technical debt, Research, Documentation.

Suggested WIP limits: no more than 2 items in `In Progress` and 2 in `Review`. Finish or unblock existing work before pulling more items into progress.

## Working agreement

- Ideas can stay rough in `Ideas`; do not force every thought into an issue immediately.
- Move an item to `Backlog` only when it has a clear user problem or engineering outcome.
- `Ready` items need a short description, measurable acceptance criteria, area, priority, and size.
- One issue should represent one independently verifiable outcome.
- Link each pull request to its issue using `Closes #<number>`.
- Do not mark an issue Done until CI is green and the change is merged.

## Definition of Ready

- The problem or desired outcome is clear.
- Scope is small enough to implement independently.
- Acceptance criteria can be tested.
- Dependencies and risks are identified.

## Definition of Done

- Acceptance criteria are met.
- Tests are written/updated; relevant tests pass.
- Formatting, lint, type-check, and build pass.
- Documentation/backlog is updated where needed.
- Pull request is merged.

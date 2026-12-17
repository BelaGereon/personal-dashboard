# Initial backlog

Seed this list into GitHub Issues and add each issue to the Project board. Status suggestions are included; adjust after creating the board.

| ID    | Status  | Priority | Size | Area      | Work item                                         | Acceptance criteria                                                             |
| ----- | ------- | -------: | ---: | --------- | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| PD-01 | Ready   |       P0 |    S | Platform  | Create private GitHub repository and push starter | Main branch exists; starter files and `package-lock.json` are committed         |
| PD-02 | Ready   |       P0 |    S | CI/CD     | Enable CI workflow on pull requests               | CI runs format, lint, typecheck, unit tests, E2E, and build                     |
| PD-03 | Backlog |       P1 |    S | CI/CD     | Configure GitHub Project and branch protection    | Board fields/columns exist; PRs require passing CI                              |
| PD-04 | Backlog |       P1 |    S | Quality   | Configure SonarQube Cloud or Server               | Project is imported; token stored as GitHub secret; quality gate reports to PRs |
| PD-05 | Done    |       P1 |    S | Platform  | Establish MUI dark theme and dashboard shell      | Responsive shell renders with working overview and Nutrition route              |
| PD-06 | Ready   |       P1 |    M | Nutrition | Specify calorie/macro domain rules                | Equations, units, activity factors, rounding, and validation rules documented   |
| PD-07 | Backlog |       P1 |    M | Nutrition | Implement BMR/TDEE domain functions using TDD     | Tests cover representative cases, boundaries, and invalid input                 |
| PD-08 | Backlog |       P1 |    M | Nutrition | Implement calorie target and macro allocation     | Protein/fat inputs validated; carbohydrate residual reconciles target calories  |
| PD-09 | Backlog |       P1 |    M | Nutrition | Build nutrition calculator form                   | Accessible MUI form; units and assumptions visible; validation messages clear   |
| PD-10 | Backlog |       P1 |    M | Nutrition | Add result summary and macro visualization        | BMR, TDEE, calorie target, grams and percentages displayed consistently         |
| PD-11 | Backlog |       P1 |    M | Platform  | Add local storage abstraction and IndexedDB       | React components do not access IndexedDB directly; schema is versioned          |
| PD-12 | Backlog |       P1 |    M | Nutrition | Add saved nutrition profiles                      | Create, rename, load, and delete named profiles with confirmation               |
| PD-13 | Backlog |       P1 |    M | Nutrition | Add JSON backup and restore                       | Export produces a versioned file; import validates before changing stored data  |
| PD-14 | Backlog |       P2 |    S | Quality   | Add accessibility smoke checks                    | Keyboard navigation, focus visibility, labels, and reduced motion reviewed      |
| PD-15 | Backlog |       P2 |    S | CI/CD     | Add release notes and local installation guidance | Tag creates versioned zip; documented process runs app locally                  |
| PD-16 | Ideas   |       P3 |    M | Future    | Consider separate personal tasks/ideas tool       | User stories and data model captured before implementation                      |
| PD-17 | Ideas   |       P3 |    M | Future    | Consider finance module                           | Scope and privacy implications assessed                                         |
| PD-18 | Ideas   |       P3 |    M | Future    | Consider fitness/workout module                   | Scope and data ownership defined                                                |

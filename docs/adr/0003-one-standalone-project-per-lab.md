# ADR-0003: Keep one standalone project per lab

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown; the date of the earliest evidence is not shown in the repository.

## Context
The course gives one lab per task. The sheets set the rules for each project. Task_2 says to extend
Task_1. Task_3 says it is a standalone project and must not extend Task_1 or Task_2. Each project
folder has its own package.json, lock file, tsconfig, test configs and source tree. The projects
share no code and no workspace file exists.

## Decision
Each lab and the class task is a standalone npm project in its own folder under Mid_Term. The
projects do not share a package or a workspace.

## Alternatives Considered
### Alternative 1: One npm workspaces monorepo
- **Pros**: One install. Shared course module code could live in one package.
- **Cons**: One change could affect several labs. Each lab would no longer be a standalone project.
- **Why not**: The sheets ask for standalone projects (from the Task_3 sheet). Workspaces are not used (inferred).

### Alternative 2: A shared library for the course module
- **Pros**: Removes the copies of the course module in Task_1, Task_2 and Task_3.
- **Cons**: Labs would depend on a package that the student changes during the lab.
- **Why not**: Not stated in the repository. It would also break the standalone rule (inferred).

## Consequences
### Positive
- Each project can be read, run and graded alone.
- Changing one lab does not affect the others.

### Negative
- Common code is copied (course module in Task_1, Task_2 and Task_3). A fix must be repeated.
- Each project has its own dependency upgrades.

### Risks
- The copies may drift apart over time. The risk is listed in [../architecture/11-risks-and-technical-debt.md](../architecture/11-risks-and-technical-debt.md).

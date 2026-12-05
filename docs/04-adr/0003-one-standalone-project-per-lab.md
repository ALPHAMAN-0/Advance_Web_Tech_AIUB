---
status: "accepted"
date: 2026-10-08
decision-makers: project maintainers
---

# Keep one standalone project per lab

## Context and Problem Statement

The course gives one lab per task, and each lab sheet sets the rules for its project. Task 2 says
to extend Task 1. Task 3 says it is a standalone project and must not extend Task 1 or Task 2.
Each project folder has its own `package.json`, lock file, TypeScript configuration, test
configuration and source tree. How should the five projects be laid out so that each one meets its
sheet?

## Decision Drivers

* The Task 3 sheet requires a standalone project
* Each lab can be read, run and graded on its own
* Changing one lab must not change another

## Considered Options

* One standalone npm project per lab and the class task, each in its own folder
* One npm workspaces monorepo
* A shared library for the course module

## Decision Outcome

Chosen option: "One standalone npm project per lab and the class task, each in its own folder",
because the Task 3 sheet asks for a standalone project, and each folder already has its own
manifest, lock file and configuration. No workspace file exists.

### Consequences

* Good, because each project can be read, run and graded alone.
* Good, because changing one lab does not affect the others.
* Bad, because the course module is copied into Task 1, Task 2 and Task 3, so a fix must be made in each copy.
* Bad, because each project has its own dependency upgrades.

### Confirmation

Each of the four lab folders under `Mid_Term/` and the faculty project folder under
`Mid_Term/Class_Task_Mid_Wed_04_Online/` has its own `package.json` and `package-lock.json`. No
root `package.json` or workspace file exists. The copies are listed as a risk in
[arc42 §11](../02-arc42/11-risks-and-technical-debt.md).

## Pros and Cons of the Options

### One npm workspaces monorepo

* Good, because one install would cover every project, and shared code could live in one package.
* Bad, because one change could affect several labs, and each lab would no longer be standalone.
* Neutral, because workspaces are not used in the repository (inferred).

### A shared library for the course module

* Good, because it removes the copies of the course module in Task 1, Task 2 and Task 3.
* Bad, because labs would depend on a package that the student changes during the lab.
* Bad, because it breaks the standalone rule of the Task 3 sheet (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence: the folder
layout under `Mid_Term/`, `Mid_Term/Task_1/package.json`, `Mid_Term/Task_2/package.json`,
`Mid_Term/Task_3/package.json`, `Mid_Term/Task_4/package.json`, and the first commit that added
Task 1 (eb644f3, 2026-10-08). Task 2 and Task 3 were added in commit 1b4bd58 (2026-10-24). The
original reasoning was not recorded; points marked (inferred) are reconstructed.

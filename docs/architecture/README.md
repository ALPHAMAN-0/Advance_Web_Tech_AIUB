# Architecture (arc42)

Last reviewed: 2026-12-05

This folder follows the arc42 template (https://arc42.org), one file per section.

The repository is a set of five small NestJS projects. Four are lab tasks and one is a class
task. Each project is a separate npm project with its own modules, tests and configuration.
Tasks 1 to 3 have no storage. They return fixed or echoed responses. Task 4 and the faculty
project store data in PostgreSQL through TypeORM. The projects share no code. Each one
shows one part of NestJS: routing, validation, dependency injection, persistence.

## Sections

1. [Introduction and goals](01-introduction-and-goals.md)
2. [Architecture constraints](02-architecture-constraints.md)
3. [Context and scope](03-context-and-scope.md)
4. [Solution strategy](04-solution-strategy.md)
5. [Building block view](05-building-block-view.md)
6. [Runtime view](06-runtime-view.md)
7. [Deployment view](07-deployment-view.md)
8. [Crosscutting concepts](08-crosscutting-concepts.md)
9. [Architecture decisions](09-architecture-decisions.md)
10. [Quality requirements](10-quality-requirements.md)
11. [Risks and technical debt](11-risks-and-technical-debt.md)
12. [Glossary](12-glossary.md)

Decision records are in [../adr/README.md](../adr/README.md). Requirements are in
[../requirements/traceability-matrix.md](../requirements/traceability-matrix.md).

# arc42 architecture

The repository is a set of five small NestJS 12 APIs, written in TypeScript as ES modules. Four
are lab tasks (Task 1 to Task 4) and one is a class task (the faculty project). Each one is a
separate npm project with its own modules, tests and configuration, and the projects share no
code. Tasks 1 to 3 have no storage: they return fixed or echoed responses. Task 2 saves uploaded
files to a local folder. Task 4 and the faculty project store data in PostgreSQL through TypeORM.
Each project shows one part of NestJS: routing, validation, dependency injection and persistence.

This folder follows the [arc42](https://arc42.org) template, one file per section. The diagrams
are in [../03-c4-model/README.md](../03-c4-model/README.md) and the decisions are in
[../04-adr/README.md](../04-adr/README.md).

| § | Section | Summary for this project |
|---|---------|--------------------------|
| 1 | [Introduction and goals](01-introduction-and-goals.md) | Purpose of the five projects, the main goals and the readers |
| 2 | [Architecture constraints](02-architecture-constraints.md) | Versions of NestJS, TypeScript, Node.js and PostgreSQL, and the rules set by the lab sheets |
| 3 | [Context and scope](03-context-and-scope.md) | Who uses the APIs, the interfaces, and what is out of scope |
| 4 | [Solution strategy](04-solution-strategy.md) | The main technology choices and where each one is decided |
| 5 | [Building block view](05-building-block-view.md) | The five projects and the modules inside each |
| 6 | [Runtime view](06-runtime-view.md) | Four scenarios: upload, enrollment, missing product, duplicate faculty |
| 7 | [Deployment view](07-deployment-view.md) | Local setup only: npm scripts and two PostgreSQL containers |
| 8 | [Crosscutting concepts](08-crosscutting-concepts.md) | Dependency injection, validation, errors, persistence, uploads, testing |
| 9 | [Architecture decisions](09-architecture-decisions.md) | The seven ADRs in the MADR format |
| 10 | [Quality requirements](10-quality-requirements.md) | The quality scenarios that the tests check |
| 11 | [Risks and technical debt](11-risks-and-technical-debt.md) | Known risks, with evidence and a suggested fix |
| 12 | [Glossary](12-glossary.md) | Domain and technical terms used in the code and in these docs |

## Quick tour

For a ten-minute overview, read §1, §3, §4 and §5. Then open the
[C4 Level 2 container diagram](../03-c4-model/02-container.md).

**Evidence:** `Mid_Term/Task_1/package.json`, `Mid_Term/Task_2/package.json`, `Mid_Term/Task_3/package.json`, `Mid_Term/Task_4/package.json`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/package.json`

---
status: "accepted"
date: 2026-10-08
decision-makers: project maintainers
---

# Use NestJS 12 with TypeScript ES modules

## Context and Problem Statement

The lab sheets ask for NestJS. They use the Nest CLI (`nest new`, `nest g module`) and the Module,
Controller and Service layers. Every project's package file lists NestJS 12 with the Express
platform adapter, TypeScript 6 and `"type": "module"`. Relative imports end in `.js`. The Task 3
README records that ES modules caused a circular import error that needed `forwardRef`. Which
framework and module system should the labs use?

## Decision Drivers

* The sheets require the Module, Controller and Service structure
* Dependency injection and decorators for routes and validation
* One vocabulary across the five projects

## Considered Options

* NestJS 12 on the Express adapter, TypeScript as ES modules
* Plain Express with TypeScript
* NestJS 12 on the Fastify adapter

## Decision Outcome

Chosen option: "NestJS 12 on the Express adapter, TypeScript as ES modules", because the sheets
require the NestJS structure, and the package files and source files already use it (the reasons
for the other two options are not recorded, so they are marked below).

### Consequences

* Good, because dependency injection, decorators and the testing module are the same in every lab.
* Good, because the lab sheets and the code use the same vocabulary.
* Bad, because relative imports need the `.js` suffix.
* Bad, because the circular pair in Task 3 needs `forwardRef` and a type alias (`WrapperType`).
* Bad, because the version ranges differ between projects (`^12.0.1` in some, `^12.2.0` in others), so a fresh install can give a different version from the lock file (inferred).

### Confirmation

Each `package.json` lists `@nestjs/platform-express` and `"type": "module"`. The `main.ts` file of
each project starts a Nest application. The Task 3 circular pair uses `forwardRef` in both modules
(`Mid_Term/Task_3/src/enrollment/enrollment.module.ts`, `Mid_Term/Task_3/src/notification/notification.module.ts`).

## Pros and Cons of the Options

### Plain Express with TypeScript

* Good, because it has a smaller API surface and direct control of each route.
* Bad, because it has no built-in dependency injection, module system or route decorators.
* Neutral, because the sheets require the NestJS structure (inferred from the sheets).

### NestJS 12 on the Fastify adapter

* Good, because Fastify has a different HTTP engine that some teams prefer (inferred).
* Bad, because no package file uses it, and the request and response types would change.
* Neutral, because the reason for not choosing it is not written down (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence:
`Mid_Term/Task_1/package.json`, `Mid_Term/Task_2/package.json`, `Mid_Term/Task_3/package.json`,
`Mid_Term/Task_4/package.json`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/package.json`,
and the first NestJS commit eb644f3 (2026-10-08). The original reasoning was not recorded;
points marked (inferred) are reconstructed.

The date is the first NestJS commit. The old record said "unknown".

Confirmation check: `grep -l '"@nestjs/platform-express"' Mid_Term/*/package.json` lists the
Express adapter in the four lab projects. The faculty project has its own `package.json` under
`Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/`.

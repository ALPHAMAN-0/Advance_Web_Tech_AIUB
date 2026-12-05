---
status: "accepted"
date: 2026-10-08
decision-makers: project maintainers
---

# Use Vitest for unit and end-to-end tests

## Context and Problem Statement

Every project needs unit tests and end-to-end (e2e) tests. The projects are ES modules, so the
test runner must load ES modules, and the e2e tests must map TypeScript path aliases. Which test
runner and HTTP test library should all five projects use?

## Decision Drivers

* ES module support without a transform step
* One test setup for all projects
* HTTP calls in e2e tests against the real Nest application

## Considered Options

* Vitest for unit and e2e tests
* Jest
* Mocha with Chai

## Decision Outcome

Chosen option: "Vitest for unit and e2e tests", because it runs the ES modules directly and gives
all five projects the same two config files (`vitest.config.ts` and `vitest.config.e2e.ts`).
E2e tests use supertest.

### Consequences

* Good, because one runner and one config style are used in every project.
* Good, because the e2e config maps TypeScript paths with `vite-tsconfig-paths`, and the tests run as ES modules without a transform step (inferred).
* Bad, because NestJS examples and guides often use Jest, so code samples may need changes (inferred).
* Bad, because Vitest 4 is a major version, and upgrades can change the config format. The range in the package files is `^4.1.2`.

### Confirmation

Each project's `package.json` lists `vitest` `^4.1.2`, and its scripts `test` (`vitest run`) and
`test:e2e` (`vitest run --config ./vitest.config.e2e.ts`) use it. The e2e config
(`Mid_Term/Task_2/vitest.config.e2e.ts`) sets `globals: true`, includes `**/*.e2e-spec.ts` and
loads `vite-tsconfig-paths`.

## Pros and Cons of the Options

### Jest

* Good, because it is the default test runner of the NestJS starter project, and many examples use it (inferred).
* Bad, because ES module support needs extra setup (inferred).
* Neutral, because the repository does not say why it was not chosen (inferred).

### Mocha with Chai

* Good, because it is small and well known.
* Bad, because it needs more packages for mocks and assertions (inferred).
* Neutral, because the repository does not say why it was not chosen (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence:
`Mid_Term/Task_1/package.json`, `Mid_Term/Task_1/vitest.config.ts`,
`Mid_Term/Task_1/vitest.config.e2e.ts`, `Mid_Term/Task_2/vitest.config.e2e.ts`. The earliest
evidence is the first NestJS commit, eb644f3 (2026-10-08), which adds the Vitest config files. The
original reasoning was not recorded; points marked (inferred) are reconstructed.

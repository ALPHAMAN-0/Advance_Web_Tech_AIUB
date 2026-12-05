# ADR-0006: Use Vitest for unit and end-to-end tests

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown; the date of the earliest evidence is not shown in the repository.

## Context
Every project has the same test setup. Unit tests run with "vitest run" and e2e tests run with a second
config file. The e2e configs enable globals and map TypeScript paths with vite-tsconfig-paths. The
tests use supertest for HTTP calls. The project is ES modules, so the test runner must load ES modules
too.

## Decision
We use Vitest for unit and end-to-end tests in all five projects. The e2e tests use supertest. Path
mapping comes from vite-tsconfig-paths.

## Alternatives Considered
### Alternative 1: Jest
- **Pros**: The default test runner in the NestJS starter project (inferred). Many examples use it.
- **Cons**: ES module support needs extra setup (inferred).
- **Why not**: Not stated in the repository. The team chose Vitest (inferred).

### Alternative 2: Mocha with Chai
- **Pros**: Small and well known.
- **Cons**: Needs more packages for mocks and assertions (inferred).
- **Why not**: Not stated in the repository (inferred).

## Consequences
### Positive
- One test runner and one config style for all projects.
- Tests run as ES modules without a transform step (inferred).

### Negative
- NestJS examples and guides often use Jest, so code samples may need changes.

### Risks
- Vitest 4 is a major version. Upgrades can change the config format. The version range is ^4.1.2.

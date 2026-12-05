# 4. Solution strategy

The strategy follows the lab sheets. Each choice below is either required by a sheet or
visible in the package files and source code.

| Area | Choice | Why (source) | Decision record |
|------|--------|--------------|-----------------|
| Framework | NestJS 12 on the Express adapter, with TypeScript as ES modules | Sheets say "nest new"; package files list @nestjs/platform-express | [ADR-0002](../adr/0002-use-nestjs-with-typescript-es-modules.md) |
| Structure | Module, Controller, Service in each feature folder | Architecture Rules in the sheets | [§5](05-building-block-view.md) and [ADR-0002](../adr/0002-use-nestjs-with-typescript-es-modules.md) |
| Repository layout | One standalone npm project per lab | Task_3 sheet says "standalone project"; each folder has its own package.json | [ADR-0003](../adr/0003-one-standalone-project-per-lab.md) |
| Persistence | TypeORM with PostgreSQL in Task_4 and faculty; no storage in Tasks 1 to 3 | Task_4 sheet requires TypeORM and no raw SQL | [ADR-0004](../adr/0004-typeorm-with-postgresql.md) |
| Input validation | Global ValidationPipe with class-validator DTOs | Task_2 sheet, Step 2 and Step 3 | [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) |
| Update DTOs | PartialType of the create DTO | Task_2 and Task_4 sheets | [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) |
| Dependency injection | Constructor injection, with forwardRef for the one cycle | Task_3 sheet, Part C | [§8](08-crosscutting-concepts.md) and [§11](11-risks-and-technical-debt.md) |
| Responses | Strings in Task_1, structured objects from Task_2 on | Task_1 and Task_2 sheets | [§8](08-crosscutting-concepts.md) |
| Testing | Vitest with supertest for e2e tests | package files and vitest config files | [ADR-0006](../adr/0006-vitest-for-unit-and-e2e-tests.md) |
| Deployment | Run locally with npm and, for PostgreSQL, Docker Compose | READMEs and docker-compose files | [§7](07-deployment-view.md) |

## Key structure decisions

1. Keep business logic in services. Controllers call one service method each (Task_1 and Task_3 sheets).
2. Validate at the edge. The global ValidationPipe rejects bad bodies before the controller runs.
3. Keep each lab self-contained. Labs are copies, not shared libraries. This keeps each sheet readable on its own (inferred).
4. Use TypeORM synchronize for development. The schema is created from the entity at start-up. This is fast for labs but unsafe for production (see [§11](11-risks-and-technical-debt.md)).

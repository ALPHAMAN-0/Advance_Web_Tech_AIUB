# 4. Solution strategy

The strategy follows the lab sheets. Each choice is either required by a sheet or visible in the
package files and the source code. The decision records give the reasons.

| Goal or problem | Approach | Decision |
|-----------------|----------|----------|
| Framework | NestJS 12 on the Express adapter, TypeScript as ES modules | [ADR-0002](../04-adr/0002-use-nestjs-with-typescript-es-modules.md) |
| Structure | Module, controller and service in each feature folder | [§5](05-building-block-view.md) and [ADR-0002](../04-adr/0002-use-nestjs-with-typescript-es-modules.md) |
| Repository layout | One standalone npm project per lab, with no workspace | [ADR-0003](../04-adr/0003-one-standalone-project-per-lab.md) |
| Persistence | TypeORM with PostgreSQL in Task 4 and the faculty project. No storage in Tasks 1 to 3. | [ADR-0004](../04-adr/0004-typeorm-with-postgresql.md) |
| Input validation | A global ValidationPipe with class-validator DTO classes | [ADR-0005](../04-adr/0005-global-validation-pipe-with-dto-classes.md) |
| Update DTOs | `PartialType` of the create DTO | [ADR-0005](../04-adr/0005-global-validation-pipe-with-dto-classes.md) |
| Uploaded files | Multer disk storage into a local `uploads` folder, with type and size limits | [ADR-0007](../04-adr/0007-store-uploads-on-local-disk-with-multer.md) |
| Dependency injection | Constructor injection, with `forwardRef` for the one circular pair | [§8](08-crosscutting-concepts.md) and [§11](11-risks-and-technical-debt.md) |
| Responses | Strings in Task 1, and structured objects from Task 2 on | [§8](08-crosscutting-concepts.md) |
| Testing | Vitest with supertest for e2e tests | [ADR-0006](../04-adr/0006-vitest-for-unit-and-e2e-tests.md) |
| Deployment | Run locally with npm, and PostgreSQL with Docker Compose | [§7](07-deployment-view.md) |

## Key structure decisions

1. Keep business logic in services. Each controller method calls one service method (Task 1 and Task 3 sheets).
2. Validate at the edge. The global ValidationPipe rejects bad bodies before the controller runs (Task 2 and Task 4).
3. Keep each lab self-contained. Labs are copies, not shared libraries, so each sheet can be read on its own (inferred).
4. Use TypeORM `synchronize` for development. The schema is created from the entities at start-up. This is fast for labs, but it is unsafe for production (see [§11](11-risks-and-technical-debt.md), R-02).

## How the quality goals are met

- **Functional suitability:** e2e tests call each route and check the status code and body. See [§10](10-quality-requirements.md).
- **Security (input):** the global pipe with `whitelist`, `forbidNonWhitelisted` and `transform`. Upload checks use the extension and size only.
- **Maintainability:** feature folders, and DTO reuse through `PartialType`.
- **Testability:** Task 4 tests replace the repository with a mock, so they need no database.

**Evidence:** `Mid_Term/Task_2/src/main.ts`, `Mid_Term/Task_4/src/main.ts`, `Mid_Term/Task_4/src/products/products.service.ts`, `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_2/package.json`, `Mid_Term/Task_4/package.json`

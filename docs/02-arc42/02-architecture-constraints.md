# 2. Architecture constraints

This section lists the limits that the projects must respect. The versions come from the
`package.json` files, and the rules come from the lab sheets and the README files.

## Technical constraints

| Constraint | Background and evidence |
|------------|-------------------------|
| NestJS 12 with the Express platform adapter | `@nestjs/core` and `@nestjs/platform-express` at `^12.0.1` or `^12.2.0`, in every project (`Mid_Term/Task_1/package.json`) |
| TypeScript 6, compiled as ES modules | `typescript` `^6.0.2` and `"type": "module"` in every project package file |
| Relative imports end in `.js` | Required by the ES module loader. For example, `Mid_Term/Task_1/src/main.ts` imports the app module with a `.js` ending. |
| Node.js 22 | The README of each lab says "Node.js 22" (`Mid_Term/Task_1/README.md`). No package file declares an `engines` field, so the version is not enforced. |
| Vitest `^4.1.2` with supertest for tests | `Mid_Term/Task_1/vitest.config.ts`, `Mid_Term/Task_2/vitest.config.e2e.ts`, and `supertest` `^7.0.0` in each package file |
| PostgreSQL 17 (Alpine image) for local work | `postgres:17-alpine` in `Mid_Term/Task_4/docker-compose.yml` and the faculty compose file |
| TypeORM `^1.1.2` with `pg` `^8.23.1` | Task 4 and the faculty project, in their `package.json` files |
| Task 2 needs class-validator, class-transformer, Multer and `@nestjs/mapped-types` | `Mid_Term/Task_2/package.json` (`class-validator` `^0.15.1`, `class-transformer` `^0.5.1`, `multer` `^2.5.0`) |
| No Dockerfile, no CI workflow and no hosting configuration | The repository file list has none of these (see [§7](07-deployment-view.md)) |

## Organisational constraints

| Constraint | Background and evidence |
|------------|-------------------------|
| Use the Module, Controller and Service layering. The controller holds no business logic. | The architecture rules of `Mid_Term/Lab_Task_PDFS/Task 1.pdf` |
| Task 2 extends Task 1. Task 3 is standalone and must not extend Task 1 or Task 2. | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` and `Mid_Term/Lab_Task_PDFS/Task 3.pdf` ([ADR-0003](../04-adr/0003-one-standalone-project-per-lab.md)) |
| Each lab is its own project with its own folder and file names. Names are fixed by the sheets. | `Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Task 4.pdf` |
| All database access goes through TypeORM repositories. No raw SQL. | `Mid_Term/Lab_Task_PDFS/Task 4.pdf`, the Instructions section ([ADR-0004](../04-adr/0004-typeorm-with-postgresql.md)) |
| Routes must match the paths and method names given in the sheets | `Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Task 4.pdf` |

## Conventions

- Folder and file names use lower case with dots, for example `course.controller.ts` and `create-product.dto.ts`.
- One feature folder per resource, with a module, a controller, a service, and optional `dto` and `entities` folders.
- The port comes from the `PORT` environment variable, with 3000 as the default, in Tasks 1 to 4. The faculty project always uses 3000 (risk R-10 in [§11](11-risks-and-technical-debt.md)).
- Tests are named `*.spec.ts` (unit) and `*.e2e-spec.ts` (end to end).
- Each project has the same npm scripts: `start:dev`, `build`, `start:prod`, `test`, `test:e2e` and `lint` (`oxlint --type-aware`).

## Conventions that are inferred

- Each lab folder holds its own copy of the shared starter code. This follows from the standalone rule and the duplicated files (inferred).

**Evidence:** `Mid_Term/Task_1/package.json`, `Mid_Term/Task_2/package.json`, `Mid_Term/Task_4/package.json`, `Mid_Term/Task_4/docker-compose.yml`, `Mid_Term/Task_1/README.md`, `Mid_Term/Task_1/vitest.config.ts`, `Mid_Term/Task_2/vitest.config.e2e.ts`

# 2. Architecture constraints

## Technical constraints

| Constraint | Source |
|------------|--------|
| NestJS 12 framework with the Express platform adapter | package.json of each project, for example Mid_Term/Task_1/package.json |
| TypeScript 6, compiled as ES modules (package type module) | Mid_Term/Task_1/package.json and Mid_Term/Task_1/tsconfig.json |
| Relative imports end in .js (required by ES modules) | Mid_Term/Task_1/src/main.ts and other source files |
| Node.js 22 for setup | Node.js 22 is named in the READMEs, for example Mid_Term/Task_1/README.md |
| Tests run with Vitest and supertest | Mid_Term/Task_1/vitest.config.ts and Mid_Term/Task_1/vitest.config.e2e.ts |
| PostgreSQL for Task_4 and the faculty project | Mid_Term/Task_4/src/app.module.ts and the faculty app.module.ts |
| PostgreSQL 17 (Alpine image) for the local database | Mid_Term/Task_4/docker-compose.yml |
| Task_2 needs class-validator, class-transformer, multer and @nestjs/mapped-types | Mid_Term/Task_2/package.json |
| No Dockerfile, no CI workflow and no hosting configuration | Checked the repository file list |

## Organisational constraints

| Constraint | Source |
|------------|--------|
| Use the Module, Controller, Service layering. The controller holds no business logic. | Mid_Term/Lab_Task_PDFS/Task 1.pdf, section Architecture Rules |
| Task_2 extends Task_1. Task_3 is standalone and must not extend Task_1 or Task_2. | Mid_Term/Lab_Task_PDFS/Task 2.pdf and Mid_Term/Lab_Task_PDFS/Task 3.pdf |
| Each lab is its own project with its own folder and file names. Names are fixed by the sheets. | Mid_Term/Lab_Task_PDFS/Task 1.pdf to Task 4.pdf |
| All database access goes through TypeORM repositories. No raw SQL. | Mid_Term/Lab_Task_PDFS/Task 4.pdf, section Instructions |
| Routes must match the paths and method names given in the sheets | Mid_Term/Lab_Task_PDFS/Task 1.pdf to Task 4.pdf |

## Conventions

- Folder and file names use lower case with dots, for example course.controller.ts and create-product.dto.ts.
- One feature folder per resource, with a module, controller, service, and optional dto and entities folders.
- The port comes from the PORT environment variable, with 3000 as the default (Tasks 1 to 4). The faculty project always uses 3000 (see [11-risks-and-technical-debt.md](11-risks-and-technical-debt.md)).
- Tests are named *.spec.ts (unit) and *.e2e-spec.ts (end to end).

## Conventions that are inferred

- Lab folders hold copies of the same starter code, so each one can be read alone (inferred from the standalone rule and the duplicated files).

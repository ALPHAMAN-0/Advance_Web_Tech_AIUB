# Requirements traceability matrix

Last reviewed: 2026-12-05

## Where the requirements come from

- The four lab sheets (PDF) in `Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Mid_Term/Lab_Task_PDFS/Task 4.pdf`. These give the functional requirements of Tasks 1 to 4.
- The README files of the lab projects. They describe the same routes and rules.
- `Inferred from code` for the faculty project. It has no sheet, so its requirements come from its source files.

## Status legend

| Status | Meaning |
|--------|---------|
| Implemented | The code does what the requirement says, as far as static reading shows |
| Partial | Some of the requirement is in the code, or the code does not fully meet it |
| Not implemented | Described in a source but missing from the code |
| Unverified | Cannot be tested from static reading alone |

Verification shows the test files that check the requirement. `None (no automated test)` means no test file checks it.

## Functional requirements

| ID | Requirement | Source | Design (arc42 / ADR) | Implementation | Verification | Status |
|----|-------------|--------|----------------------|----------------|--------------|--------|
| FR-01 | Course routes GET /course, GET /course/:id, POST /course, PUT /course/:id, PATCH /course/:id and DELETE /course/:id each return a string from the service | `Mid_Term/Lab_Task_PDFS/Task 1.pdf` | [§4](../architecture/04-solution-strategy.md), [§5](../architecture/05-building-block-view.md) | `Mid_Term/Task_1/src/course/course.controller.ts`, `Mid_Term/Task_1/src/course/course.service.ts` | `Mid_Term/Task_1/test/app.e2e-spec.ts`, `Mid_Term/Task_1/src/course/course.controller.spec.ts`, `Mid_Term/Task_1/src/course/course.service.spec.ts` | Implemented |
| FR-02 | The root route GET / returns "Hello World!", so the app can be checked at localhost:3000 | `Mid_Term/Lab_Task_PDFS/Task 1.pdf` | [§5](../architecture/05-building-block-view.md) | `Mid_Term/Task_1/src/app.controller.ts`, `Mid_Term/Task_1/src/app.service.ts` | `Mid_Term/Task_1/src/app.controller.spec.ts`, `Mid_Term/Task_1/test/app.e2e-spec.ts` | Implemented |
| FR-03 | A global ValidationPipe runs with whitelist, forbidNonWhitelisted and transform turned on | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§8](../architecture/08-crosscutting-concepts.md), [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) | `Mid_Term/Task_2/src/main.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| FR-04 | The create course DTO requires name, code and instructor as non-empty strings, requires credits as a number from 1 to 6, and makes description optional | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§8](../architecture/08-crosscutting-concepts.md), [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) | `Mid_Term/Task_2/src/course/dto/create-course.dto.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| FR-05 | The update course DTO is PartialType of the create DTO. Every field is optional, and a sent field keeps its rules | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) | `Mid_Term/Task_2/src/course/dto/update-course.dto.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| FR-06 | Course service methods return structured objects with message and data fields, not plain strings | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§5](../architecture/05-building-block-view.md), [§8](../architecture/08-crosscutting-concepts.md) | `Mid_Term/Task_2/src/course/course.service.ts` | `Mid_Term/Task_2/src/course/course.service.spec.ts`, `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| FR-07 | POST /course/:id/upload accepts only .jpg, .jpeg, .png and .pdf files and rejects other types with 400 | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§6](../architecture/06-runtime-view.md), [§8](../architecture/08-crosscutting-concepts.md) | `Mid_Term/Task_2/src/course/course.controller.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| FR-08 | Uploaded files over 2 MB are rejected (the e2e test expects 413 with "File too large") | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§6](../architecture/06-runtime-view.md), [§10](../architecture/10-quality-requirements.md) | `Mid_Term/Task_2/src/course/course.controller.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| FR-09 | Uploaded files are saved with a timestamp prefix, and the response gives courseId, filename and path | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§8](../architecture/08-crosscutting-concepts.md), [§11](../architecture/11-risks-and-technical-debt.md) | `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_2/src/course/course.service.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts`, `Mid_Term/Task_2/src/course/course.service.spec.ts` | Implemented |
| FR-10 | Intra-module DI: CourseController uses CourseService in the same module. Routes GET /course, GET /course/:id and POST /course, where POST takes name and code | `Mid_Term/Lab_Task_PDFS/Task 3.pdf` | [§5](../architecture/05-building-block-view.md), [§8](../architecture/08-crosscutting-concepts.md) | `Mid_Term/Task_3/src/course/course.controller.ts`, `Mid_Term/Task_3/src/course/course.service.ts`, `Mid_Term/Task_3/src/course/course.module.ts` | `Mid_Term/Task_3/test/app.e2e-spec.ts`, `Mid_Term/Task_3/src/course/course.controller.spec.ts` | Implemented |
| FR-11 | Inter-module DI: CourseModule exports CourseService, and EnrollmentModule imports CourseModule. Routes GET /enrollment and POST /enrollment | `Mid_Term/Lab_Task_PDFS/Task 3.pdf` | [§5](../architecture/05-building-block-view.md), [§6](../architecture/06-runtime-view.md) | `Mid_Term/Task_3/src/enrollment/enrollment.controller.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.service.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.module.ts`, `Mid_Term/Task_3/src/course/course.module.ts` | `Mid_Term/Task_3/test/app.e2e-spec.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.service.spec.ts` | Implemented |
| FR-12 | Enrollment verifies that the course exists before it enrolls the student | `Mid_Term/Lab_Task_PDFS/Task 3.pdf` | [§6](../architecture/06-runtime-view.md), [§11](../architecture/11-risks-and-technical-debt.md) | `Mid_Term/Task_3/src/enrollment/enrollment.service.ts`, `Mid_Term/Task_3/src/course/course.service.ts` | None (no automated test) | Partial |
| FR-13 | Circular DI: EnrollmentService and NotificationService depend on each other through forwardRef, and the app starts without a circular dependency error | `Mid_Term/Lab_Task_PDFS/Task 3.pdf` | [§8](../architecture/08-crosscutting-concepts.md), [ADR-0002](../adr/0002-use-nestjs-with-typescript-es-modules.md) | `Mid_Term/Task_3/src/enrollment/enrollment.service.ts`, `Mid_Term/Task_3/src/notification/notification.service.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.module.ts`, `Mid_Term/Task_3/src/notification/notification.module.ts` | `Mid_Term/Task_3/test/app.e2e-spec.ts` | Implemented |
| FR-14 | Notification routes POST /notification/send and POST /notification/check return the notification objects from the service | `Mid_Term/Lab_Task_PDFS/Task 3.pdf` | [§5](../architecture/05-building-block-view.md), [§6](../architecture/06-runtime-view.md) | `Mid_Term/Task_3/src/notification/notification.controller.ts`, `Mid_Term/Task_3/src/notification/notification.service.ts` | `Mid_Term/Task_3/test/app.e2e-spec.ts`, `Mid_Term/Task_3/src/notification/notification.controller.spec.ts` | Implemented |
| FR-15 | The Products entity has id, name, nullable description, price (decimal, 10 digits, 2 decimal places), stock (default 0), category, isActive (default true), createdAt and updatedAt | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§5](../architecture/05-building-block-view.md), [ADR-0004](../adr/0004-typeorm-with-postgresql.md) | `Mid_Term/Task_4/src/products/entities/products.entity.ts` | None (no automated test) | Implemented |
| FR-16 | POST /products creates a product. GET /products returns all products, newest first, with a count | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§6](../architecture/06-runtime-view.md), [ADR-0004](../adr/0004-typeorm-with-postgresql.md) | `Mid_Term/Task_4/src/products/products.controller.ts`, `Mid_Term/Task_4/src/products/products.service.ts` | `Mid_Term/Task_4/src/products/products.service.spec.ts`, `Mid_Term/Task_4/test/app.e2e-spec.ts` | Implemented |
| FR-17 | GET, PATCH, PUT and DELETE work on /products/:id. A missing id returns 404 with "Product with id X not found" | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§6](../architecture/06-runtime-view.md), [§10](../architecture/10-quality-requirements.md) | `Mid_Term/Task_4/src/products/products.controller.ts`, `Mid_Term/Task_4/src/products/products.service.ts` | `Mid_Term/Task_4/src/products/products.service.spec.ts`, `Mid_Term/Task_4/test/app.e2e-spec.ts` | Implemented |
| FR-18 | Product DTOs validate input. Name is a non-empty string, price is a positive number, stock is an optional integer of 0 or more, category is a non-empty string, isActive is an optional boolean. Unknown fields are rejected | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) | `Mid_Term/Task_4/src/products/dto/create-product.dto.ts`, `Mid_Term/Task_4/src/products/dto/update-product.dto.ts`, `Mid_Term/Task_4/src/products/dto/partial-update-product.dto.ts` | `Mid_Term/Task_4/test/app.e2e-spec.ts` | Implemented |
| FR-19 | GET /products/search?keyword= returns products whose name contains the keyword, ignoring case | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§4](../architecture/04-solution-strategy.md), [§8](../architecture/08-crosscutting-concepts.md) | `Mid_Term/Task_4/src/products/products.controller.ts`, `Mid_Term/Task_4/src/products/products.service.ts` | `Mid_Term/Task_4/test/app.e2e-spec.ts` (checks that the route is reached, not the match rule) | Implemented |
| FR-20 | GET /products/category/:cat returns only the products in that category | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§6](../architecture/06-runtime-view.md) | `Mid_Term/Task_4/src/products/products.controller.ts`, `Mid_Term/Task_4/src/products/products.service.ts` | None (no automated test) | Implemented |
| FR-21 | PATCH /products/:id/toggle flips isActive and saves the product | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§6](../architecture/06-runtime-view.md) | `Mid_Term/Task_4/src/products/products.controller.ts`, `Mid_Term/Task_4/src/products/products.service.ts` | `Mid_Term/Task_4/src/products/products.service.spec.ts` | Implemented |
| FR-22 | POST /faculties/create-faculty saves a faculty member and returns 201. A duplicate Id returns 409 | `Inferred from code` | [§6](../architecture/06-runtime-view.md), [§8](../architecture/08-crosscutting-concepts.md) | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.controller.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.service.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/entities/faculty.entity.ts` | None (no automated test) | Implemented |
| FR-23 | The create faculty DTO requires Id, Name and expertise as non-empty strings, and requires noOfPublication as an integer of 0 or more | `Inferred from code` | [§8](../architecture/08-crosscutting-concepts.md), [ADR-0005](../adr/0005-global-validation-pipe-with-dto-classes.md) | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/dto/create-faculty.dto.ts` | None (no automated test) | Implemented |

## Non-functional requirements

| ID | Requirement | Source | Design (arc42 / ADR) | Implementation | Verification | Status |
|----|-------------|--------|----------------------|----------------|--------------|--------|
| NFR-01 | Layering: controllers handle HTTP only, services hold the logic, and modules group each feature | `Mid_Term/Lab_Task_PDFS/Task 1.pdf`, `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [§4](../architecture/04-solution-strategy.md), [§5](../architecture/05-building-block-view.md) | `Mid_Term/Task_1/src/course/course.module.ts`, `Mid_Term/Task_4/src/products/products.module.ts` | None (no automated test) | Implemented |
| NFR-02 | Each project has unit and end-to-end tests, run with npm test and npm run test:e2e. The Task_2 README says these cover every valid and invalid case in its sheet | `Mid_Term/Task_2/README.md` | [ADR-0006](../adr/0006-vitest-for-unit-and-e2e-tests.md), [§10](../architecture/10-quality-requirements.md) | `Mid_Term/Task_1/vitest.config.ts`, `Mid_Term/Task_1/vitest.config.e2e.ts`, `Mid_Term/Task_2/vitest.config.ts`, `Mid_Term/Task_3/vitest.config.e2e.ts`, `Mid_Term/Task_4/vitest.config.e2e.ts` | `Mid_Term/Task_1/test/app.e2e-spec.ts`, `Mid_Term/Task_2/test/app.e2e-spec.ts`, `Mid_Term/Task_3/test/app.e2e-spec.ts`, `Mid_Term/Task_4/test/app.e2e-spec.ts` | Partial |
| NFR-03 | A validation error returns one 400 response that lists every failing rule | `Mid_Term/Lab_Task_PDFS/Task 2.pdf` | [§8](../architecture/08-crosscutting-concepts.md), [§10](../architecture/10-quality-requirements.md) | `Mid_Term/Task_2/src/main.ts` | `Mid_Term/Task_2/test/app.e2e-spec.ts` | Implemented |
| NFR-04 | The HTTP port comes from the PORT environment variable, with 3000 as the default | `Inferred from code` | [§7](../architecture/07-deployment-view.md) | `Mid_Term/Task_1/src/main.ts`, `Mid_Term/Task_2/src/main.ts`, `Mid_Term/Task_3/src/main.ts`, `Mid_Term/Task_4/src/main.ts` | None (no automated test) | Partial |
| NFR-05 | Schema synchronisation is for development only, as the Task_4 sheet says | `Mid_Term/Lab_Task_PDFS/Task 4.pdf` | [ADR-0004](../adr/0004-typeorm-with-postgresql.md), [§11](../architecture/11-risks-and-technical-debt.md) | `Mid_Term/Task_4/src/app.module.ts` | None (no automated test) | Partial |
| NFR-06 | Setup uses Node.js 22 and NestJS 12 | `Mid_Term/Task_1/README.md` | [§2](../architecture/02-architecture-constraints.md) | `Mid_Term/Task_1/package.json` | None (no automated test) | Unverified |

## Coverage summary

- Requirements: 29 in total, 23 functional (FR) and 6 non-functional (NFR).
- With automated tests: 20 of 29 (18 FR and 2 NFR).
- Without automated tests: 9 of 29 (5 FR and 4 NFR).
- Status: 22 FR Implemented and 1 FR Partial (FR-12). Among NFR, 2 are Implemented, 3 are Partial (NFR-02, NFR-04, NFR-05) and 1 is Unverified (NFR-06).
- Not implemented: none. No requirement in the sources is missing from the code.

## Gaps

Requirements without an automated test:

- FR-12 (enrollment checks the course exists). No test covers a missing course, and the current lookup never reports one (inferred from the code).
- FR-15 (product columns). Only the service tests run against the entity.
- FR-20 (products by category).
- FR-22 and FR-23 (faculty create route and DTO). The faculty tests only check that the classes exist.
- NFR-01, NFR-04, NFR-05 and NFR-06.

Partial items:

- FR-12: the course lookup is called, but it always returns an object, so no existence check runs.
- NFR-02: the faculty project has only placeholder unit tests and a root route e2e test. Task_1 unit tests check only fixed strings.
- NFR-04: the faculty project always listens on 3000.
- NFR-05: synchronisation is on in every environment. No switch exists.

Documented features missing from the code: none found.

Weak checks (test exists but does not prove the rule):

- FR-19: the e2e test only checks that the search route returns 200. It does not check that matching is case-insensitive.
- FR-07: the .exe upload test checks only the 400 status, not the message.

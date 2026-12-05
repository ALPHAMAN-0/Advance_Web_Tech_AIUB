# 1. Introduction and goals

The repository holds the code for four NestJS lab tasks and one class task. Each project teaches
one area of NestJS. The purpose of each project is in the table below.

| Project | Title (from README or code) | Teaches |
|---------|-----------------------------|---------|
| Mid_Term/Task_1 | Lab Task 01: Course Management REST API | Modules, controllers, services, routing |
| Mid_Term/Task_2 | Lab Task 02: Course Management REST API | DTO validation, pipes, file upload |
| Mid_Term/Task_3 | Lab Task 03: Dependency Injection in NestJS | Intra-module, inter-module and circular DI |
| Mid_Term/Task_4 | Lab Task 04: Single Entity CRUD with TypeORM and PostgreSQL | Entities, repositories, CRUD, search and filters |
| Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system | faculty_management_system (no README title) | Module with a TypeORM entity and a create route |

## Requirements overview

- Course routes with string responses (Task 1), then structured JSON responses (Task 2 on).
- Global validation with class-validator DTOs and 400 responses that list every failing rule (Task 2, Task 4, faculty).
- Course material upload limited to `.jpg`, `.jpeg`, `.png` and `.pdf` files up to 2 MB (Task 2).
- Three kinds of dependency injection in one API: course, enrollment and notification (Task 3).
- Product inventory CRUD, with search by name, a category filter and an active toggle (Task 4).
- A faculty create route with a duplicate check that returns 409 (faculty project).

The full list of requirements, with their tests and status, is in the
[RTM](../05-rtm/README.md). The lab sheets are the source of most requirements. They are in
`Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Mid_Term/Lab_Task_PDFS/Task 4.pdf`. The faculty project has
no sheet, so its requirements are inferred from its code.

## Quality goals

The goals come from the lab sheets and the tests. The faculty project motivations are inferred.

| Priority | Quality goal (ISO 25010) | Motivation | Requirements |
|----------|--------------------------|------------|--------------|
| 1 | Functional suitability | Each route returns the response shape that the lab sheet asks for. The e2e tests check this. | [FR-01 to FR-23](../05-rtm/README.md#functional-requirements) |
| 2 | Security (input validation and upload checks) | Bad input gets a 400 response that lists every problem. Upload types and size are limited. The file-content check is missing (inferred). | NFR-03 ([RTM](../05-rtm/README.md#non-functional-requirements)), FR-03, FR-07, FR-08 |
| 3 | Maintainability | Layers (controller, service, module) and DTO reuse through PartialType. The copies of the course module are a known weakness (inferred). | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| 4 | Testability | Each project has unit tests and e2e tests, run with `npm test` and `npm run test:e2e`. Coverage is partial. | NFR-02 ([RTM](../05-rtm/README.md#non-functional-requirements)) |

## Stakeholders

| Role | Interest |
|------|----------|
| Developer (the student who builds the lab) | Completes each lab, runs it locally and pushes the code |
| Course instructor (inferred) | Grades each lab against its sheet |
| API Client (a browser, curl or Postman user) | Gets the documented responses from each route |
| Maintainer and future readers | Understand what each project shows, and why |

**Evidence:** `Mid_Term/Lab_Task_PDFS/Task 1.pdf`, `Mid_Term/Task_1/README.md`, `Mid_Term/Task_2/README.md`, `Mid_Term/Task_4/README.md`, `Mid_Term/Task_2/test/app.e2e-spec.ts`, `Mid_Term/Task_4/test/app.e2e-spec.ts`

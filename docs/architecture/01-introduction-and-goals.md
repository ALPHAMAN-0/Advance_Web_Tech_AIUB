# 1. Introduction and goals

## Purpose

The repository holds the code for four NestJS lab tasks and one class task. Each project
teaches one area of NestJS:

| Project | Title (from README or code) | Teaches |
|---------|-----------------------------|---------|
| Mid_Term/Task_1 | Lab Task 01: Course Management REST API | Modules, controllers, services, routing |
| Mid_Term/Task_2 | Lab Task 02: Course Management REST API | DTO validation, pipes, file upload |
| Mid_Term/Task_3 | Lab Task 03: Dependency Injection in NestJS | Intra-module, inter-module and circular DI |
| Mid_Term/Task_4 | Lab Task 04: Single Entity CRUD with TypeORM and PostgreSQL | Entities, repositories, CRUD, filters |
| Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system | faculty_management_system (no README title) | Module with TypeORM entity and create route |

## Key features

- Course routes with string responses (Task_1), then structured JSON responses (Task_2).
- Global validation with class-validator DTOs and clear 400 error messages (Task_2, Task_4, faculty).
- Course material upload limited to .jpg, .jpeg, .png and .pdf files up to 2 MB (Task_2).
- Three DI patterns in one API: course, enrollment and notification (Task_3).
- Product inventory CRUD with search by name, filter by category and active toggle (Task_4).
- Faculty create route with a duplicate check (faculty project).

## Requirements overview

The lab sheets set the requirements. The full list with tests and status is in
[../requirements/traceability-matrix.md](../requirements/traceability-matrix.md).
The lab sheets are in `Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Mid_Term/Lab_Task_PDFS/Task 4.pdf`.

## Quality goals

These goals come from the lab sheets and the tests (inferred for the faculty project).

1. Correct REST behaviour. Each route returns the response shape that the lab sheet asks for. The e2e tests check this.
2. Clear layering. Controllers only handle HTTP. Services hold the logic. Modules wire them together.
3. Input is validated. Bad input gets a 400 response that lists every problem.
4. Easy to run locally. Each project starts with npm install and npm run start:dev.
5. Each project has automated tests. Unit tests and e2e tests run with npm test and npm run test:e2e.

## Stakeholders

| Role | Interest |
|------|----------|
| Student (repository author) | Completes each lab and pushes the code |
| Course instructor (inferred) | Grades the lab against the sheets |
| Reviewers and future readers | Understand what each project shows |

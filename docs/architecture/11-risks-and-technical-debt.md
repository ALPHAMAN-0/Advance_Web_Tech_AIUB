# 11. Risks and technical debt

Each item was seen in the code, configuration or README files. Items marked (inferred) are
judgements from reading the code, not from a test run.

## Risks

| ID | Risk | Evidence | Suggested mitigation |
|----|------|----------|----------------------|
| R-01 | Database credentials are typed into the source code | The TypeORM setup in Mid_Term/Task_4/src/app.module.ts and in the faculty app.module.ts. The two docker-compose files set the same local password. The Task_4 README names the default password. The root ignore file lists only node_modules. | Read the host, user, password and database name from environment variables (for example with @nestjs/config). Keep placeholders in an example file. Ignore real env files in git. |
| R-02 | Schema sync runs in every environment | synchronize is true in Mid_Term/Task_4/src/app.module.ts and in the faculty app.module.ts. The Task_4 sheet says it is for development only. | Turn synchronize on only for development, with an environment flag. Use TypeORM migrations for other environments. |
| R-03 | Enrollment does not check that the course exists | Mid_Term/Task_3/src/enrollment/enrollment.service.ts calls getCourseById. That method always returns an object, so the check never fails. The sheet asks for an existence check. | Make the course lookup return a not-found result, and stop enrollment when it is missing. |
| R-04 | Task_3 request bodies are not validated | Mid_Term/Task_3/src/main.ts has no global ValidationPipe, and its routes read @Body fields directly with no DTO class. Missing fields reach the service as undefined. | Add the global pipe and DTO classes the way Task_2 and Task_4 do. |
| R-05 | Upload file name comes from the client (inferred) | Mid_Term/Task_2/src/course/course.controller.ts builds the stored name from file.originalname. A name with path segments could, in theory, point outside the uploads folder. No test covers this. | Use path basename on the original name, or store under a generated name (for example a UUID) with the checked extension. Add a test for a name with path segments. |
| R-06 | Uploads have no content check or access control (inferred) | The file filter reads the extension only. The upload route has no authentication. | Check the file signature (magic bytes). Add authentication before any real use. Serve uploads only through a controlled route. |
| R-07 | Tasks 1 to 3 store nothing | Services return fixed text or echo the input (see Mid_Term/Task_1/src/course/course.service.ts and Mid_Term/Task_2/src/course/course.service.ts). Their tests assert these fixed values. | When a lab needs real data, use the repository pattern from Task_4. Update the tests with it. |
| R-08 | Faculty tests cover almost nothing | The faculty service and controller specs only check that the class is defined. No test covers the create route or the duplicate check. | Add an e2e test for create, duplicate (409) and validation (400). |
| R-09 | Faculty DTO and entity use different field names (inferred) | Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/dto/create-faculty.dto.ts uses Id and Name. The entity uses id and name. | Decide one naming style for the API and map it in the service. Document the body fields. |
| R-10 | Faculty port is fixed | Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/main.ts listens on 3000 and does not read PORT. | Read process.env.PORT with 3000 as the default, as the other projects do. |
| R-11 | A dependency version is not pinned | The faculty package.json pins @nestjs/mapped-types to "*". | Use a range that matches the other projects. |
| R-12 | Editor launch file points at folders that do not exist | The root .vscode/launch.json names a Task_1 folder and a Test/test folder under the workspace root. The real path is Mid_Term/Task_1, and there is no Test folder. | Point the launch entries at the real folders, or remove the stale entries. |
| R-13 | Node.js version is not declared | The READMEs say Node.js 22. No package file declares an engines field. | Add an engines field to each package file, or pin the version in one shared place. |
| R-14 | Nothing runs lint, tests or builds automatically | No CI workflow exists in the repository. Each project has a lint script (oxlint). | Add a CI workflow that runs install, lint, unit tests and e2e tests for each project. |
| R-15 | The faculty project has no README of its own | Its README is the NestJS starter text. | Replace it with a short README that gives the purpose, the route and the setup steps. |

## Technical debt

- Copies, not shared code. Course files are copied between Task_1, Task_2 and Task_3 (inferred from the sheets, which ask for separate projects). A change must be made in each copy.
- No migrations, no seed data and no database health checks in the application code. The compose files have a health check for the database only.
- Mixed response styles. Task_1 returns strings. Later labs return objects. This is part of the lab progression, not a defect.

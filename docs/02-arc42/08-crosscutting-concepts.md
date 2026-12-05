# 8. Crosscutting concepts

This section describes the concepts that more than one project uses. Each concept lists the source
paths that show it.

## Dependency injection

- Services carry the `@Injectable()` decorator. Controllers and other services receive them through the constructor.
- Task 1 and Task 2 use one module per feature. Task 3 shows all three kinds: intra-module (CourseController uses CourseService), inter-module (CourseModule exports CourseService, and EnrollmentModule imports CourseModule) and circular (EnrollmentService and NotificationService depend on each other).
- The circular pair uses `forwardRef` in both modules and in both constructors. The Task 3 README says that ES modules otherwise fail with a "before initialization" error at start-up. The code keeps a type alias named `WrapperType` for the same reason.

**Evidence:** `Mid_Term/Task_3/src/enrollment/enrollment.service.ts`, `Mid_Term/Task_3/src/notification/notification.service.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.module.ts`, `Mid_Term/Task_3/src/notification/notification.module.ts`

## Validation

| Project | How input is checked |
|---------|----------------------|
| Task 1 | No validation. Routes accept any input and return strings. |
| Task 2 | Global ValidationPipe with `whitelist`, `forbidNonWhitelisted` and `transform`. DTOs use IsString, IsNotEmpty, IsNumber, Min and Max. |
| Task 3 | No global pipe. Body fields are read with `@Body` and are not validated (risk R-04). |
| Task 4 | Global ValidationPipe with the same three options. `ParseIntPipe` converts the id parameter. |
| Faculty API | Global ValidationPipe with the same three options. The DTO uses IsString, IsNotEmpty, IsInt and Min. |

Error messages come from class-validator and are listed in an array (for example "name should not be
empty" and "credits must not be greater than 6"). The e2e tests of Task 2 and Task 4 check these texts.

**Evidence:** `Mid_Term/Task_2/src/main.ts`, `Mid_Term/Task_4/src/main.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/main.ts`, `Mid_Term/Task_2/src/course/dto/create-course.dto.ts`, `Mid_Term/Task_2/test/app.e2e-spec.ts`

## Error handling

- Nest HTTP exceptions are used: `BadRequestException` (Task 2 upload and missing file), `NotFoundException` (Task 4) and `ConflictException` (faculty).
- The default Nest error body has the form `statusCode`, `message` and `error`.
- An upload over the 2 MB limit gives 413 with the message "File too large". The Task 2 e2e tests check this.
- No custom exception filter exists in any project.

**Evidence:** `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_2/src/course/course.service.ts`, `Mid_Term/Task_4/src/products/products.service.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.service.ts`

## Persistence

- Tasks 1 to 3 have no storage. Services return fixed text or echo the input. Creating a course does not save it.
- Task 4 and the faculty project use TypeORM entities. The Products entity uses `@PrimaryGeneratedColumn`, `@Column`, `@CreateDateColumn` and `@UpdateDateColumn`.
- The price column uses a transformer. PostgreSQL returns decimals as strings, so the transformer converts them to numbers on read.
- The Faculty entity uses the table name `faculties`. Its id column is a string of up to 50 characters.
- Schema creation: `autoLoadEntities` and `synchronize` are both on. The tables are created at start-up. This is for development only (risk R-02).
- Products list queries sort by `createdAt` in descending order. The search uses `ILike` for a case-insensitive partial match.
- The entity classes are shown in [C4 Level 4](../03-c4-model/04-code.md).

**Evidence:** `Mid_Term/Task_4/src/products/entities/products.entity.ts`, `Mid_Term/Task_4/src/products/products.service.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/entities/faculty.entity.ts`, `Mid_Term/Task_4/src/app.module.ts`

## Type conversion

- class-transformer's `Type` decorator converts numeric strings to numbers for `credits` (Task 2) and for `price` and `stock` (Task 4).
- Route parameters in Task 4 use `ParseIntPipe`, so a non-numeric id is rejected before the service runs.

**Evidence:** `Mid_Term/Task_2/src/course/dto/create-course.dto.ts`, `Mid_Term/Task_4/src/products/dto/create-product.dto.ts`, `Mid_Term/Task_4/src/products/products.controller.ts`

## Routing order

Task 4 declares the search and category routes before the route with an id parameter. Otherwise
Nest would read "search" as an id.

**Evidence:** `Mid_Term/Task_4/src/products/products.controller.ts`

## File handling (Task 2)

- Multer disk storage writes to a folder named `uploads`, relative to the working directory of the process. The folder is created at run time and is listed in `Mid_Term/Task_2/.gitignore`.
- The file name is the current timestamp in milliseconds, a dash, and the client's original file name (risk R-05).
- The extension check lower-cases the extension and allows `.jpg`, `.jpeg`, `.png` and `.pdf`. The check reads only the file name, not the content (risk R-06).
- The size limit is 2 MB per file.
- The decision is recorded in [ADR-0007](../04-adr/0007-store-uploads-on-local-disk-with-multer.md).

**Evidence:** `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_2/.gitignore`, `Mid_Term/Task_2/test/app.e2e-spec.ts`

## Authentication and authorisation

Not applicable: no authentication or authorisation code exists in any project.

## Logging and monitoring

Not applicable: no custom logger or monitoring code exists. Nest prints its default start-up messages to the console.

## Internationalisation

Not applicable: all messages are fixed English strings in the source code.

## Testing approach

- Unit tests use the Nest testing module and check services and controllers in isolation.
- E2E tests create the app with supertest and check status codes and bodies.
- Task 4 unit and e2e tests replace the repository with a mock object, so they need no database.
- The faculty project has only "should be defined" unit tests and one root route e2e test.
- The test runners and their config files are in [ADR-0006](../04-adr/0006-vitest-for-unit-and-e2e-tests.md).

**Evidence:** `Mid_Term/Task_4/src/products/products.service.spec.ts`, `Mid_Term/Task_2/test/app.e2e-spec.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.service.spec.ts`

## Module system

The projects are ES modules. Relative imports end in `.js`, which the ES module loader requires.
Path mapping for tests uses `vite-tsconfig-paths`.

**Evidence:** `Mid_Term/Task_1/src/main.ts`, `Mid_Term/Task_2/vitest.config.e2e.ts`

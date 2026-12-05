# 8. Crosscutting concepts

## Dependency injection

- Services carry the Injectable decorator. Controllers and other services receive them through the constructor.
- Task_1 and Task_2 use one module per feature. Task_3 shows the three DI types. Intra-module: CourseController uses CourseService. Inter-module: CourseModule exports CourseService and EnrollmentModule imports CourseModule. Circular: EnrollmentService and NotificationService depend on each other.
- The circular pair uses forwardRef in both modules and both constructors. The Task_3 README says that ES modules otherwise fail with a "before initialization" error at start-up. The code keeps a type alias named WrapperType for the same reason (the README explains this).

## Validation

| Project | How input is checked |
|---------|----------------------|
| Task_1 | No validation. Routes accept any input and return strings. |
| Task_2 | Global ValidationPipe with whitelist, forbidNonWhitelisted and transform. DTOs use IsString, IsNotEmpty, IsNumber, Min and Max. |
| Task_3 | No global pipe. Body fields are read with @Body and are not validated. |
| Task_4 | Global ValidationPipe with the same three options. ParseIntPipe converts the id parameter. |
| Faculty | Global ValidationPipe with the same three options. DTO uses IsString, IsNotEmpty, IsInt and Min. |

Error messages come from class-validator and are listed in an array (for example
"name should not be empty" and "credits must not be greater than 6"). The e2e tests assert these texts.

## Error handling

- Nest HTTP exceptions are used. BadRequestException (Task_2 upload), NotFoundException (Task_4) and ConflictException (faculty).
- The default Nest error body has the form statusCode, message and error.
- An upload over the 2 MB limit gives 413 with the message "File too large" (checked by the Task_2 e2e tests). This comes from multer through Nest.
- No custom exception filter exists in any project.

## Persistence

- Tasks 1 to 3 have no storage. Services return fixed text or echo the input. Creating a course does not save it.
- Task_4 and the faculty project use TypeORM entities. The Products entity uses @PrimaryGeneratedColumn, @Column, @CreateDateColumn and @UpdateDateColumn.
- The price column uses a transformer. PostgreSQL returns decimals as strings, so the transformer converts them to numbers on read.
- The Faculty entity uses the table name faculties and the id column is a string of up to 50 characters.
- Schema creation: autoLoadEntities and synchronize are both on. The tables are created at start-up. This is for development only.
- Products list queries sort by createdAt in descending order. The search uses ILike for a case-insensitive partial match.

## Type conversion

- class-transformer's Type decorator converts numeric strings to numbers for credits (Task_2), and for price and stock (Task_4).
- Route parameters in Task_4 use ParseIntPipe, so a non-numeric id is rejected before the service runs.

## Routing order

Task_4 declares the search and category routes before the route with an id parameter. Otherwise Nest would read "search" as an id.

## File handling (Task_2)

- Multer disk storage writes to a folder named uploads, relative to the working directory of the process. The folder is created at run time and is not in the repository.
- The file name is the current timestamp in milliseconds, a dash, and the client's original file name.
- The extension check lower-cases the extension and allows .jpg, .jpeg, .png and .pdf. The check only reads the file name, not the content.
- The size limit is 2 MB per file.

## Authentication and authorisation

Not applicable: no authentication or authorisation code exists in any project.

## Logging and monitoring

Not applicable: no custom logger or monitoring code exists. Nest prints its default start-up messages to the console.

## Internationalisation

Not applicable: all messages are fixed English strings in the source code.

## Testing approach

- Unit tests use the Nest testing module and check services and controllers in isolation.
- E2E tests create the app with supertest and check status codes and bodies.
- Task_4 unit and e2e tests replace the repository with a mock object, so they need no database.
- The faculty project has only "should be defined" unit tests and one root route e2e test.

## Module system

The projects are ES modules. Relative imports end in .js, which is required by the ES module loader. Path mapping for tests uses vite-tsconfig-paths.

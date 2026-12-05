# 12. Glossary

## Domain terms

| Term | Meaning in this repository |
|------|----------------------------|
| Course | A university course with a name, a code (for example CS101), an instructor and credits (Task_2) |
| Course material | A file (.jpg, .jpeg, .png or .pdf, up to 2 MB) uploaded for a course (Task_2) |
| Enrollment | A student joined to a course (Task_3) |
| Notification | A message sent to a student (Task_3). The code does not deliver it anywhere. |
| Product | An item in the inventory, with a price, stock, category and active flag (Task_4) |
| Faculty | A faculty member with an id, a name, an expertise area and a number of publications (faculty project) |
| Lab task | One numbered exercise from the course. Each has a sheet (PDF) and one project folder. |

## Technical terms

| Term | Meaning in this repository |
|------|----------------------------|
| NestJS | The Node.js framework used by every project |
| Module | A class with the Module decorator. It groups controllers and providers. |
| Controller | A class that maps HTTP routes to service calls. It holds no business logic. |
| Service | An injectable class that holds the logic and returns the response data |
| Provider | Any class that Nest can inject, usually a service |
| DI (dependency injection) | Nest creates the services and passes them to the constructors that need them |
| Intra-module DI | A controller uses a service in the same module (Task_3 Part A) |
| Inter-module DI | A service uses a service exported by another module (Task_3 Part B) |
| Circular DI | Two services depend on each other (Task_3 Part C) |
| forwardRef | A Nest helper that resolves a circular reference after both classes exist |
| DTO (data transfer object) | A class that gives the shape of a request body, with validation decorators |
| ValidationPipe | A Nest pipe that checks the request body against the DTO class |
| whitelist | ValidationPipe option that drops fields that are not in the DTO |
| forbidNonWhitelisted | ValidationPipe option that rejects unknown fields with a 400 error |
| transform | ValidationPipe option that converts types, for example a string to a number |
| PartialType | A helper that makes every field of a DTO optional and keeps its rules |
| ParseIntPipe | A Nest pipe that converts a route parameter to an integer |
| Entity | A class that maps to a database table (TypeORM) |
| Repository | The TypeORM object that reads and writes one entity |
| TypeORM | The object-relational mapper used in Task_4 and the faculty project |
| synchronize | TypeORM option that creates or changes tables from the entities at start-up. Development only. |
| ILike | A TypeORM operator for a case-insensitive match, used by the product search |
| Multer | The middleware that handles multipart file uploads |
| FileInterceptor | A Nest interceptor that runs Multer for one form field |
| Disk storage | Multer setting that writes uploaded files to a folder |
| ES module | A JavaScript module format (import and export). The projects use it. |
| Vitest | The test runner used by every project |
| Supertest | A library that sends HTTP requests to the app in e2e tests |
| E2E test | A test that starts the app and sends it real HTTP requests |
| Unit test | A test of one class, with its dependencies replaced by test doubles |
| ADR | Architecture Decision Record. A short file that records one decision. |
| arc42 | The template used for the architecture documents in the architecture folder |
| RTM | Requirements traceability matrix. The table that links requirements to design, code and tests. |
| Mermaid | A text format for diagrams, used in these docs |

# 12. Glossary

Terms are sorted alphabetically. Domain terms, technical terms and the acronyms used in these docs
are in one list.

| Term | Definition |
|------|------------|
| ADR | Architecture Decision Record. A short file that records one decision, its options and its reasons. See [§9](09-architecture-decisions.md). |
| arc42 | The template for the architecture documents in this folder. |
| Building block | A part of the system at one zoom level: here, a project or a module. See [§5](05-building-block-view.md). |
| C4 model | A set of diagram levels (context, container, component, code, deployment). See [../03-c4-model/README.md](../03-c4-model/README.md). |
| Circular DI | Two services depend on each other. Task 3 has one such pair. See `forwardRef`. |
| Component | A class or module inside one container, for example a controller or a service. |
| Container (C4) | A runnable or data-storing part of the system, for example an API or a database. Not the same as a Docker container. |
| Controller | A class that maps HTTP routes to service calls. It holds no business logic. |
| Course | A university course with a name, a code (for example CS101), an instructor and credits (Task 2). |
| Course material | A file (`.jpg`, `.jpeg`, `.png` or `.pdf`, up to 2 MB) uploaded for a course (Task 2). |
| Database (in this repo) | A PostgreSQL 17 container from a compose file. Product Database and Faculty Database are the two. |
| DI (dependency injection) | Nest creates the services and passes them to the classes that need them. |
| Disk storage | Multer setting that writes uploaded files to a folder. |
| DTO (data transfer object) | A class that gives the shape of a request body, with validation decorators. |
| E2E test | A test that starts the app and sends it real HTTP requests. |
| ES module | A JavaScript module format (`import` and `export`). The projects use it. |
| Entity | A class that maps to a database table (TypeORM). |
| Enrollment | A student joined to a course (Task 3). |
| Faculty | A faculty member with an id, a name, an expertise area and a number of publications (faculty project). |
| FileInterceptor | A Nest interceptor that runs Multer for one form field. |
| forbidNonWhitelisted | ValidationPipe option that rejects unknown fields with a 400 error. |
| forwardRef | A Nest helper that resolves a circular reference after both classes exist. |
| Functional suitability | The ISO 25010 quality that covers correct behaviour. See [§10](10-quality-requirements.md). |
| ILike | A TypeORM operator for a case-insensitive match. The product search uses it. |
| Inter-module DI | A service uses a service exported by another module (Task 3). |
| Intra-module DI | A controller uses a service in the same module (Task 3). |
| Lab task | One numbered exercise from the course. Each has a sheet (PDF) and one project folder. |
| MADR | Markdown Architectural Decision Records, the ADR format used in `docs/04-adr/`. See [https://adr.github.io/madr/](https://adr.github.io/madr/). |
| Mermaid | A text format for diagrams, used in these docs. |
| Module | A class with the `@Module` decorator. It groups controllers and providers. |
| Multer | The middleware that handles multipart file uploads. |
| NestJS | The Node.js framework that every project uses. |
| Notification | A message sent to a student (Task 3). The code does not deliver it anywhere. |
| ParseIntPipe | A Nest pipe that converts a route parameter to an integer. |
| PartialType | A helper that makes every field of a DTO optional and keeps its rules. |
| Product | An item in the inventory, with a price, stock, category and active flag (Task 4). |
| Provider | Any class that Nest can inject, usually a service. |
| Repository | The TypeORM object that reads and writes one entity. |
| RTM | Requirements traceability matrix. It links each requirement to its design, code and tests. See [../05-rtm/README.md](../05-rtm/README.md). |
| Service | An injectable class that holds the logic and returns the response data. |
| Supertest | A library that sends HTTP requests to the app in e2e tests. |
| synchronize | TypeORM option that creates or changes tables from the entities at start-up. For development only. |
| transform | ValidationPipe option that converts types, for example a string to a number. |
| TypeORM | The object-relational mapper used in Task 4 and the faculty project. |
| Unit test | A test of one class, with its dependencies replaced by test doubles. |
| Upload | A file sent in a multipart form to the Task 2 upload route. |
| ValidationPipe | A Nest pipe that checks the request body against the DTO class. |
| Vitest | The test runner used by every project. See [ADR-0006](../04-adr/0006-vitest-for-unit-and-e2e-tests.md). |
| whitelist | ValidationPipe option that drops fields that are not in the DTO. |

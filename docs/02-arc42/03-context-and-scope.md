# 3. Context and scope

This section says who uses the APIs, how they connect to the system, and where the system stops.
The system diagram is in [C4 Level 1: System Context](../03-c4-model/01-system-context.md).

## Business context

Each project is a learning exercise. A developer builds it to meet a lab sheet and pushes it to
GitHub. The APIs model simple university and shop domains:

- Courses (Task 1, Task 2 and Task 3)
- Course material, uploaded as files (Task 2)
- Student enrollments and notifications (Task 3)
- Products in an inventory (Task 4)
- Faculty members (faculty project)

No real users, customers or payments use these APIs. The sample requests in the READMEs use
placeholder names and data.

| Actor or partner | What it sends to the system | What it gets back |
|------------------|-----------------------------|-------------------|
| API Client | Course, enrollment, notification, product and faculty requests (JSON), and course material (multipart form) | JSON responses or string responses, and error responses with a status code |
| Developer | Source changes, and the commands `npm run start:dev`, `npm test` and `docker compose up -d` | The running API, test results, and the PostgreSQL containers |
| PostgreSQL (Task 4 and faculty only) | Rows for the products and faculties tables | Rows and query results |

## Technical context

| Interface | Protocol or format | Channel |
|-----------|--------------------|---------|
| REST routes | HTTP with JSON, or a multipart form for the upload route | Port from `PORT`, or 3000 |
| PostgreSQL | TCP, through the `pg` driver and TypeORM | Port 5432 on localhost (Task 4 and faculty only) |
| Local file storage | File system through Multer disk storage | The `./uploads` folder of the Task 2 project |

The database host and port are typed into the TypeORM configuration. Only the user, password and
database name are set in the compose files. See [§7](07-deployment-view.md).

## External systems not used

- No authentication provider, payment service, email service or message broker is used.
- No third-party HTTP API is called by the code.
- The faculty project README is the NestJS starter text. It mentions online services, but the code does not call them.

## Scope

**In scope:** the five project folders and their tests, the two docker-compose files, and the
`.vscode/launch.json` file at the root.

**Out of scope:** the lab sheets (PDF files, reference material), the root README (one diagram
only), and any deployment. No hosting, DNS or TLS setup exists in the repository.

**Evidence:** `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_4/src/app.module.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/README.md`, `README.md`, `.vscode/launch.json`

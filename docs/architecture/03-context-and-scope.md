# 3. Context and scope

## Business context

Each project is a learning exercise. A student builds it to meet a lab sheet and pushes it to
GitHub. The APIs model simple university and shop domains:

- Courses (Task_1, Task_2 and Task_3)
- Course materials, uploaded as files (Task_2)
- Student enrollments and notifications (Task_3)
- Products in an inventory (Task_4)
- Faculty members (faculty project)

No real users, customers or money flow through these APIs. No data leaves the local machine.

## Technical context

```mermaid
flowchart LR
    client["Client: browser, curl or Postman"] -->|"HTTP on port PORT or 3000"| api["NestJS project in one lab folder"]
    api -->|"TCP on port 5432 (Task_4 and faculty only)"| pg["PostgreSQL database"]
    api -->|"writes files to uploads folder (Task_2 only)"| disk["Local disk"]
```

## External interfaces

| Interface | Direction | Used by | Protocol |
|-----------|-----------|---------|----------|
| REST routes | in | Clients | HTTP with JSON, or multipart form for the upload route |
| PostgreSQL | out | Task_4 and faculty project | TCP, through the pg driver and TypeORM |
| Local file storage | out | Task_2 upload | File system through multer disk storage |

## External systems not used

- No authentication provider, payment service, email service or message broker is used.
- No third-party HTTP API is called by the code.
- The faculty project README is the NestJS starter text. It mentions online services (observability, hosting). That text is not code, and the project does not call those services.

## Scope

In scope: the five project folders listed in [../../README.md](../../README.md) and their tests.

Out of scope: the lab PDFs (they are reference material), the root README (one diagram only) and any deployment.

# C4 Level 2: Containers, Lab APIs

This diagram zooms into the Lab APIs box. It shows the five runnable NestJS APIs, the two
PostgreSQL databases that two of them use, and the local uploads folder. It is for technical
readers who want to know what runs and where data is kept.

```mermaid
flowchart TB
    client(["<b>API Client</b><br/>[Person]<br/>Sends HTTP requests"])
    subgraph boundary ["Lab APIs [Software System]"]
        t1["<b>Task 1 API</b><br/>[Container: NestJS 12 on Express]<br/>Course routes that return fixed strings"]
        t2["<b>Task 2 API</b><br/>[Container: NestJS 12 on Express]<br/>Course routes with DTO validation and file upload"]
        t3["<b>Task 3 API</b><br/>[Container: NestJS 12 on Express]<br/>Course, enrollment and notification routes showing dependency injection"]
        t4["<b>Task 4 Product API</b><br/>[Container: NestJS 12 on Express]<br/>Product inventory CRUD, search and toggle"]
        fac["<b>Faculty API</b><br/>[Container: NestJS 12 on Express]<br/>Faculty create route with a duplicate check"]
        pdb[("<b>Product Database</b><br/>[Container: PostgreSQL 17]<br/>Table products in product_inventory_db")]
        fdb[("<b>Faculty Database</b><br/>[Container: PostgreSQL 17]<br/>Table faculties in faculty_db")]
        up[("<b>Uploads Folder</b><br/>[Container: local file system]<br/>Stores uploaded course material")]
    end

    client -->|"Calls course routes using<br/>[HTTP]"| t1
    client -->|"Calls course routes and uploads files using<br/>[HTTP, multipart form]"| t2
    client -->|"Calls course, enrollment and notification routes using<br/>[HTTP, JSON]"| t3
    client -->|"Calls product routes using<br/>[HTTP, JSON]"| t4
    client -->|"Calls faculty route using<br/>[HTTP, JSON]"| fac
    t2 -->|"Writes uploaded files using<br/>[Multer disk storage]"| up
    t4 -->|"Reads and writes rows using<br/>[TypeORM over PostgreSQL TCP 5432]"| pdb
    fac -->|"Reads and writes rows using<br/>[TypeORM over PostgreSQL TCP 5432]"| fdb

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    class client c4person
    class t1,t2,t3,t4,fac,pdb,fdb,up c4container
    style boundary fill:none,stroke:#444444,stroke-dasharray:5 5
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| API Client | Person | HTTP client | Sends requests to every API |
| Task 1 API | Container | NestJS 12, Express adapter, Node.js 22 | Course routes that return fixed strings, and the root route |
| Task 2 API | Container | NestJS 12, class-validator, Multer | Course routes with a global ValidationPipe, DTOs and the upload route |
| Task 3 API | Container | NestJS 12, forwardRef | Three feature modules with intra-module, inter-module and circular dependency injection. Stores nothing. |
| Task 4 Product API | Container | NestJS 12, TypeORM 1, pg | Product CRUD with search, category filter and active toggle |
| Faculty API | Container | NestJS 12, TypeORM 1, pg | Creates faculty members, returns 409 for a duplicate id |
| Product Database | Container (data store) | PostgreSQL 17 (Alpine image) | Holds the products table |
| Faculty Database | Container (data store) | PostgreSQL 17 (Alpine image) | Holds the faculties table |
| Uploads Folder | Container (data store) | Local disk, folder `./uploads` | Holds uploaded files named with a timestamp prefix |

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| API Client | Task 1 API | Reads and changes course routes (answers are fixed strings) | HTTP |
| API Client | Task 2 API | Reads and changes course routes, uploads course material | HTTP, JSON or multipart form |
| API Client | Task 3 API | Reads courses, enrolls students, sends notifications | HTTP, JSON |
| API Client | Task 4 Product API | Creates, reads, changes and deletes products | HTTP, JSON |
| API Client | Faculty API | Creates a faculty member | HTTP, JSON |
| Task 2 API | Uploads Folder | Saves the uploaded file (the service does not write rows) | Multer disk storage |
| Task 4 Product API | Product Database | Reads and writes product rows. The schema is created at start-up. | TypeORM over PostgreSQL TCP 5432 |
| Faculty API | Faculty Database | Reads and writes faculty rows. The schema is created at start-up. | TypeORM over PostgreSQL TCP 5432 |

Task 1 and Task 3 have no database. Their services return fixed data or echo the input, so they
have no arrow to a data store.

**Evidence:** `Mid_Term/Task_1/src/app.module.ts`, `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_3/src/app.module.ts`, `Mid_Term/Task_4/src/app.module.ts`, `Mid_Term/Task_4/docker-compose.yml`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.module.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/docker-compose.yml`

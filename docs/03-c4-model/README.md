# C4 model

The C4 model shows the architecture as maps at different zoom levels: first the whole system,
then its containers, then the components inside one container. The pages in this folder are the
single source of the diagrams. The [arc42 pages](../02-arc42/README.md) link here instead of
copying them.

| Level | Page | Shows | Audience |
|-------|------|-------|----------|
| 1 | [01-system-context.md](01-system-context.md) | The lab API suite as one box, its users and external systems | Everyone |
| 2 | [02-container.md](02-container.md) | The five NestJS APIs, the two PostgreSQL databases and the uploads folder | Technical readers |
| 3 | [03-component.md](03-component.md) | The modules, controllers, services and repositories inside Task 2, Task 3, Task 4 and the Faculty API | Developers |
| 4 | [04-code.md](04-code.md) | The entity classes of the two databases | Developers |
| + | [05-deployment.md](05-deployment.md) | Where the containers run locally (no hosted deployment exists) | Developers |

## Legend

```mermaid
flowchart LR
    p(["<b>Person</b>"])
    s["<b>Software system</b><br/>this one"]
    c["<b>Container</b>"]
    k["<b>Component</b>"]
    x["<b>External system</b>"]
    d[("<b>Data store</b>")]
    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class p c4person
    class s c4system
    class c,d c4container
    class k c4component
    class x c4external
```

## Names used on every page

These names are used in the diagrams, in arc42, in the ADRs and in the RTM.

| Name | Kind | Meaning |
|------|------|---------|
| Developer | Person | Runs, tests and reads the lab projects |
| API Client | Person | Sends HTTP requests from a browser, curl or Postman |
| Lab APIs | Software system | The whole repository: five NestJS APIs and their data stores |
| Task 1 API | Container | Mid_Term/Task_1: course routes that return strings |
| Task 2 API | Container | Mid_Term/Task_2: course routes with validation and file upload |
| Task 3 API | Container | Mid_Term/Task_3: course, enrollment and notification modules (dependency injection) |
| Task 4 Product API | Container | Mid_Term/Task_4: product inventory with TypeORM |
| Faculty API | Container | Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system: faculty create route |
| Product Database | Container | PostgreSQL 17 from the Task 4 compose file, database product_inventory_db |
| Faculty Database | Container | PostgreSQL 17 from the faculty compose file, database faculty_db |
| Uploads Folder | Container | The local folder `uploads`, where Task 2 stores uploaded files |

Every page below uses the same names. The Task 2 to Task 4 and Faculty API component names
match the class names in the source code.

## Notation rules

1. Every element shows its name, its type in brackets, its technology and a one-line
   responsibility.
2. Every arrow has a label that is a verb phrase and the protocol.
3. Every diagram has a heading that gives its level and scope.
4. A diagram has at most about 20 elements. Larger areas are split across pages.
5. Only what the code or configuration shows is drawn. Behaviour the code does not implement is
   not drawn.

# 5. Building block view

## Level 1: the repository

The repository is a collection of standalone projects. Each project is a building block.
There is no shared package and no workspace file.

```mermaid
flowchart TB
    repo["Advance_Web_Tech_AIUB repository"]
    repo --> t1["Task_1: course routes with strings"]
    repo --> t2["Task_2: validation and upload"]
    repo --> t3["Task_3: dependency injection"]
    repo --> t4["Task_4: products with TypeORM"]
    repo --> fac["Faculty management system"]
    repo --> pdf["Lab sheets as PDF files"]
    repo --> vs["Root VS Code launch file"]
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| Task_1 | Course routes that return strings from the service | Mid_Term/Task_1 |
| Task_2 | Course routes with DTO validation and material upload | Mid_Term/Task_2 |
| Task_3 | University API showing three DI types | Mid_Term/Task_3 |
| Task_4 | Product inventory with PostgreSQL | Mid_Term/Task_4 |
| Faculty project | Faculty create route with PostgreSQL | Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system |
| Lab sheets | Requirements, not code | Mid_Term/Lab_Task_PDFS |

## Level 2: inside each project

### Task_1 (Mid_Term/Task_1)

```mermaid
flowchart LR
    main["main.ts: bootstrap on PORT or 3000"] --> appmod["AppModule"]
    appmod --> appctrl["AppController GET root"]
    appctrl --> appsvc["AppService"]
    appmod --> coursemod["CourseModule"]
    coursemod --> coursectrl["CourseController /course routes"]
    coursectrl --> coursesvc["CourseService returns strings"]
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| AppModule | Root module, imports CourseModule | Mid_Term/Task_1/src/app.module.ts |
| AppController and AppService | Root route that returns "Hello World!" | Mid_Term/Task_1/src/app.controller.ts, Mid_Term/Task_1/src/app.service.ts |
| CourseModule | Groups course controller and service | Mid_Term/Task_1/src/course/course.module.ts |
| CourseController | Maps six course routes to service calls | Mid_Term/Task_1/src/course/course.controller.ts |
| CourseService | Returns the string for each route | Mid_Term/Task_1/src/course/course.service.ts |

### Task_2 (Mid_Term/Task_2)

```mermaid
flowchart LR
    main2["main.ts: global ValidationPipe"] --> appmod2["AppModule"]
    appmod2 --> coursemod2["CourseModule"]
    coursemod2 --> ctrl2["CourseController"]
    ctrl2 --> svc2["CourseService returns objects"]
    ctrl2 --> dtoc["CreateCourseDto"]
    ctrl2 --> dtou["UpdateCourseDto from PartialType"]
    ctrl2 --> upl["FileInterceptor with multer disk storage"]
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| main | Enables the global ValidationPipe | Mid_Term/Task_2/src/main.ts |
| CourseController | Routes, body binding and the upload route with file filter and 2 MB limit | Mid_Term/Task_2/src/course/course.controller.ts |
| CourseService | Builds the JSON response objects | Mid_Term/Task_2/src/course/course.service.ts |
| CreateCourseDto | Validation rules for a course | Mid_Term/Task_2/src/course/dto/create-course.dto.ts |
| UpdateCourseDto | All fields of the create DTO, optional | Mid_Term/Task_2/src/course/dto/update-course.dto.ts |

### Task_3 (Mid_Term/Task_3)

Three modules. The course module exports its service. The enrollment and notification modules
depend on each other through forwardRef.

```mermaid
flowchart LR
    appm3["AppModule"] --> cm["CourseModule"]
    appm3 --> em["EnrollmentModule"]
    appm3 --> nm["NotificationModule"]
    em -->|"imports"| cm
    em -->|"imports forwardRef"| nm
    nm -->|"imports forwardRef"| em
    cm -.->|"exports CourseService"| em
    nm -.->|"exports NotificationService"| em
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| CourseModule | Course routes, exports CourseService | Mid_Term/Task_3/src/course/course.module.ts |
| CourseController and CourseService | Course routes, returns objects | Mid_Term/Task_3/src/course/course.controller.ts, Mid_Term/Task_3/src/course/course.service.ts |
| EnrollmentModule | Imports CourseModule and NotificationModule | Mid_Term/Task_3/src/enrollment/enrollment.module.ts |
| EnrollmentController and EnrollmentService | Enrollment routes, calls CourseService and NotificationService | Mid_Term/Task_3/src/enrollment/enrollment.controller.ts, Mid_Term/Task_3/src/enrollment/enrollment.service.ts |
| NotificationModule | Imports EnrollmentModule with forwardRef, exports NotificationService | Mid_Term/Task_3/src/notification/notification.module.ts |
| NotificationController and NotificationService | Notification routes, calls EnrollmentService | Mid_Term/Task_3/src/notification/notification.controller.ts, Mid_Term/Task_3/src/notification/notification.service.ts |

Task_3 has no global ValidationPipe. See [§11](11-risks-and-technical-debt.md).

### Task_4 (Mid_Term/Task_4)

```mermaid
flowchart LR
    main4["main.ts: global ValidationPipe"] --> appm4["AppModule with TypeOrmModule.forRoot"]
    appm4 --> pm["ProductsModule"]
    pm --> pctrl["ProductsController"]
    pctrl --> psvc["ProductsService"]
    psvc --> repo["Repository of Products"]
    repo --> pgdb["PostgreSQL products table"]
```

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| AppModule | Connects to PostgreSQL, loads entities | Mid_Term/Task_4/src/app.module.ts |
| ProductsModule | Registers the entity and the controller and service | Mid_Term/Task_4/src/products/products.module.ts |
| ProductsController | Routes for create, list, search, category, get, patch, put, delete and toggle | Mid_Term/Task_4/src/products/products.controller.ts |
| ProductsService | CRUD, search, category, toggle and 404 errors | Mid_Term/Task_4/src/products/products.service.ts |
| Products entity | Table definition with decimal price transformer | Mid_Term/Task_4/src/products/entities/products.entity.ts |
| DTOs | Create, full update (PUT) and partial update (PATCH) | Mid_Term/Task_4/src/products/dto/create-product.dto.ts, Mid_Term/Task_4/src/products/dto/update-product.dto.ts, Mid_Term/Task_4/src/products/dto/partial-update-product.dto.ts |

### Faculty project (Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system)

| Block | Responsibility | Source path |
|-------|----------------|-------------|
| AppModule | Connects to PostgreSQL, imports FacultiesModule | src/app.module.ts in the faculty project |
| AppController and AppService | Root route that returns "Hello World!" | src/app.controller.ts and src/app.service.ts in the faculty project |
| FacultiesModule | Registers the Faculty entity, controller and service | src/faculties/faculties.module.ts in the faculty project |
| FacultiesController | POST route create-faculty, returns 201 | src/faculties/faculties.controller.ts in the faculty project |
| FacultiesService | Duplicate check, then save | src/faculties/faculties.service.ts in the faculty project |
| Faculty entity | Table faculties with id, name, expertise, noOfPublication | src/faculties/entities/faculty.entity.ts in the faculty project |
| DTOs | Create and partial update | src/faculties/dto/create-faculty.dto.ts and src/faculties/dto/update-faculty.dto.ts in the faculty project |

The faculty paths above are relative to the faculty project. Full paths are in
[../requirements/traceability-matrix.md](../requirements/traceability-matrix.md).

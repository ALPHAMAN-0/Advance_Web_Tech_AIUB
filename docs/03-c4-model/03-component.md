# C4 Level 3: Components, Lab APIs

This diagram zooms into four containers that have real internal structure: Task 2 API, Task 3
API, Task 4 Product API and Faculty API. Task 1 API has one module, one controller and one
service, which [arc42 §5](../02-arc42/05-building-block-view.md) describes in text. It is for
developers who change the code.

No other component diagram is drawn: Product Database and Faculty Database hold tables only
(see [04-code.md](04-code.md)), and Uploads Folder is a folder.

## Task 2 API

Each feature module holds one controller and one service. The upload route adds a file
interceptor. The global ValidationPipe is set in `main.ts`, not in a module.

```mermaid
flowchart TB
    client(["<b>API Client</b><br/>[Person]"])
    subgraph t2 ["Task 2 API [Container: NestJS 12]"]
        pipe["<b>Global ValidationPipe</b><br/>[Component: Nest pipe]<br/>Checks bodies with whitelist, forbidNonWhitelisted and transform"]
        cmod["<b>CourseModule</b><br/>[Component: Nest module]<br/>Groups the course feature"]
        ctrl["<b>CourseController</b><br/>[Component: Nest controller]<br/>Maps /course routes and the upload route"]
        svc["<b>CourseService</b><br/>[Component: Nest service]<br/>Builds the response objects, rejects a missing file"]
        dto["<b>CreateCourseDto and UpdateCourseDto</b><br/>[Component: DTO classes]<br/>Field rules; the update DTO is PartialType of the create DTO"]
        mul["<b>Upload Interceptor</b><br/>[Component: FileInterceptor with Multer]<br/>Filters by extension, limits size to 2 MB, names files with a timestamp"]
    end
    up[("<b>Uploads Folder</b><br/>[Container: local file system]")]

    client -->|"Sends requests using<br/>[HTTP]"| pipe
    pipe -->|"Passes validated bodies to"| ctrl
    cmod -->|"Registers"| ctrl
    cmod -->|"Registers"| svc
    ctrl -->|"Delegates to"| svc
    ctrl -->|"Validates bodies with"| dto
    ctrl -->|"Runs before the upload handler"| mul
    mul -->|"Writes files using<br/>[Multer disk storage]"| up

    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    class client c4person
    class up c4container
    class pipe,cmod,ctrl,svc,dto,mul c4component
    style t2 fill:none,stroke:#444444,stroke-dasharray:5 5
```

| Element | Type | Technology | Responsibility | Source path |
|---------|------|------------|----------------|-------------|
| Global ValidationPipe | Component | Nest ValidationPipe | Rejects bad bodies before the controller runs | `Mid_Term/Task_2/src/main.ts` |
| CourseModule | Component | Nest module | Registers the controller and the service | `Mid_Term/Task_2/src/course/course.module.ts` |
| CourseController | Component | Nest controller | Routes for list, get, create, PUT, PATCH, delete and upload | `Mid_Term/Task_2/src/course/course.controller.ts` |
| CourseService | Component | TypeScript class | Returns the response objects. Throws 400 when no file is sent. | `Mid_Term/Task_2/src/course/course.service.ts` |
| CreateCourseDto, UpdateCourseDto | Component | class-validator, PartialType | Field rules for a course | `Mid_Term/Task_2/src/course/dto/create-course.dto.ts`, `Mid_Term/Task_2/src/course/dto/update-course.dto.ts` |
| Upload Interceptor | Component | FileInterceptor, Multer | Extension filter, 2 MB limit, timestamp file name | `Mid_Term/Task_2/src/course/course.controller.ts` |

## Task 3 API

Three feature modules show three kinds of dependency injection. CourseModule exports
CourseService. EnrollmentModule imports CourseModule. EnrollmentModule and NotificationModule
import each other through forwardRef.

```mermaid
flowchart TB
    client(["<b>API Client</b><br/>[Person]"])
    subgraph t3 ["Task 3 API [Container: NestJS 12]"]
        cm["<b>CourseModule</b><br/>[Component: Nest module]<br/>Exports CourseService"]
        cc["<b>CourseController</b><br/>[Component: Nest controller]<br/>GET and POST /course"]
        cs["<b>CourseService</b><br/>[Component: Nest service]<br/>Returns fixed course objects"]
        em["<b>EnrollmentModule</b><br/>[Component: Nest module]<br/>Imports CourseModule and NotificationModule"]
        ec["<b>EnrollmentController</b><br/>[Component: Nest controller]<br/>GET and POST /enrollment"]
        es["<b>EnrollmentService</b><br/>[Component: Nest service]<br/>Calls CourseService, then NotificationService"]
        nm["<b>NotificationModule</b><br/>[Component: Nest module]<br/>Exports NotificationService"]
        nc["<b>NotificationController</b><br/>[Component: Nest controller]<br/>POST /notification/send and /notification/check"]
        ns["<b>NotificationService</b><br/>[Component: Nest service]<br/>Builds notification objects; delivers nothing"]
    end

    client -->|"Calls course routes using<br/>[HTTP]"| cc
    client -->|"Enrolls students using<br/>[HTTP, JSON]"| ec
    client -->|"Sends notifications using<br/>[HTTP, JSON]"| nc
    cm -->|"Registers"| cc
    cm -->|"Registers"| cs
    cc -->|"Delegates to"| cs
    em -->|"Imports"| cm
    em -->|"Registers"| ec
    em -->|"Registers"| es
    ec -->|"Delegates to"| es
    es -->|"Reads course through"| cs
    es -->|"Sends notice through forwardRef"| ns
    nm -->|"Registers"| nc
    nm -->|"Registers"| ns
    nm -->|"Imports through forwardRef"| em
    nc -->|"Delegates to"| ns
    ns -->|"Reads enrollments through forwardRef"| es

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    class client c4person
    class cm,cc,cs,em,ec,es,nm,nc,ns c4component
    style t3 fill:none,stroke:#444444,stroke-dasharray:5 5
```

| Element | Type | Technology | Responsibility | Source path |
|---------|------|------------|----------------|-------------|
| CourseModule | Component | Nest module | Exports CourseService for inter-module injection | `Mid_Term/Task_3/src/course/course.module.ts` |
| CourseController, CourseService | Component | Nest controller and service | Course routes (intra-module injection) | `Mid_Term/Task_3/src/course/course.controller.ts`, `Mid_Term/Task_3/src/course/course.service.ts` |
| EnrollmentModule | Component | Nest module | Imports CourseModule and NotificationModule (forwardRef) | `Mid_Term/Task_3/src/enrollment/enrollment.module.ts` |
| EnrollmentController, EnrollmentService | Component | Nest controller and service | Enrollment routes. The service uses forwardRef for NotificationService. | `Mid_Term/Task_3/src/enrollment/enrollment.controller.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.service.ts` |
| NotificationModule | Component | Nest module | Imports EnrollmentModule (forwardRef) and exports NotificationService | `Mid_Term/Task_3/src/notification/notification.module.ts` |
| NotificationController, NotificationService | Component | Nest controller and service | Notification routes. The service uses forwardRef for EnrollmentService. | `Mid_Term/Task_3/src/notification/notification.controller.ts`, `Mid_Term/Task_3/src/notification/notification.service.ts` |

The circular pair (EnrollmentService and NotificationService) is the reason for
[ADR-0002](../04-adr/0002-use-nestjs-with-typescript-es-modules.md). Task 3 has no global
ValidationPipe, so its routes read body fields with `@Body` and no DTO class.

## Task 4 Product API

```mermaid
flowchart TB
    client(["<b>API Client</b><br/>[Person]"])
    subgraph t4 ["Task 4 Product API [Container: NestJS 12]"]
        app["<b>AppModule</b><br/>[Component: Nest module]<br/>Opens the PostgreSQL connection with autoLoadEntities and synchronize"]
        pm["<b>ProductsModule</b><br/>[Component: Nest module]<br/>Registers the entity, controller and service"]
        pc["<b>ProductsController</b><br/>[Component: Nest controller]<br/>Routes for create, list, search, category, get, PATCH, PUT, toggle and delete"]
        ps["<b>ProductsService</b><br/>[Component: Nest service]<br/>CRUD, search, category, toggle and 404 errors"]
        dtos["<b>Product DTOs</b><br/>[Component: DTO classes]<br/>CreateProductDto, UpdateProductDto, PartialUpdateProductDto"]
        ent["<b>Products entity</b><br/>[Component: TypeORM entity]<br/>Table products with a decimal price transformer"]
        repo["<b>Products repository</b><br/>[Component: TypeORM Repository]<br/>Reads and writes the entity"]
    end
    pdb[("<b>Product Database</b><br/>[Container: PostgreSQL 17]")]

    client -->|"Calls product routes using<br/>[HTTP, JSON]"| pc
    app -->|"Registers the connection for"| pm
    pm -->|"Registers"| pc
    pm -->|"Registers"| ps
    pc -->|"Delegates to"| ps
    pc -->|"Validates bodies with"| dtos
    ps -->|"Reads and writes through"| repo
    repo -->|"Maps rows with"| ent
    repo -->|"Reads and writes rows using<br/>[TypeORM over PostgreSQL TCP 5432]"| pdb

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    class client c4person
    class pdb c4container
    class app,pm,pc,ps,dtos,ent,repo c4component
    style t4 fill:none,stroke:#444444,stroke-dasharray:5 5
```

| Element | Type | Technology | Responsibility | Source path |
|---------|------|------------|----------------|-------------|
| AppModule | Component | Nest module, TypeOrmModule.forRoot | Connects to the database. Connection values are typed into the file (see [arc42 §7](../02-arc42/07-deployment-view.md)). | `Mid_Term/Task_4/src/app.module.ts` |
| ProductsModule | Component | Nest module | Registers the entity, controller and service | `Mid_Term/Task_4/src/products/products.module.ts` |
| ProductsController | Component | Nest controller | Routes. Search and category routes come before the id routes. ParseIntPipe checks the id. | `Mid_Term/Task_4/src/products/products.controller.ts` |
| ProductsService | Component | Nest service | CRUD, search (ILike), category, toggle and NotFoundException | `Mid_Term/Task_4/src/products/products.service.ts` |
| Product DTOs | Component | class-validator, class-transformer | Rules for create, PUT (full replacement) and PATCH (partial update) | `Mid_Term/Task_4/src/products/dto/create-product.dto.ts`, `Mid_Term/Task_4/src/products/dto/update-product.dto.ts`, `Mid_Term/Task_4/src/products/dto/partial-update-product.dto.ts` |
| Products entity | Component | TypeORM entity | Table definition, see [04-code.md](04-code.md) | `Mid_Term/Task_4/src/products/entities/products.entity.ts` |
| Products repository | Component | TypeORM Repository | Database access. Unit tests replace it with a mock. | `Mid_Term/Task_4/src/products/products.service.ts` |

## Faculty API

The Faculty API has one route. Its service checks for an existing id before it saves.

```mermaid
flowchart TB
    client(["<b>API Client</b><br/>[Person]"])
    subgraph fac ["Faculty API [Container: NestJS 12]"]
        fapp["<b>AppModule</b><br/>[Component: Nest module]<br/>Opens the PostgreSQL connection with synchronize"]
        fm["<b>FacultiesModule</b><br/>[Component: Nest module]<br/>Registers the entity, controller and service"]
        fc["<b>FacultiesController</b><br/>[Component: Nest controller]<br/>POST /faculties/create-faculty, returns 201"]
        fs["<b>FacultiesService</b><br/>[Component: Nest service]<br/>Duplicate check, then save"]
        fdto["<b>CreateFacultyDto</b><br/>[Component: DTO class]<br/>Id, Name and expertise as strings; noOfPublication as an integer of 0 or more"]
        fent["<b>Faculty entity</b><br/>[Component: TypeORM entity]<br/>Table faculties"]
    end
    fdb[("<b>Faculty Database</b><br/>[Container: PostgreSQL 17]")]

    client -->|"Creates a faculty member using<br/>[HTTP, JSON]"| fc
    fm -->|"Registers"| fc
    fm -->|"Registers"| fs
    fapp -->|"Imports"| fm
    fc -->|"Delegates to"| fs
    fc -->|"Validates the body with"| fdto
    fs -->|"Maps rows with"| fent
    fs -->|"Reads and writes rows using<br/>[TypeORM over PostgreSQL TCP 5432]"| fdb

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    class client c4person
    class fdb c4container
    class fapp,fm,fc,fs,fdto,fent c4component
    style fac fill:none,stroke:#444444,stroke-dasharray:5 5
```

| Element | Type | Technology | Responsibility | Source path |
|---------|------|------------|----------------|-------------|
| AppModule | Component | Nest module, TypeOrmModule.forRoot | Connects to the database. Connection values are typed into the file. | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.module.ts` |
| FacultiesModule | Component | Nest module | Registers the entity, controller and service | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.module.ts` |
| FacultiesController | Component | Nest controller | The create route, status 201 | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.controller.ts` |
| FacultiesService | Component | Nest service | Returns 409 for a duplicate id, else saves | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.service.ts` |
| CreateFacultyDto | Component | class-validator | Field rules for the create route. UpdateFacultyDto also exists, but no route uses it. | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/dto/create-faculty.dto.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/dto/update-faculty.dto.ts` |
| Faculty entity | Component | TypeORM entity | Table definition, see [04-code.md](04-code.md) | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/entities/faculty.entity.ts` |

**Evidence:** the source paths in each table. Each path was read in the repository at commit 15d7575.

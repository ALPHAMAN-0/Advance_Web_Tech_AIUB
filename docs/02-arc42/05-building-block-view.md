# 5. Building block view

This section shows the parts of the repository and the parts inside each API. The diagrams are in
[C4 Level 2](../03-c4-model/02-container.md) and [C4 Level 3](../03-c4-model/03-component.md).
The names here match those pages.

## Level 1: the repository

The repository is a collection of standalone projects. Each project is a building block. No
shared package or workspace file exists. See [C4 Level 2](../03-c4-model/02-container.md) for the
containers.

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Task 1 API | Course routes that return strings from the service, and the root route | `Mid_Term/Task_1` |
| Task 2 API | Course routes with DTO validation and course material upload | `Mid_Term/Task_2` |
| Task 3 API | University API that shows three kinds of dependency injection | `Mid_Term/Task_3` |
| Task 4 Product API | Product inventory CRUD with search, category and toggle, on PostgreSQL | `Mid_Term/Task_4` |
| Faculty API | Faculty create route on PostgreSQL | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system` |
| Lab sheets | Requirements, not code | `Mid_Term/Lab_Task_PDFS` |
| Launch file | Editor debug configuration at the root | `.vscode/launch.json` |

## Level 2: inside each API

### Task 1 API

One feature module, `CourseModule`, plus the root `AppModule`. The course service returns a fixed
string for each route. See [C4 Level 3](../03-c4-model/03-component.md) for the other APIs.

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| AppModule, AppController, AppService | Root module. The root route returns "Hello World!". | `Mid_Term/Task_1/src/app.module.ts`, `Mid_Term/Task_1/src/app.controller.ts`, `Mid_Term/Task_1/src/app.service.ts` |
| CourseModule | Groups the course controller and service | `Mid_Term/Task_1/src/course/course.module.ts` |
| CourseController | Maps the six course routes to service calls | `Mid_Term/Task_1/src/course/course.controller.ts` |
| CourseService | Returns the string for each route | `Mid_Term/Task_1/src/course/course.service.ts` |

### Task 2 API

The global ValidationPipe is set in `main.ts`. The upload route uses a file interceptor.

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| main | Enables the global ValidationPipe, port from PORT | `Mid_Term/Task_2/src/main.ts` |
| CourseController | Routes, body binding and the upload route with file filter and 2 MB limit | `Mid_Term/Task_2/src/course/course.controller.ts` |
| CourseService | Builds the JSON response objects. Throws 400 when no file is sent. | `Mid_Term/Task_2/src/course/course.service.ts` |
| CreateCourseDto | Validation rules for a course | `Mid_Term/Task_2/src/course/dto/create-course.dto.ts` |
| UpdateCourseDto | All fields of the create DTO, optional | `Mid_Term/Task_2/src/course/dto/update-course.dto.ts` |

### Task 3 API

Three modules. CourseModule exports its service. EnrollmentModule and NotificationModule import
each other through `forwardRef`. See [C4 Level 3, Task 3 API](../03-c4-model/03-component.md#task-3-api).

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| CourseModule, CourseController, CourseService | Course routes. Exports CourseService. | `Mid_Term/Task_3/src/course/course.module.ts`, `Mid_Term/Task_3/src/course/course.controller.ts`, `Mid_Term/Task_3/src/course/course.service.ts` |
| EnrollmentModule, EnrollmentController, EnrollmentService | Enrollment routes. Calls CourseService and NotificationService. | `Mid_Term/Task_3/src/enrollment/enrollment.module.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.controller.ts`, `Mid_Term/Task_3/src/enrollment/enrollment.service.ts` |
| NotificationModule, NotificationController, NotificationService | Notification routes. Calls EnrollmentService. | `Mid_Term/Task_3/src/notification/notification.module.ts`, `Mid_Term/Task_3/src/notification/notification.controller.ts`, `Mid_Term/Task_3/src/notification/notification.service.ts` |

Task 3 has no global ValidationPipe (risk R-04).

### Task 4 Product API

`AppModule` connects to PostgreSQL and loads the entities. `ProductsModule` registers the entity,
the controller and the service.

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| AppModule | Connects to PostgreSQL through TypeOrmModule.forRoot | `Mid_Term/Task_4/src/app.module.ts` |
| ProductsModule | Registers the entity, controller and service | `Mid_Term/Task_4/src/products/products.module.ts` |
| ProductsController | Routes for create, list, search, category, get, PATCH, PUT, toggle and delete | `Mid_Term/Task_4/src/products/products.controller.ts` |
| ProductsService | CRUD, search, category, toggle and 404 errors | `Mid_Term/Task_4/src/products/products.service.ts` |
| Products entity | Table definition, with a decimal price transformer | `Mid_Term/Task_4/src/products/entities/products.entity.ts` |
| DTOs | Create, full replacement (PUT) and partial update (PATCH) | `Mid_Term/Task_4/src/products/dto/create-product.dto.ts`, `Mid_Term/Task_4/src/products/dto/update-product.dto.ts`, `Mid_Term/Task_4/src/products/dto/partial-update-product.dto.ts` |

### Faculty API

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| AppModule, AppController, AppService | Connects to PostgreSQL. The root route returns "Hello World!". | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.module.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.controller.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.service.ts` |
| FacultiesModule | Registers the Faculty entity, controller and service | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.module.ts` |
| FacultiesController | The create route, which returns 201 | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.controller.ts` |
| FacultiesService | Duplicate check, then save | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.service.ts` |
| Faculty entity | Table `faculties` | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/entities/faculty.entity.ts` |
| DTOs | CreateFacultyDto is used. UpdateFacultyDto exists but no route uses it. | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/dto/create-faculty.dto.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/dto/update-faculty.dto.ts` |

**Evidence:** the source paths in each table, and `README.md` at the repository root.

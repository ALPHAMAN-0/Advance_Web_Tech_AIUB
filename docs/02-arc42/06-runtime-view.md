# 6. Runtime view

Four scenarios show the parts that matter most. Each follows the code. Scenarios 1 to 3 are also
checked by e2e tests. Scenario 4 has no e2e test: its service code is read, but no test covers it
(inferred from the test files). The participant names match [C4 Level 3](../03-c4-model/03-component.md).

## Scenario 1: upload course material (Task 2 API)

The file interceptor runs before the controller. It filters by extension and enforces the 2 MB
limit. The e2e tests check the 400 response for a `.exe` file and the 413 response for a file over
2 MB. The service returns 400 when no file arrives.

```mermaid
sequenceDiagram
    participant C as "API Client"
    participant I as "Upload Interceptor (Multer)"
    participant K as "CourseController"
    participant S as "CourseService"
    participant U as "Uploads Folder"
    C->>I: POST /course/5/upload with form field file
    alt extension not in jpg jpeg png pdf
        I-->>C: 400 Only .jpg, .jpeg, .png and .pdf files are allowed
    else file larger than 2 MB
        I-->>C: 413 File too large
    else allowed file
        I->>U: save as timestamp-originalname
        I->>K: request with file
        K->>S: uploadCourseMaterial with id and file
        alt no file present
            S-->>C: 400 File is required
        else file present
            S-->>C: 201 message, courseId, filename, path
        end
    end
```

Notable points:

- The extension check lower-cases the extension. It reads the file name only, not the content (risk R-06).
- The stored name is `Date.now()` plus `-` plus the client's file name (risk R-05).
- The 413 response has the message "File too large". It comes from Multer through Nest.

**Evidence:** `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_2/src/course/course.service.ts`, `Mid_Term/Task_2/test/app.e2e-spec.ts`

## Scenario 2: enroll a student across modules (Task 3 API)

The enrollment service uses the course service from another module. It also calls the
notification service, which is in a module that depends back on enrollment. The course lookup
does not check that the course exists (risk R-03).

```mermaid
sequenceDiagram
    participant C as "API Client"
    participant EC as "EnrollmentController"
    participant ES as "EnrollmentService"
    participant CS as "CourseService"
    participant NS as "NotificationService"
    C->>EC: POST /enrollment with studentName and courseId
    EC->>ES: enrollStudent studentName courseId
    ES->>CS: getCourseById courseId
    CS-->>ES: message Course fetched and id
    ES->>NS: sendNotification studentName and message
    NS-->>ES: message Notification sent successfully
    ES-->>EC: message Student enrolled successfully with course and notification
    EC-->>C: 201 JSON response
```

Notable points:

- The `getCourseById` method always returns an object, so the course is never reported as missing.
- `sendNotification` builds an object only. Nothing is delivered.
- The enrollment is not stored. `getEnrollments` returns an empty list.

**Evidence:** `Mid_Term/Task_3/src/enrollment/enrollment.service.ts`, `Mid_Term/Task_3/src/course/course.service.ts`, `Mid_Term/Task_3/src/notification/notification.service.ts`, `Mid_Term/Task_3/test/app.e2e-spec.ts`

## Scenario 3: get a missing product (Task 4 Product API)

The route parameter passes through `ParseIntPipe`. An unknown id raises `NotFoundException`.

```mermaid
sequenceDiagram
    participant C as "API Client"
    participant PC as "ProductsController"
    participant PS as "ProductsService"
    participant R as "Products repository"
    participant DB as "Product Database"
    C->>PC: GET /products/999
    PC->>PC: ParseIntPipe converts 999 to a number
    PC->>PS: findOne 999
    PS->>R: findOne where id 999
    R->>DB: select from products
    DB-->>R: no row
    R-->>PS: null
    PS-->>PC: NotFoundException Product with id 999 not found
    PC-->>C: 404 JSON error
```

The list, search and category routes follow the same controller, service and repository pattern.
The list route sorts by `createdAt` in descending order.

**Evidence:** `Mid_Term/Task_4/src/products/products.controller.ts`, `Mid_Term/Task_4/src/products/products.service.ts`, `Mid_Term/Task_4/src/products/products.service.spec.ts`

## Scenario 4: create a faculty member (Faculty API)

The create route checks for a duplicate id before it saves. The route returns 201 on success and
409 when the id exists. No e2e test covers this route (risk R-08).

```mermaid
sequenceDiagram
    participant C as "API Client"
    participant V as "ValidationPipe"
    participant FC as "FacultiesController"
    participant FS as "FacultiesService"
    participant R as "Faculty Database"
    C->>V: POST /faculties/create-faculty with Id Name expertise noOfPublication
    V->>FC: validated CreateFacultyDto
    FC->>FS: create dto
    FS->>R: existsBy id
    alt id already exists
        FS-->>C: 409 Faculty with Id already exists
    else id is new
        FS->>R: create then save
        FS-->>C: 201 saved faculty
    end
```

**Evidence:** `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.controller.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/faculties.service.ts`

## Not covered here

The root route and the Task 1 to Task 3 list routes return fixed data, so they have no scenario.

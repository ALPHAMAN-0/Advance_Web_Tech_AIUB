# 6. Runtime view

Four scenarios show the parts that matter most. Each one follows the code. Scenarios 1 to 3 are
also checked by e2e tests. Scenario 4 has no automated test (inferred from the code).

## Scenario 1: upload course material (Task_2)

The file interceptor runs before the controller. It filters by extension and enforces the
2 MB limit. The e2e tests check the 400 response for a .txt file and the 413 response for a file over 2 MB.

```mermaid
sequenceDiagram
    participant C as "Client"
    participant I as "FileInterceptor multer"
    participant K as "CourseController"
    participant S as "CourseService"
    C->>I: POST /course/5/upload with form field file
    alt extension not in jpg jpeg png pdf
        I-->>C: 400 Only .jpg, .jpeg, .png and .pdf files are allowed
    else file larger than 2 MB
        I-->>C: 413 File too large
    else allowed file
        I->>I: save to uploads folder as timestamp-originalname
        I->>K: request with file
        K->>S: uploadCourseMaterial with id and file
        alt no file present
            S-->>C: 400 File is required
        else file present
            S-->>C: 201 message, courseId, filename, path
        end
    end
```

## Scenario 2: enroll a student across modules (Task_3)

The enrollment service uses the course service from another module. It also calls the
notification service, which is in a module that depends back on enrollment.

```mermaid
sequenceDiagram
    participant C as "Client"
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

## Scenario 3: get a missing product (Task_4)

The route parameter passes through ParseIntPipe. An unknown id raises NotFoundException.

```mermaid
sequenceDiagram
    participant C as "Client"
    participant PC as "ProductsController"
    participant PS as "ProductsService"
    participant R as "Products repository"
    participant DB as "PostgreSQL"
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

## Scenario 4: create a faculty member (faculty project)

The create route checks for a duplicate id before it saves. The route returns 201 on success
and 409 when the id exists (inferred from the service code: no automated test covers this route).

```mermaid
sequenceDiagram
    participant C as "Client"
    participant V as "ValidationPipe"
    participant FC as "FacultiesController"
    participant FS as "FacultiesService"
    participant R as "Faculty repository"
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

## Not covered here

The root route and the Task_1 to Task_3 list routes return fixed data. The Task_4 list, search and
category routes follow the same controller to service to repository pattern as scenario 3, so they are
not shown as separate scenarios.

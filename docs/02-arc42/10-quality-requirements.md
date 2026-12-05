# 10. Quality requirements

This section names the quality characteristics that the projects are built for, and the test that
checks each one. The tests exist in the repository. This document does not record their results;
run `npm run test:e2e` in a project to see them.

## Quality tree

```mermaid
flowchart LR
    q["Quality"] --> corr["Functional suitability"]
    q --> val["Input validity"]
    q --> sec["Upload safety"]
    q --> data["Data integrity"]
    q --> maint["Maintainability"]
    q --> test["Testability"]
    q --> run["Ease of local run"]
    corr --> qs08["QS-08 missing product gives 404"]
    corr --> qs01["QS-01 credits limit"]
    val --> qs02["QS-02 every missing field listed"]
    val --> qs03["QS-03 unknown field rejected"]
    val --> qs07["QS-07 empty name rejected"]
    sec --> qs04["QS-04 wrong file type rejected"]
    sec --> qs05["QS-05 oversize file rejected"]
    data --> qs06["QS-06 PUT needs full body"]
    maint --> qs09["QS-09 update DTO follows create DTO"]
    test --> qs10["QS-10 Task 4 tests need no database"]
    run --> run1["npm install, then npm run start:dev"]
```

Performance, availability and scalability are not in the lab sheets. They are not stated as
requirements, so no scenarios are written for them. The scenarios below use "Target not defined"
where no measure exists.

## Quality scenarios

| ID | Quality | Scenario (source, stimulus, response) | Measure | Related requirement |
|----|---------|----------------------------------------|---------|---------------------|
| QS-01 | Input validity | Client sends a course with credits 10 to the Task 2 API. Response: 400 with "credits must not be greater than 6". | Test asserts the 400 status and the message | FR-04 ([RTM](../05-rtm/README.md#functional-requirements)) |
| QS-02 | Input validity | Client sends a course with an empty name and missing fields to the Task 2 API. Response: 400 that lists every missing field. | Test asserts the 400 status and the list | FR-04, NFR-03 |
| QS-03 | Input validity | Client sends a course with an unknown field to the Task 2 API. Response: 400 with "property room should not exist". | Test asserts the 400 status and the message | FR-03 |
| QS-04 | Upload safety | Client uploads `notes.txt` to the Task 2 upload route. Response: 400 with the allowed types message. | Test asserts the 400 status and the allowed-types message for `notes.txt`. The `.exe` test checks the status only. | FR-07 |
| QS-05 | Upload safety | Client uploads a file one byte over 2 MB to the Task 2 upload route. Response: 413 with "File too large". | Test asserts the 413 status and message | FR-08 |
| QS-06 | Data integrity | Client sends a PUT with only `price` to a product in the Task 4 API. Response: 400 that names `name` and `category`. | Test asserts the 400 status and the field names | FR-17, FR-18 |
| QS-07 | Data integrity | Client sends a PATCH with an empty name to a product in the Task 4 API. Response: 400 with "name should not be empty". | Test asserts the 400 status and the message | FR-18 |
| QS-08 | Functional suitability | Client deletes a product id that does not exist in the Task 4 API. Response: 404 with "Product with id X not found". | Unit test asserts the message | FR-17 |
| QS-09 | Maintainability | Developer adds a field to the create course DTO in Task 2. The update DTO gets the same field and rules, with no code copy. | Target not defined. The reuse comes from `PartialType` (inferred from the code). | NFR-01 |
| QS-10 | Testability | Developer runs the Task 4 tests with no database. | Unit and e2e tests replace the repository with a mock, so no database is needed (checked from the test code) | NFR-02 |

**Evidence:** `Mid_Term/Task_2/test/app.e2e-spec.ts`, `Mid_Term/Task_4/test/app.e2e-spec.ts`, `Mid_Term/Task_4/src/products/products.service.spec.ts`, `Mid_Term/Task_2/src/course/dto/update-course.dto.ts`

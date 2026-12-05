# 10. Quality requirements

## Quality tree

```mermaid
flowchart LR
    q["Quality"] --> corr["Correctness"]
    q --> val["Input validity"]
    q --> sec["Upload safety"]
    q --> maint["Maintainability"]
    q --> test["Testability"]
    q --> run["Ease of local run"]
    corr --> corr1["Responses match the lab sheets"]
    val --> val1["Bad input gets 400 with all messages"]
    sec --> sec1["Only allowed file types and sizes"]
    maint --> maint1["Layers and feature folders"]
    maint --> maint2["DTO reuse with PartialType"]
    test --> test1["Unit and e2e tests per project"]
    run --> run1["npm install then npm run start:dev"]
```

Performance, availability and scalability are not in the lab sheets. They are not stated as
requirements, so no scenarios are written for them.

## Quality scenarios

Each scenario names the test that asserts it. The tests exist in the repository. This document
does not record their results.

| ID | Quality | Stimulus | Expected response | Evidence |
|----|---------|----------|-------------------|----------|
| QS-01 | Input validity | POST to the course route with credits 10 (Task_2) | 400 with the message "credits must not be greater than 6" | Mid_Term/Task_2/test/app.e2e-spec.ts |
| QS-02 | Input validity | POST to the course route with an empty name and missing fields (Task_2) | 400 that lists every missing field | Mid_Term/Task_2/test/app.e2e-spec.ts |
| QS-03 | Input validity | POST to the course route with an unknown field (Task_2) | 400 with "property room should not exist" | Mid_Term/Task_2/test/app.e2e-spec.ts |
| QS-04 | Upload safety | Upload notes.txt to the upload route (Task_2) | 400 with the allowed types message | Mid_Term/Task_2/test/app.e2e-spec.ts |
| QS-05 | Upload safety | Upload a file one byte over 2 MB (Task_2) | 413 with "File too large" | Mid_Term/Task_2/test/app.e2e-spec.ts |
| QS-06 | Data integrity | PUT to a product with only price (Task_4) | 400 that names name and category | Mid_Term/Task_4/test/app.e2e-spec.ts |
| QS-07 | Data integrity | PATCH a product with an empty name (Task_4) | 400 with "name should not be empty" | Mid_Term/Task_4/test/app.e2e-spec.ts |
| QS-08 | Correctness | Delete a product id that does not exist (Task_4) | 404 with "Product with id X not found" | Mid_Term/Task_4/src/products/products.service.spec.ts |
| QS-09 | Maintainability | Add a field to the create course DTO (Task_2) | The update DTO gets the same field and rules, with no code copy | Mid_Term/Task_2/src/course/dto/update-course.dto.ts (inferred from PartialType) |
| QS-10 | Testability | Run the Task_4 tests with no database | Tests are written to run without a database, because the repository is mocked | Mid_Term/Task_4/src/products/products.service.spec.ts |

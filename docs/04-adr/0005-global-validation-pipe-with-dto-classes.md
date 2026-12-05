---
status: "accepted"
date: 2026-10-24
decision-makers: project maintainers
---

# Validate input with a global ValidationPipe and DTO classes

## Context and Problem Statement

The Task 2 sheet asks that all incoming data is validated and that failures return clear messages.
The Task 4 sheet repeats the rule. The sheets name class-validator and class-transformer, and they
ask for `PartialType` for update DTOs. How should request bodies be checked, so that every route
checks input the same way?

## Decision Drivers

* Failures must return clear messages that list every failing rule
* The update DTOs must follow the create rules without a copy
* The sheets name class-validator and class-transformer

## Considered Options

* DTO classes with class-validator decorators and a global ValidationPipe
* Checking fields by hand in each service
* A schema library such as Zod or Joi

## Decision Outcome

Chosen option: "DTO classes with class-validator decorators and a global ValidationPipe", because
the sheets ask for DTOs and decorators, and one pipe gives the same error format on every route.

### Consequences

* Good, because error bodies list every failing rule, and the e2e tests check these messages.
* Good, because update DTOs reuse the create rules through `PartialType`, so they do not drift apart.
* Bad, because the global pipe is set in `main.ts`, not in a module. The Task 2 and Task 4 e2e tests add the pipe again in their own setup.
* Bad, because Task 3 has no pipe, so its routes accept any body.
* Bad, because adding a field to a create DTO also adds it to the update DTO. This is intended, but it can surprise a reader.

### Confirmation

Task 2 and Task 4 `main.ts` call `app.useGlobalPipes(new ValidationPipe({ whitelist: true,
forbidNonWhitelisted: true, transform: true }))`. The faculty `main.ts` uses the same options. The
Task 2 and Task 4 e2e tests check the 400 messages. `Mid_Term/Task_2/src/course/dto/update-course.dto.ts`
and `Mid_Term/Task_4/src/products/dto/partial-update-product.dto.ts` show the `PartialType` reuse.

## Pros and Cons of the Options

### Checking fields by hand in each service

* Good, because no extra library is needed.
* Bad, because the same checks are repeated, and error formats vary between routes.
* Bad, because the sheets ask for DTOs and decorators.

### A schema library such as Zod or Joi

* Good, because the types can come from the schema, and the schema works outside Nest.
* Bad, because it is not part of Nest's pipe model, and no package file uses it.
* Neutral, because the repository does not say why it was not chosen (inferred).

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence:
`Mid_Term/Task_2/src/main.ts`, `Mid_Term/Task_4/src/main.ts`,
`Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/main.ts`,
`Mid_Term/Task_2/src/course/dto/create-course.dto.ts`, `Mid_Term/Task_2/package.json` (class-validator).
The first commit that added the Task 2 package file with class-validator is 1b4bd58 (2026-10-24).
The original reasoning was not recorded; points marked (inferred) are reconstructed.

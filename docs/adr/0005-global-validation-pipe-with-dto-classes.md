# ADR-0005: Validate input with a global ValidationPipe and DTO classes

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown; the date of the earliest evidence is not shown in the repository.

## Context
The Task_2 sheet asks that all incoming data is validated and that failures return clear messages. The
Task_4 sheet repeats the rule. The sheets name class-validator and class-transformer, and ask for
PartialType for update DTOs. The faculty project follows the same pattern. Task_3 does not use validation.

## Decision
We validate request bodies with DTO classes that use class-validator decorators. A global ValidationPipe
is set in main with whitelist, forbidNonWhitelisted and transform turned on. Partial update DTOs use
PartialType. The full-replacement DTO for PUT in Task_4 extends the create DTO.

## Alternatives Considered
### Alternative 1: Check fields by hand in each service
- **Pros**: No extra libraries.
- **Cons**: Repeated code. Error formats vary between routes.
- **Why not**: The sheets ask for DTOs and decorators (from the sheets).

### Alternative 2: A schema library such as Zod or Joi
- **Pros**: Types come from the schema. Works outside Nest.
- **Cons**: Not part of Nest's pipe model. Not in any package file.
- **Why not**: The sheets name class-validator. The repository does not say why not (inferred).

## Consequences
### Positive
- Error bodies list every failing rule. Tests check these messages.
- The update DTOs reuse the create rules, so they do not drift apart.

### Negative
- The global pipe is set in main, not in the module. The Task_2 and Task_4 e2e tests add the pipe again in their setup.
- Task_3 has no pipe, so its routes accept any body.

### Risks
- Adding a field to a DTO also adds it to the update DTO. This is intended, but it can surprise a reader.

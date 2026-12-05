# ADR-0002: Use NestJS with TypeScript ES modules

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown; the date of the earliest evidence is not shown in the repository.

## Context
The lab sheets ask for NestJS. They use the Nest CLI (nest new, nest g module) and the Module,
Controller and Service layers. Every project's package file lists NestJS 12 with the Express
platform adapter, TypeScript 6 and the "type": "module" setting. The imports end in .js. The
Task_3 README records that ES modules caused a circular import error that needed forwardRef.

## Decision
We use NestJS 12 with the Express platform adapter. The code is TypeScript, compiled as ES modules.

## Alternatives Considered
### Alternative 1: Plain Express with TypeScript
- **Pros**: Smaller API surface. Direct control of each route.
- **Cons**: No built-in dependency injection, module system or decorators for routes and validation.
- **Why not**: The sheets require the NestJS module, controller and service structure (inferred from the sheets).

### Alternative 2: NestJS with the Fastify adapter
- **Pros**: Fastify has a different HTTP engine that some teams prefer (inferred).
- **Cons**: Not in any package file. The request and response types would change.
- **Why not**: The repository uses the Express adapter everywhere (inferred). The reason is not written down.

## Consequences
### Positive
- Dependency injection, decorators and the testing module are the same in every lab.
- The lab sheets and the code use the same vocabulary.

### Negative
- ES modules need .js suffixes in relative imports.
- Circular imports need forwardRef and a type alias (Task_3).

### Risks
- Version ranges such as ^12.0.1 accept new minor releases. The lock files pin exact versions, so a fresh install may differ from a later one.

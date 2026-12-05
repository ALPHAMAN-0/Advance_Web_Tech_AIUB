# ADR-0004: Use TypeORM with PostgreSQL for persistence

**Date**: unknown
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown; the date of the earliest evidence is not shown in the repository.

## Context
The Task_4 sheet asks for an entity, a repository and PostgreSQL. It says that all database work goes
through TypeORM repositories, with no raw SQL. The faculty project uses the same stack. Tasks 1 to 3
need no database. The two docker-compose files run PostgreSQL 17 for local work.

## Decision
We use TypeORM with the PostgreSQL driver for persistence in Task_4 and the faculty project. Entities are
loaded automatically and the schema is synchronised at start-up for development.

## Alternatives Considered
### Alternative 1: Raw SQL with the pg driver
- **Pros**: Full control of each query.
- **Cons**: More code for each query. Easy to write unsafe SQL.
- **Why not**: The Task_4 sheet bans raw SQL.

### Alternative 2: Prisma
- **Pros**: Generated typed client and a migration tool.
- **Cons**: A separate schema file and code generation step.
- **Why not**: Not in any package file. The sheet names TypeORM (inferred).

### Alternative 3: No storage at all
- **Pros**: Nothing to set up. Used by Tasks 1 to 3, whose services return fixed or echoed data.
- **Cons**: Nothing is saved. Created records are not kept.
- **Why not**: The Task_4 sheet asks for persistence in PostgreSQL.

## Consequences
### Positive
- Entities and repositories follow the sheet. Tests can replace the repository with a mock.
- A docker-compose file gives the same database version on any machine.

### Negative
- Synchronize runs at every start-up. It is unsafe outside development.
- The connection details are typed into the app module, not read from the environment.

### Risks
- A change to an entity changes the table at start-up with no migration review. See risks R-01 and R-02 in [../architecture/11-risks-and-technical-debt.md](../architecture/11-risks-and-technical-debt.md).

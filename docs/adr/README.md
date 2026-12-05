# Architecture Decision Records

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | accepted | 2026-12-05 |
| [0002](0002-use-nestjs-with-typescript-es-modules.md) | Use NestJS with TypeScript ES modules | accepted | unknown |
| [0003](0003-one-standalone-project-per-lab.md) | Keep one standalone project per lab | accepted | unknown |
| [0004](0004-typeorm-with-postgresql.md) | Use TypeORM with PostgreSQL for persistence | accepted | unknown |
| [0005](0005-global-validation-pipe-with-dto-classes.md) | Validate input with a global ValidationPipe and DTO classes | accepted | unknown |
| [0006](0006-vitest-for-unit-and-e2e-tests.md) | Use Vitest for unit and end-to-end tests | accepted | unknown |

## Adding an ADR

1. Copy [template.md](template.md) to the next free number, for example 0007-short-kebab-title.md.
2. Fill in the sections. Keep it readable in about two minutes.
3. Add a row to this table.
4. Link the ADR from the arc42 section 9 table and from any section it affects.
5. Never edit an accepted ADR's decision. To change a decision, write a new ADR and mark the old one as superseded by the new number.

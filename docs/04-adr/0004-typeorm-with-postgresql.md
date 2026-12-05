---
status: "accepted"
date: 2026-11-04
decision-makers: project maintainers
---

# Use TypeORM with PostgreSQL for persistence

## Context and Problem Statement

The Task 4 sheet asks for an entity, a repository and PostgreSQL. It says that all database work
goes through TypeORM repositories, with no raw SQL. The faculty project uses the same stack. Tasks
1 to 3 need no database. The two docker-compose files run PostgreSQL 17 for local work. Which data
store and access layer should the projects that persist data use?

## Decision Drivers

* The Task 4 sheet bans raw SQL and names TypeORM
* A database that runs the same way on any machine
* Entities and repositories that tests can replace with mocks

## Considered Options

* TypeORM with the PostgreSQL driver
* Raw SQL with the `pg` driver
* Prisma
* No storage at all

## Decision Outcome

Chosen option: "TypeORM with the PostgreSQL driver", because the Task 4 sheet requires TypeORM
repositories and forbids raw SQL, and the faculty project already follows the same pattern.

### Consequences

* Good, because entities and repositories follow the sheet, and tests replace the repository with a mock.
* Good, because a docker-compose file gives the same PostgreSQL version on any machine.
* Bad, because the schema is synchronised at every start-up (`synchronize: true`), which is unsafe outside development. The Task 4 sheet says the same.
* Bad, because the connection values are typed into `app.module.ts` instead of being read from environment variables. See [arc42 §11](../02-arc42/11-risks-and-technical-debt.md), risk R-01.

### Confirmation

`Mid_Term/Task_4/src/app.module.ts` and the faculty `app.module.ts` both call `TypeOrmModule.forRoot`
with `autoLoadEntities` and `synchronize` set. The Task 4 services inject `Repository<Products>`
(`Mid_Term/Task_4/src/products/products.service.ts`). A change that adds raw SQL should fail code
review.

## Pros and Cons of the Options

### Raw SQL with the `pg` driver

* Good, because each query is fully under control.
* Bad, because it needs more code for each query, and it is easy to write unsafe SQL.
* Bad, because the Task 4 sheet bans raw SQL.

### Prisma

* Good, because it generates a typed client and has a migration tool.
* Bad, because it needs a separate schema file and a code generation step.
* Neutral, because no package file uses it, and the sheet names TypeORM (inferred).

### No storage at all

* Good, because nothing needs to be set up. Tasks 1 to 3 use this option.
* Bad, because created records are not kept, and the Task 4 sheet asks for PostgreSQL.

## More Information

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence:
`Mid_Term/Task_4/src/app.module.ts`, `Mid_Term/Task_4/package.json`,
`Mid_Term/Task_4/docker-compose.yml`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.module.ts`,
`Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/docker-compose.yml`. The
earliest evidence is the faculty project, first committed in 1e8b4c4 (2026-11-04). Task 4 followed
in 4033378 (2026-11-15). The original reasoning was not recorded; points marked (inferred) are
reconstructed.

The migration path for a non-development environment is not written down. Schema changes take
effect at start-up with no migration review (risk R-02 in arc42 §11).

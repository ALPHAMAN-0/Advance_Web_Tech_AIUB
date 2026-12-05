# Architecture Decision Records

This folder records the significant technical decisions of the Advance_Web_Tech_AIUB
repository in the [MADR](https://adr.github.io/madr/) format: one file per decision, numbered,
never deleted. Each record gives the context, the options that were considered, the decision and
its consequences.

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](0001-use-markdown-architectural-decision-records.md) | Use Markdown Architectural Decision Records | accepted | 2026-12-05 |
| [0002](0002-use-nestjs-with-typescript-es-modules.md) | Use NestJS 12 with TypeScript ES modules | accepted | 2026-10-08 |
| [0003](0003-one-standalone-project-per-lab.md) | Keep one standalone project per lab | accepted | 2026-10-08 |
| [0004](0004-typeorm-with-postgresql.md) | Use TypeORM with PostgreSQL for persistence | accepted | 2026-11-04 |
| [0005](0005-global-validation-pipe-with-dto-classes.md) | Validate input with a global ValidationPipe and DTO classes | accepted | 2026-10-24 |
| [0006](0006-vitest-for-unit-and-e2e-tests.md) | Use Vitest for unit and end-to-end tests | accepted | 2026-10-08 |
| [0007](0007-store-uploads-on-local-disk-with-multer.md) | Store uploaded course material on the local disk with Multer | accepted | 2026-10-24 |

The dates are the earliest git evidence for each decision. Records 0002 to 0006 were backfilled
from the code, and 0007 was written from the code. [template.md](template.md) is the blank MADR
template.

## Adding a decision

1. Copy [template.md](template.md) to the next free number, for example `0008-short-kebab-title.md`.
2. Fill it in with `status: "proposed"`. Put it in the same commit (or pull request) as the code change.
3. Set `status: "accepted"` when the code change lands, and add a row to this table and to
   [arc42 §9](../02-arc42/09-architecture-decisions.md).
4. To change an accepted decision, write a new ADR and set the old one's status to
   `superseded by ADR-NNNN`. Do not change the content of the old ADR.

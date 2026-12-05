# 9. Architecture decisions

Each significant decision is recorded as an ADR in the [ADR folder](../04-adr/README.md). An
accepted ADR is not rewritten. A changed decision gets a new ADR that supersedes the old one.

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](../04-adr/0001-use-markdown-architectural-decision-records.md) | Use Markdown Architectural Decision Records | accepted | 2026-12-05 |
| [0002](../04-adr/0002-use-nestjs-with-typescript-es-modules.md) | Use NestJS 12 with TypeScript ES modules | accepted | 2026-10-08 |
| [0003](../04-adr/0003-one-standalone-project-per-lab.md) | Keep one standalone project per lab | accepted | 2026-10-08 |
| [0004](../04-adr/0004-typeorm-with-postgresql.md) | Use TypeORM with PostgreSQL for persistence | accepted | 2026-11-04 |
| [0005](../04-adr/0005-global-validation-pipe-with-dto-classes.md) | Validate input with a global ValidationPipe and DTO classes | accepted | 2026-10-24 |
| [0006](../04-adr/0006-vitest-for-unit-and-e2e-tests.md) | Use Vitest for unit and end-to-end tests | accepted | 2026-10-08 |
| [0007](../04-adr/0007-store-uploads-on-local-disk-with-multer.md) | Store uploaded course material on the local disk with Multer | accepted | 2026-10-24 |

The dates are the earliest git evidence for each decision. ADR-0001 is dated 2026-12-05, the day
the first record was written. Its earlier version used the Nygard format.

**Evidence:** `docs/04-adr/README.md`, the front matter of each file in `docs/04-adr/`

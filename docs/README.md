# Advance_Web_Tech_AIUB: documentation

The repository holds five small NestJS 12 APIs written in TypeScript. They are course lab
exercises for a web technology course, not one deployed product. Each API uses PostgreSQL 17 through
TypeORM, or stores nothing, and teaches one part of NestJS.

## The five pillars

| # | Pillar | What it answers | Start here |
|---|--------|-----------------|------------|
| 1 | Docs as Code | How these docs are written, reviewed and kept current | [01-docs-as-code](01-docs-as-code/README.md) |
| 2 | arc42 | The whole architecture, in 12 standard sections | [02-arc42](02-arc42/README.md) |
| 3 | C4 model | Architecture diagrams: context, containers, components, code | [03-c4-model](03-c4-model/README.md) |
| 4 | ADR (MADR) | Why each significant technical decision was made | [04-adr](04-adr/README.md) |
| 5 | RTM | Requirement, design, code, test, and the gaps | [05-rtm](05-rtm/README.md) |

## Where to start

| You are | Read |
|---------|------|
| New to the project | [arc42 §1 Introduction](02-arc42/01-introduction-and-goals.md), then [C4 Level 1](03-c4-model/01-system-context.md) and [Level 2](03-c4-model/02-container.md) |
| About to change the code | [Docs as Code guide](01-docs-as-code/README.md) and [ADR index](04-adr/README.md) |
| Reviewing or testing | [Traceability matrix](05-rtm/README.md) |
| Running the projects | [arc42 §7 Deployment view](02-arc42/07-deployment-view.md) |

## Other documentation

These files are outside `docs/`, and were not written by this documentation run:

- `README.md` at the repository root: one Mermaid diagram.
- `Mid_Term/Task_1/README.md` to `Mid_Term/Task_4/README.md`: the setup and the curl examples of each lab.
- `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/README.md`: the NestJS starter text, not a project description.
- `Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Task 4.pdf`: the lab sheets, the source of most requirements.

## Status

| Generated | Commit | Scope |
|-----------|--------|-------|
| 2026-12-06 | `15d7575` | Whole repository. Migrated from the 2026-12-05 layout to the five pillars. |

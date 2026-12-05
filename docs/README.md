# Documentation

Last reviewed: 2026-12-05

This folder documents the Advance_Web_Tech_AIUB repository. The repository holds five
standalone NestJS projects. They are course lab exercises, not one deployed product.

## What is here

| Folder | Holds | Start here |
|--------|-------|------------|
| [architecture](architecture/README.md) | arc42 architecture documentation, one file per section (12 sections) | [architecture/README.md](architecture/README.md) |
| [adr](adr/README.md) | Architecture Decision Records, Nygard style | [adr/README.md](adr/README.md) |
| [requirements](requirements/traceability-matrix.md) | Requirements traceability matrix (RTM) | [requirements/traceability-matrix.md](requirements/traceability-matrix.md) |

The code lives in these project folders:

- Mid_Term/Task_1 (Lab Task 01, course routes that return strings)
- Mid_Term/Task_2 (Lab Task 02, validation, DTOs and file upload)
- Mid_Term/Task_3 (Lab Task 03, dependency injection)
- Mid_Term/Task_4 (Lab Task 04, TypeORM and PostgreSQL)
- Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system (class task, faculties API)

The lab sheets (PDF) are in `Mid_Term/Lab_Task_PDFS/Task 1.pdf` to `Mid_Term/Lab_Task_PDFS/Task 4.pdf`.

## Docs as code

These rules apply to every change in this repository.

- Docs live in the repository next to the code. They are Markdown files with Mermaid diagrams.
- A change to behaviour, structure or configuration updates the matching docs in the same pull request as the code.
- A new architectural decision gets a new ADR. Never rewrite an accepted ADR. Supersede it with a new ADR and mark the old one as superseded.
- Every new requirement gets a row in the RTM, with its design, implementation and verification links.
- Keep docs short and true. Mark anything inferred from code as (inferred). Write "Not applicable: reason" for empty sections.

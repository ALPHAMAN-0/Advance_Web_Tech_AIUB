---
status: "accepted"
date: 2026-12-05
decision-makers: project maintainers
---

# Use Markdown Architectural Decision Records

## Context and Problem Statement

Architectural decisions in this repository were not written down, so the reasons behind the
five NestJS projects are hard to recover. The framework, the database and the validation style
were chosen, but the lab sheets and the code do not say why. How should decisions be recorded so
they stay next to the code and are easy to review?

## Considered Options

* MADR (Markdown Architectural Decision Records) in `docs/04-adr/`
* Nygard-style ADRs (the format of the first record, written on 2026-12-05)
* A wiki page outside the repository
* No written records

## Decision Outcome

Chosen option: "MADR in `docs/04-adr/`", because it is plain Markdown in the repository, it is
reviewed with the code, and its structure records the options and trade-offs, not only the
result.

### Consequences

* Good, because every significant decision has a dated, reviewable record.
* Good, because a new reader can see why the projects are built the way they are.
* Bad, because each significant change needs a short extra document.

### Confirmation

A change that alters the architecture adds a new ADR in the same commit (or pull request) as the
code change. The [ADR index](README.md) lists every record, and [arc42 §9](../02-arc42/09-architecture-decisions.md)
links them.

## More Information

This record replaces `0001-record-architecture-decisions.md`, the first record. That file used
the Nygard format and was written on 2026-12-05. The number 0001 and the decision to keep records
in `docs/` are unchanged.

Backfilled on 2026-12-05 from the code and converted to MADR on 2026-12-06. Evidence:
`docs/README.md`, `docs/04-adr/README.md`, commit 15d7575 (the first commit with records). The
date is the day the record was first written, which is the earliest git evidence of this decision.

MADR: https://adr.github.io/madr/

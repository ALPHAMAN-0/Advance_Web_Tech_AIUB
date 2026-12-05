# ADR-0001: Record architecture decisions

**Date**: 2026-12-05
**Status**: accepted
**Deciders**: repository maintainers
**Backfilled**: yes, reconstructed from the code on 2026-12-05. The original decision date is unknown; the date above is the day these records were written.

## Context
The repository holds five NestJS projects. Several choices shape them, such as the framework, the
database and the validation style. The lab sheets and the code show what was chosen, but not why.
Without a record, a later change could undo a choice without anyone noticing. The projects are
small, so the record must stay short.

## Decision
We record architecture decisions as numbered Architecture Decision Records in the docs/adr folder.
We use the Nygard format from adr.github.io, with the sections shown in template.md.

## Alternatives Considered
### Alternative 1: Keep decisions in the README files only
- **Pros**: No extra files. The README is already read first.
- **Cons**: The READMEs describe usage, not reasons. Each project would repeat the same reasons.
- **Why not**: The reasons span several projects, so one place is clearer (inferred).

### Alternative 2: Use a wiki outside the repository
- **Pros**: Easy to edit in a browser.
- **Cons**: Not reviewed with code changes. Can drift away from the code.
- **Why not**: The team keeps docs in the repository as docs as code (inferred).

## Consequences
### Positive
- Each major choice has a short written reason that a reviewer can read.
- New decisions go through the same review as code.

### Negative
- Every decision needs a new file and an index row. This adds small overhead.

### Risks
- Dates for the backfilled ADRs are unknown, so the history is less exact than a live record.

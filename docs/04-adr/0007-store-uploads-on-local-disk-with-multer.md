---
status: "accepted"
date: 2026-10-24
decision-makers: project maintainers
---

# Store uploaded course material on the local disk with Multer

## Context and Problem Statement

The Task 2 sheet asks for an upload route for course material. The accepted types are `.jpg`,
`.jpeg`, `.png` and `.pdf`, and the limit is 2 MB per file. Where should the uploaded files be
kept, and which library should receive them? The decision matters for security, because the
upload route has no authentication.

## Decision Drivers

* The labs run on one developer machine with no external service
* The sheet fixes the file types and the size limit
* A reader can see where a file was saved

## Considered Options

* Multer disk storage into a local `uploads` folder, through `FileInterceptor`
* Multer memory storage (the file is held in memory and not kept)
* Object storage in a cloud bucket

## Decision Outcome

Chosen option: "Multer disk storage into a local `uploads` folder, through `FileInterceptor`",
because the labs need no external service, and the file is kept where the reader can see it. The
upload route uses `FileInterceptor('file')` with `diskStorage`, a file filter for the extension,
and a 2 MB limit.

### Consequences

* Good, because no external service or credential is needed to run the upload route.
* Good, because the e2e tests check the 400 response for a `.exe` file and the 413 response for a file over 2 MB.
* Bad, because the stored name is `Date.now()` plus the client's original file name, which is not sanitised. A name with path segments could point outside the folder (risk R-05 in arc42 §11).
* Bad, because the type check reads the extension only, not the file content (risk R-06).
* Bad, because the upload route has no authentication. The `uploads` folder is created at run time and is listed in `Mid_Term/Task_2/.gitignore`, so uploaded files are not committed.

### Confirmation

`Mid_Term/Task_2/src/course/course.controller.ts` sets `storage: diskStorage({ destination: './uploads', ... })`,
the extension list and `limits: { fileSize: 2 * 1024 * 1024 }`. `Mid_Term/Task_2/test/app.e2e-spec.ts`
checks the `.exe` rejection and the "File too large" message. No test checks a file name with path
segments.

## Pros and Cons of the Options

### Multer memory storage

* Good, because no file is written to disk.
* Bad, because the uploaded material is not kept, so the upload route has no stored result to return (inferred).

### Object storage in a cloud bucket

* Good, because files are kept outside the application server (inferred).
* Bad, because it needs an account, a credential and a network call. The labs have none of these (inferred).

## More Information

Written on 2026-12-06 from the code, as a new record for a decision that no earlier record covered.
Evidence: `Mid_Term/Task_2/src/course/course.controller.ts`, `Mid_Term/Task_2/src/course/course.service.ts`,
`Mid_Term/Task_2/package.json` (multer), `Mid_Term/Task_2/test/app.e2e-spec.ts`. The first commit
with the upload route is 1b4bd58 (2026-10-24), which is the date of the decision in the front matter.
The original reasoning was not recorded; points marked (inferred) are reconstructed.

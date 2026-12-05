# C4 Level 1: System context, Lab APIs

This diagram shows the Lab APIs as one box, the two kinds of people who use it and the fact that
it calls no external service. It is for everyone, including readers who have not seen the code.

```mermaid
flowchart TB
    dev(["<b>Developer</b><br/>[Person]<br/>Installs, runs and tests each lab project"])
    client(["<b>API Client</b><br/>[Person]<br/>Sends HTTP requests from a browser, curl or Postman"])
    system["<b>Lab APIs</b><br/>[Software System]<br/>Five small NestJS APIs that teach routing, validation, dependency injection and persistence"]

    dev -->|"Starts and tests each project using<br/>[npm scripts, Docker Compose]"| system
    client -->|"Calls REST routes using<br/>[HTTP, JSON or multipart form]"| system

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    class dev,client c4person
    class system c4system
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Developer | Person | Node.js 22, Docker | Runs the projects and the tests on a local machine |
| API Client | Person | HTTP client | Sends requests to the APIs. No login exists. |
| Lab APIs | Software system | NestJS 12, TypeScript | Five standalone APIs, described in [02-container.md](02-container.md) |

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Developer | Lab APIs | Installs dependencies, starts each project and runs its tests | npm scripts, Docker Compose |
| API Client | Lab APIs | Sends course, enrollment, notification, product and faculty requests | HTTP with JSON, or multipart form for the upload route |

## External systems

Not applicable: the code calls no third-party API, payment service, email service or message
broker (see [arc42 §3](../02-arc42/03-context-and-scope.md)). The projects read no
authentication provider. PostgreSQL is part of the system and is shown on
[02-container.md](02-container.md).

**Evidence:** `Mid_Term/Task_1/src/main.ts`, `Mid_Term/Task_2/src/main.ts`, `Mid_Term/Task_3/src/main.ts`, `Mid_Term/Task_4/src/main.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/main.ts`, `Mid_Term/Task_4/docker-compose.yml`

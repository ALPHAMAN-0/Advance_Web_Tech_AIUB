# Advance_WEB_TECH_AIUB

## Architecture / How it Works

```mermaid
flowchart LR
    Student --> Repo[Repo root]
    Repo --> Task1[Task_1 NestJS app]
    Task1 --> Controller[NestJS controllers]
    Task1 --> Service[Service layer]
    Task1 --> Module[Module wiring]
```

## Folders

- [`Mid_Term/`](Mid_Term): the NestJS lab tasks (Task 1 to Task 4).
- [`Final_Term/`](Final_Term): the React labs (Student Dashboard) and the Next.js labs (Product Inventory Dashboard with its API).

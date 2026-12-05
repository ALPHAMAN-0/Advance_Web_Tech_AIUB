# C4 Deployment: local development setup

This supplementary diagram shows where the containers run. Nothing is deployed to a server. The
repository has no Dockerfile, no CI workflow and no hosting file (see
[arc42 §7](../02-arc42/07-deployment-view.md)), so the diagram shows the only setup the
repository describes: a developer machine with a Docker host for the databases.

```mermaid
flowchart TB
    subgraph devm ["Developer machine [Deployment node: laptop or desktop]"]
        subgraph node ["Node.js 22 process [Deployment node: npm run start:dev]"]
            t1i["<b>Task 1 API</b><br/>[Container: NestJS 12]"]
            t2i["<b>Task 2 API</b><br/>[Container: NestJS 12]"]
            t3i["<b>Task 3 API</b><br/>[Container: NestJS 12]"]
            t4i["<b>Task 4 Product API</b><br/>[Container: NestJS 12]"]
            faci["<b>Faculty API</b><br/>[Container: NestJS 12]"]
        end
        up[("<b>Uploads Folder</b><br/>[Container: ./uploads in the project folder]")]
        subgraph dock ["Docker host [Deployment node: docker compose up -d]"]
            pdbi[("<b>Product Database</b><br/>[Container: PostgreSQL 17, port 5432]")]
            fdbi[("<b>Faculty Database</b><br/>[Container: PostgreSQL 17, port 5432]")]
        end
    end
    client(["<b>API Client</b><br/>[Person]<br/>Browser, curl or Postman on the same machine"])

    client -->|"Calls HTTP on PORT or 3000 using<br/>[HTTP]"| t1i
    client -->|"Calls HTTP on PORT or 3000 using<br/>[HTTP]"| t2i
    client -->|"Calls HTTP on PORT or 3000 using<br/>[HTTP]"| t3i
    client -->|"Calls HTTP on PORT or 3000 using<br/>[HTTP]"| t4i
    client -->|"Calls HTTP on port 3000 using<br/>[HTTP]"| faci
    t2i -->|"Writes files to<br/>[Multer]"| up
    t4i -->|"Connects to localhost:5432 using<br/>[TCP]"| pdbi
    faci -->|"Connects to localhost:5432 using<br/>[TCP]"| fdbi

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    class client c4person
    class t1i,t2i,t3i,t4i,faci,up,pdbi,fdbi c4container
    style devm fill:none,stroke:#444444
    style node fill:none,stroke:#444444,stroke-dasharray:5 5
    style dock fill:none,stroke:#444444,stroke-dasharray:5 5
```

## Notes

- Only one API runs at a time in this setup, because each project starts on the same port
  (PORT or 3000). The diagram shows all of them to list the containers.
- The Product Database and the Faculty Database are two separate PostgreSQL 17 containers. Each
  compose file names its own container and volume.
- Production hosting is unknown: the repository defines no staging or production environment.

**Evidence:** `Mid_Term/Task_4/docker-compose.yml`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/docker-compose.yml`, `Mid_Term/Task_1/README.md`, `Mid_Term/Task_2/README.md`, `Mid_Term/Task_3/README.md`, `Mid_Term/Task_4/README.md`

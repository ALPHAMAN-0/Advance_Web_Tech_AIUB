# 7. Deployment view

## What is deployed

Nothing is deployed. The repository has no Dockerfile, no CI workflow, no hosting file and no
production configuration. Each project runs on a developer machine. The only container
definitions are the two docker-compose files for PostgreSQL.

## Infrastructure

```mermaid
flowchart LR
    dev["Developer machine"] --> app["Lab project running on Node.js 22"]
    app -->|"HTTP on PORT or 3000"| client["Client: browser, curl or Postman"]
    app -->|"TCP 5432 for Task_4 and faculty"| pg["PostgreSQL 17 in Docker"]
    app -->|"multer writes files for Task_2"| up["uploads folder on local disk"]
```

## Build and run (from the package.json scripts)

Run these commands inside one project folder, for example Mid_Term/Task_1.

| Step | Command | What it does |
|------|---------|--------------|
| Install | npm install | Installs dependencies from the lock file |
| Develop | npm run start:dev | Starts Nest in watch mode |
| Build | npm run build | Runs nest build and writes dist |
| Run built code | npm run start:prod | Runs node on dist/main |
| Unit tests | npm test | Runs vitest with the default config |
| End-to-end tests | npm run test:e2e | Runs vitest with the e2e config |

## Database (Task_4 and faculty project only)

Two projects have a docker-compose file. Each one defines a single service named postgres. It maps
port 5432 and keeps data in a named volume called pgdata.

| Project | Compose file | Database name in the compose file |
|---------|--------------|-----------------------------------|
| Task_4 | Mid_Term/Task_4/docker-compose.yml | product_inventory_db |
| Faculty project | Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/docker-compose.yml | faculty_db |

Start it with docker compose up -d. The Task_4 README also allows creating the database by hand.
TypeORM creates the tables at start-up because the connection sets synchronize.

## Configuration

| Name | Kind | Read by | Purpose |
|------|------|---------|---------|
| PORT | environment variable | main.ts in Task_1, Task_2, Task_3 and Task_4 | HTTP port, default 3000 |
| POSTGRES_USER | compose variable | docker-compose files | Database user in the container |
| POSTGRES_PASSWORD | compose variable | docker-compose files | Database password in the container (value not recorded here) |
| POSTGRES_DB | compose variable | docker-compose files | Database name in the container |

The database host, port, user, password and database name for the application are typed into
the TypeORM configuration in the app module of Task_4 and the faculty project. They are not read
from environment variables. The faculty main file uses port 3000 with no PORT lookup.

## Environments

Not applicable: the repository defines no staging or production environment. Only a local development setup exists.

# 7. Deployment view

This section describes how the projects run. Nothing is deployed to a server. The
[C4 deployment diagram](../03-c4-model/05-deployment.md) shows the local setup.

## Infrastructure

The repository has no Dockerfile, no CI workflow, no hosting file and no production configuration.
Each project runs on a developer machine with Node.js 22. The only container definitions are two
docker-compose files, one for each PostgreSQL database.

| Where it runs | What runs there | How |
|---------------|-----------------|-----|
| Developer machine | Each NestJS API, one at a time | `npm run start:dev` in the project folder |
| Developer machine, port 5432 | Product Database and Faculty Database | `docker compose up -d` in the project folder with a compose file |
| Developer machine, folder `uploads` | Uploaded course material (Task 2 only) | Created at run time by Multer |

Only one API runs at a time in practice, because each project listens on the same port (`PORT`, or
3000). The faculty project always listens on 3000.

## Build and run

Run these commands inside one project folder, for example `Mid_Term/Task_1`. They come from the
`scripts` section of each `package.json`. They have not been run for this document.

| Step | Command | What it does |
|------|---------|--------------|
| Install | `npm install` | Installs dependencies from the lock file |
| Develop | `npm run start:dev` | Starts Nest in watch mode |
| Build | `npm run build` | Runs `nest build` and writes `dist` |
| Run built code | `npm run start:prod` | Runs `node dist/main` |
| Unit tests | `npm test` | Runs Vitest with the default config |
| End-to-end tests | `npm run test:e2e` | Runs Vitest with the e2e config |
| Lint | `npm run lint` | Runs oxlint on `src/` and `test/` |

The Task 4 and faculty projects need PostgreSQL before `npm run start:dev`. Start it with
`docker compose up -d` in the project folder. The Task 4 README also allows creating the database by
hand.

## Database (Task 4 and faculty project only)

Two projects have a docker-compose file. Each defines one service named `postgres`, which uses the
`postgres:17-alpine` image. It maps port 5432 and keeps data in a named volume called `pgdata`.

| Project | Compose file | Database name in the compose file | Container name |
|---------|--------------|-----------------------------------|----------------|
| Task 4 | `Mid_Term/Task_4/docker-compose.yml` | `product_inventory_db` | `product-inventory-postgres` |
| Faculty project | `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/docker-compose.yml` | `faculty_db` | `faculty-postgres` |

TypeORM creates the tables at start-up, because the connection sets `synchronize`. Tasks 1 to 3 need
no database.

## Configuration

| Name | Kind | Read by | Purpose | Required |
|------|------|---------|---------|----------|
| PORT | Environment variable | `main.ts` in Task 1, Task 2, Task 3 and Task 4 | HTTP port | No, the default is 3000 |
| POSTGRES_USER | Compose variable | Both docker-compose files | Database user in the container | Used by the compose files only |
| POSTGRES_PASSWORD | Compose variable | Both docker-compose files | Database password in the container. The value is written in the compose files, see risk R-01 in [§11](11-risks-and-technical-debt.md). The value is not repeated here. | Used by the compose files only |
| POSTGRES_DB | Compose variable | Both docker-compose files | Database name in the container | Used by the compose files only |

The database host, port, user, password and database name for the application are typed into the
TypeORM configuration in `app.module.ts` of Task 4 and of the faculty project. They are not read
from environment variables. The faculty `main.ts` uses port 3000 and does not read `PORT`.

## Environments

Not applicable: the repository defines no staging or production environment. Only a local
development setup exists.

**Evidence:** `Mid_Term/Task_4/docker-compose.yml`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/docker-compose.yml`, `Mid_Term/Task_4/src/app.module.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/app.module.ts`, `Mid_Term/Task_1/src/main.ts`, `Mid_Term/Task_1/package.json`, `Mid_Term/Task_4/README.md`

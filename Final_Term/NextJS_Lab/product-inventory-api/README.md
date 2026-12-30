# Product Inventory API (backend for the Next.js labs)

The NestJS + TypeORM + PostgreSQL API that the Next.js dashboard in [`../product-dashboard`](../product-dashboard) talks to, from Lab 02 onwards.

It is a copy of the Mid Term project [`Mid_Term/Task_4`](../../../Mid_Term/Task_4). The Mid Term project is not changed. This copy has three small changes:

| Change | Where | Why |
| ------ | ----- | --- |
| Runs on port **4000** | `src/main.ts` | Next.js already uses port 3000. |
| **CORS** is switched on for `http://localhost:3000` with GET, POST, PUT, PATCH and DELETE | `src/main.ts` | Without it the browser blocks every request from the dashboard. |
| `createdAt` and `updatedAt` are stored as `timestamptz` | `src/products/entities/products.entity.ts` | With a plain timestamp the API sent a time that was wrong by the computer's time zone (6 hours in Dhaka). |

## Run

1. Start PostgreSQL. With Docker:

   ```bash
   docker compose up -d
   ```

   Or create the database yourself: `CREATE DATABASE product_inventory_db;`

   The connection settings are in `src/app.module.ts` (user `postgres`, password `postgres`, port `5432`). They are local development defaults, not real credentials.

2. Install and start the API:

   ```bash
   npm install
   npm run start:dev
   ```

   The API is now at http://localhost:4000. `synchronize: true` creates the `products` table by itself (development only).

3. Add the sample products (six products in three categories). In a second terminal:

   ```bash
   sh seed.sh
   ```

   The script only sends `POST /products` requests with `curl`. You can do the same in Postman.

To stop PostgreSQL: `docker compose down` (add `-v` to delete the data too).

## Port 4000 or 3000 is already in use

Both settings can be changed without editing the code:

```bash
# API on port 4001, and a dashboard that runs on port 3001
PORT=4001 CORS_ORIGIN=http://localhost:3001 npm run start:dev
```

Then start the dashboard with the new API address:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4001 npm run dev -- --port 3001
```

## Endpoints

| Method | Route                     | What it does                     |
| ------ | ------------------------- | -------------------------------- |
| POST   | /products                 | Create a product                 |
| GET    | /products                 | All products, newest first       |
| GET    | /products/search?keyword= | Search by name                   |
| GET    | /products/category/:cat   | All products in one category     |
| GET    | /products/:id             | One product                      |
| PATCH  | /products/:id             | Change some fields               |
| PUT    | /products/:id             | Replace the whole product        |
| DELETE | /products/:id             | Delete a product                 |
| PATCH  | /products/:id/toggle      | Switch between active / inactive |

The answers are wrapped. The dashboard reads the product data from `data`:

- One product: `{ message, data }`
- A list: `{ message, count, data: [] }`
- Delete: `{ message, id }`
- Not found (404): `{ statusCode, message: "Product with id 999 not found", error }`
- Validation failed (400): `{ statusCode, message: ["name should not be empty", ...], error }`

A product has `name`, `description` (optional), `price`, `stock` (optional, default 0), `category` and `isActive` (optional, default true). The API adds `id`, `createdAt` and `updatedAt`. Sending a field the API does not know, such as `id`, gives a 400 error.

## Check CORS

```bash
curl -i -X OPTIONS http://localhost:4000/products/1 \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: DELETE"
```

The answer has `Access-Control-Allow-Origin: http://localhost:3000` and `Access-Control-Allow-Methods: GET,POST,PUT,PATCH,DELETE`.

## Tests

The repository is mocked, so no database is needed:

```bash
npm test
npm run test:e2e
npm run lint
```

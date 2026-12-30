# Product Dashboard (Practical Next.js Lab Series)

A Product Inventory dashboard built with the Next.js App Router. The lab sheet has four labs, and each lab continues from the one before, so this is one project that grows step by step.

The lab sheet is in [`../../Lab_Task_PDFS/Next.js Lab Task.pdf`](../../Lab_Task_PDFS/Next.js%20Lab%20Task.pdf).

Each lab is one commit, so `git log` shows the project after each lab.

## Run

From Lab 02 the dashboard gets its data from the backend, so start the backend first. The steps are in [`../product-inventory-api/README.md`](../product-inventory-api/README.md) (PostgreSQL, the API on port 4000, and six sample products).

Then start the dashboard:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run build`, `npm start` (runs the build) and `npm run lint`.

If port 3000 or 4000 is already used on your computer, the backend README shows how to use other ports.

## Tech

- Next.js 16 (App Router, TypeScript, `src/` folder, `@/*` import alias)
- Axios
- Tailwind CSS 4
- ESLint

## Notes about this Next.js version

The project was created with `create-next-app` 16.5, which is newer than the lab sheet. Two things are different from the sheet:

- **Cache Components is switched off** in `next.config.ts`. New projects now turn it on, and with it every page needs `<Suspense>` around `params`, `usePathname` and uncached data. The lab sheet uses the classic model (a page is static by default), so the option is off and the code can follow the sheet.
- **There is no `postcss.config.mjs`.** Tailwind is now loaded by the `@tailwindcss/turbopack` loader in `next.config.ts`. `globals.css` still starts with `@import "tailwindcss";`.

`AGENTS.md` is created by `create-next-app` and kept up to date by `next dev`.

## Lab 01: Components and Routing

| Task | Where |
| ---- | ----- |
| 1. Project setup, pages `about`, `products`, `products/[id]` and `not-found.tsx` | `src/app/` |
| 2. `Product` type and mock data (6 products, 3 categories, one inactive, one without description) | `src/types/product.ts`, `src/data/products.ts` |
| 3. `ProductCard` with one `product` prop, styled with a CSS Module, "View details" link | `src/custom_components/ProductCard.tsx`, `ProductCard.module.css` |
| 4. CSS variables, `Navbar` with the current page highlighted, metadata | `src/app/globals.css`, `src/custom_components/Navbar.tsx`, `src/app/layout.tsx` |
| 5. Home (three numbers calculated from the array), Products (grid of cards), About | `src/app/page.tsx`, `src/app/products/page.tsx`, `src/app/about/page.tsx` |
| 6. Product details: `params` is awaited, the id is a string, unknown ids show the not-found page | `src/app/products/[id]/page.tsx`, `src/app/not-found.tsx` |

In Lab 01 the products came from a mock data file (`src/data/products.ts`) and an unknown id such as `/products/999` showed the not-found page. Lab 02 replaced both with the real API.

The Navbar also links to Help, so there is a small `src/app/help/page.tsx` too.

`Navbar` is a Client Component (`'use client'`), because `usePathname` is a hook and hooks do not work in Server Components.

## Lab 02: Axios Integration and CRUD

Every page that shows products is now a Client Component that calls the NestJS API with Axios. The mock data file is deleted.

| Task | Where |
| ---- | ----- |
| 1. Backend on port 4000 with CORS, sample products | [`../product-inventory-api`](../product-inventory-api) (`src/main.ts`, `seed.sh`) |
| 1. One Axios instance with the backend address | `src/lib/api.ts` |
| 2. Products list from `GET /products`, with "Loading...", an error message and "No products yet" | `src/app/products/page.tsx` |
| 2. Details from `GET /products/:id`, with the backend's 404 message | `src/app/products/[id]/page.tsx` |
| 3. Search with `GET /products/search?keyword=` (an empty box loads everything again) | `src/app/products/page.tsx` |
| 3. Category page with `GET /products/category/:cat` | `src/app/products/category/[category]/page.tsx` |
| 4. Add a product with `POST /products`, then go to the list | `src/app/products/new/page.tsx`, `src/custom_components/ProductForm.tsx` |
| 5. Edit a whole product with `PUT /products/:id`, then go to the details | `src/app/products/[id]/edit/page.tsx` (same `ProductForm`) |
| 5. Change only price and stock with `PATCH /products/:id` | `src/custom_components/PriceStockForm.tsx`, used on the details page |
| 6. Toggle Active with `PATCH /products/:id/toggle`, on the cards and on the details page | `src/custom_components/ProductCard.tsx`, both pages |
| 6. Delete with `DELETE /products/:id` after a confirm question | `src/app/products/page.tsx` |
| Home numbers from the API | `src/app/page.tsx` |

How the code works:

- **The data is inside `data`.** The backend answers `{ message, data }` (one product) or `{ message, count, data: [] }` (a list). Axios puts that answer in `response.data`, so the products are in `response.data.data`.
- **Every request is in `try` / `catch`.** When a request fails, `getErrorMessages` in `src/lib/api.ts` reads the backend's `message` (one text, or an array for validation errors) and the page shows it in a red box (`ErrorAlert`). If the backend is not running, the box says so.
- **The forms do no checking of their own.** There is no `required` on the inputs, so the backend's validation messages can be seen: submit the empty "Add Product" form to see them.
- **Inputs give text.** `price` and `stock` are converted with `Number()` before they are sent. Optional fields that are left empty are not sent.
- **`id`, `createdAt` and `updatedAt` are never sent.** The backend answers 400 for fields it does not accept.
- **No page reload after a change.** Toggle puts the product from the answer into the list, and Delete filters the product out of the list.
- **A category name can have a space.** The link uses `encodeURIComponent` ("Office Supplies" becomes `Office%20Supplies`) and the category page uses `decodeURIComponent` to get the name back.
- **Loading inside `useEffect`.** The `async` function is written inside the effect and then called, because the effect function itself cannot be `async`. The search reloads the list by changing the `search` state, which the effect depends on.

Try these:

- `/products/999` shows "Product with id 999 not found".
- On a details page, set the price to `-5` and press Update: "price must be a positive number".
- Stop the backend and reload `/products`: "Cannot reach the backend at http://localhost:4000. Is it running?"

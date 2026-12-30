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

The CSS Module and the CSS variables of this lab were replaced by Tailwind classes in Lab 03. They are still in the Lab 01 commit.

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

## Lab 03: Tailwind CSS

Only the styling changed. Every page and every API call works as in Lab 02.

| Task | Where |
| ---- | ----- |
| 1. Tailwind check: `globals.css` starts with the Tailwind import (this Next.js version has no `postcss.config.mjs`, see the notes above); the Home heading is large, bold and blue | `src/app/globals.css`, `src/app/page.tsx` |
| 2. Two brand colors, `brand` and `brand-dark` | `@theme` in `src/app/globals.css`; used in `Button`, `Navbar`, `TextLink`, `FormField`, `ProductCard` |
| 3. Navbar, ProductCard, ProductForm and PriceStockForm use Tailwind classes; the four CSS Modules are deleted | `src/custom_components/` |
| 3. Reusable `Button` with `primary`, `secondary` and `danger`, used for every button | `src/custom_components/Button.tsx` |
| 3. Active (green) and Inactive (gray) pills, a red "Low stock" pill when stock is below 10, inactive cards with lower opacity | `src/custom_components/Pill.tsx`, `ProductCard.tsx` |
| 4. Mobile first, then `sm:`, `md:` and `lg:`; product grid with 1, 2 and 3 columns | `src/app/products/page.tsx`, `SkeletonCards.tsx` |
| 4. Menu button on small screens that opens and closes the links, and closes after a click on a link | `src/custom_components/Navbar.tsx` |
| 4. Centered content with a maximum width and side padding | `<main>` in `src/app/layout.tsx` |
| 5. Labels, focus rings and a red border for invalid fields | `src/custom_components/FormField.tsx` |
| 5. Backend errors in a red alert box; disabled buttons look disabled | `ErrorAlert.tsx`, `Button.tsx` |
| 5. Six gray skeleton cards that pulse instead of "Loading..." | `src/custom_components/SkeletonCards.tsx` |
| 6. Dark mode with a `dark` class on `<html>`, a `ThemeToggle` in the Navbar, the choice saved in the browser | `globals.css`, `ThemeToggle.tsx`, `layout.tsx` |
| 7. Old CSS deleted, lint and build clean, screenshots | [`screenshots/`](screenshots) |

How it works:

- **Brand colors.** `@theme { --color-brand: ...; }` in `globals.css` makes Tailwind classes with that name: `bg-brand`, `text-brand`, `ring-brand`, `hover:bg-brand-dark`.
- **Breakpoints.** A class without a prefix is for the phone. `sm:` starts at 640px, `md:` at 768px and `lg:` at 1024px. The product grid is `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.
- **Invalid fields.** The backend starts a validation message with the field name ("price must be a positive number"). `hasFieldError` in `src/lib/api.ts` uses that to give the right input a red border.
- **Dark mode.** `@custom-variant dark` in `globals.css` makes every `dark:` class work when `<html>` has the class `dark`. `ThemeToggle` switches that class and saves `theme` in `localStorage`. A small script in `layout.tsx` runs before the page is painted and puts the class back for a saved dark theme, so there is no white flash. That script changes `<html>` before React starts, so `<html>` has `suppressHydrationWarning`.
- **`Button` passes its props on.** Besides `variant` it accepts every normal button prop (`onClick`, `disabled`, `type`, `aria-label`).

Checked at 375px, 768px and 1280px:

| | Phone (375px) | Tablet (768px) | Desktop (1280px) |
| - | - | - | - |
| Light | [products](screenshots/products-mobile-light.png), [form errors](screenshots/form-errors-mobile-light.png) | [products](screenshots/products-tablet-light.png) | [products](screenshots/products-desktop-light.png) |
| Dark | [products](screenshots/products-mobile-dark.png), [open menu](screenshots/menu-open-mobile-dark.png) | | [products](screenshots/products-desktop-dark.png), [details](screenshots/details-desktop-dark.png) |

![Products page on a desktop, light mode](screenshots/products-desktop-light.png)

![Products page on a desktop, dark mode](screenshots/products-desktop-dark.png)

## Lab 04: CSR, SSR and SSG

The same product names, rendered in three ways. Open `/rendering` (the "Rendering" link in the Navbar).

| Task | Where |
| ---- | ----- |
| 1. `RenderInfo`, a Server Component that shows a label and the current time | `src/custom_components/RenderInfo.tsx` |
| 1. Main page with links to the three pages, and a "Rendering" link in the Navbar | `src/app/rendering/page.tsx`, `Navbar.tsx` |
| 2. CSR: a Client Component that loads the products with Axios when the page opens, shows "Loading..." and then the names and the time the browser got the data | `src/app/rendering/csr/page.tsx` |
| 3. SSR: an async Server Component that loads the products with Axios | `src/app/rendering/ssr/page.tsx` |
| 4. SSG: the same as SSR, but built one time and cached | `src/app/rendering/ssg/page.tsx` |

The SSR page and the SSG page have the same code. One line is different:

```ts
export const dynamic = 'force-dynamic'; // SSR: render again for every request
export const dynamic = 'force-static';  // SSG: render one time during the build, then use the saved HTML
```

The SSR page needs its line. Next.js only notices `fetch` calls, not Axios calls, so without `force-dynamic` it would build the SSR page one time too.

### How to test

Development mode renders every page on each request, so all three pages look like SSR. Use a production build. Start the backend **first**, because the SSG page calls the API during the build:

```bash
npm run build
npm start
```

The route table at the end of the build:

```text
├ ○ /rendering
├ ○ /rendering/csr
├ ○ /rendering/ssg
└ ƒ /rendering/ssr

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

The CSR page is static too: its HTML is built one time, but that HTML only holds "Loading...". The data comes later, in the browser.

### What I saw

| | CSR | SSR | SSG |
| - | - | - | - |
| Symbol in the route table | `○` | `ƒ` | `○` |
| Who calls `GET /products` | The browser | The Next.js server, for every request | The Next.js server, one time during the build |
| Product names in View Source | No, only "Loading..." | Yes | Yes |
| Request to `/products` in the DevTools Network tab | Yes | No | No |
| Time after a refresh | Changes (time the browser got the data) | Changes (time of the request) | Stays the same (time of the build) |
| A product added after the build | Appears | Appears | Does not appear until the next build |

On a CSR page a search engine, or a user with slow internet, first sees "Loading..." and no products. The products only appear after the JavaScript has loaded and the API has answered. On the SSR and SSG pages the products are already in the HTML.


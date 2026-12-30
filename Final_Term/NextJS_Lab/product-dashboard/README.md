# Product Dashboard (Practical Next.js Lab Series)

A Product Inventory dashboard built with the Next.js App Router. The lab sheet has four labs, and each lab continues from the one before, so this is one project that grows step by step.

The lab sheet is in [`../../Lab_Task_PDFS/Next.js Lab Task.pdf`](../../Lab_Task_PDFS/Next.js%20Lab%20Task.pdf).

Each lab is one commit, so `git log` shows the project after each lab.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run build`, `npm start` (runs the build) and `npm run lint`.

## Tech

- Next.js 16 (App Router, TypeScript, `src/` folder, `@/*` import alias)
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

Try `/products/1` and `/products/999`.

The Navbar also links to Help, so there is a small `src/app/help/page.tsx` too.

`Navbar` is a Client Component (`'use client'`), because `usePathname` is a hook and hooks do not work in Server Components.

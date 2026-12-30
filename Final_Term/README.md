# Final Term

The two Final Term lab series of Advanced Web Technologies.

| Lab series | Project | Lab sheet |
| ---------- | ------- | --------- |
| Practical React (3 labs): Student Dashboard | [`React_Lab/student-dashboard`](React_Lab/student-dashboard) | [React Lab Task.pdf](Lab_Task_PDFS/React%20Lab%20Task.pdf) |
| Practical Next.js (4 labs): Product Inventory Dashboard | [`NextJS_Lab/product-dashboard`](NextJS_Lab/product-dashboard), with its backend [`NextJS_Lab/product-inventory-api`](NextJS_Lab/product-inventory-api) | [Next.js Lab Task.pdf](Lab_Task_PDFS/Next.js%20Lab%20Task.pdf) |

In each series a lab continues from the lab before it. So each series is one project that grows, and each lab is one commit:

```bash
git log --oneline -- Final_Term
```

The README of each project has a table for every lab that says which file solves which task.

## React labs

| Lab | Topic |
| --- | ----- |
| 01 | Components, props, PropTypes and a custom CSS file |
| 02 | `useState`, `useEffect`, live search, favorites and sorting |
| 03 | Context API, light and dark theme, a form with validation, `localStorage` |

```bash
cd React_Lab/student-dashboard
npm install
npm run dev
```

Open http://localhost:5173.

## Next.js labs

| Lab | Topic |
| --- | ----- |
| 01 | Components, CSS Modules, pages and a dynamic route |
| 02 | Axios and full CRUD with the NestJS API |
| 03 | Tailwind CSS, responsive layout and dark mode |
| 04 | CSR, SSR and SSG |

From Lab 02 the dashboard needs the backend, so start the backend first.

Terminal 1, the backend (needs Docker for PostgreSQL):

```bash
cd NextJS_Lab/product-inventory-api
docker compose up -d
npm install
npm run start:dev
```

Terminal 2, the sample products (only the first time):

```bash
cd NextJS_Lab/product-inventory-api
sh seed.sh
```

Terminal 3, the dashboard:

```bash
cd NextJS_Lab/product-dashboard
npm install
npm run dev
```

Open http://localhost:3000. The backend is at http://localhost:4000.

If port 3000 or 4000 is already used on your computer, see "Port 4000 or 3000 is already in use" in the [backend README](NextJS_Lab/product-inventory-api/README.md).

## Good to know

- **React 18, not 19.** The React lab asks for PropTypes validation. React 19 ignores `propTypes`, so the project uses React 18, where a wrong prop prints a warning in the console.
- **The backend is a copy.** `product-inventory-api` is a copy of `Mid_Term/Task_4` with port 4000, CORS and a fix for the date columns. The Mid Term project is not changed.
- **Newer Next.js than the lab sheet.** The dashboard was created with Next.js 16.5. Cache Components is switched off so the pages work the way the sheet describes, and there is no `postcss.config.mjs` because Tailwind is loaded another way now. The [dashboard README](NextJS_Lab/product-dashboard/README.md) explains both.
- **Lab 04 must be tested with a production build** (`npm run build`, then `npm start`), with the backend running before the build.

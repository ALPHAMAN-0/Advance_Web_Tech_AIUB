# Student Dashboard (Practical React Lab Series)

A Student Dashboard built with React and Vite. The lab sheet has three labs, and each lab continues from the one before, so this is one project that grows step by step.

The lab sheet is in [`../../Lab_Task_PDFS/React Lab Task.pdf`](../../Lab_Task_PDFS/React%20Lab%20Task.pdf).

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

Other commands: `npm run build` (production build) and `npm run lint`.

## Tech

- React 18 with Vite
- `prop-types` for PropTypes validation
- One custom CSS file (`src/index.css`) with CSS variables

React 18 is used on purpose. React 19 ignores `propTypes`, so the validation the lab asks for would do nothing there. With React 18 a wrong prop prints a warning in the browser console.

## Lab 01: Components, Props and Styling

| Task | Where |
| ---- | ----- |
| 1. `StudentCard` with props `name`, `id`, `avatar`, `gpa`, `major` | `src/components/StudentCard.jsx` (6 cards on the page) |
| 2. `CourseTag` with props `courseName` and `color` | `src/components/CourseTag.jsx`, used inside `StudentCard` |
| 3. `StatBadge` label-value pair, used in two places | `src/components/StatBadge.jsx`, used in `StudentCard` and in the overview row in `App.jsx` |
| 4. `DashboardHeader` with title, tagline and navigation, plus a custom CSS file with CSS variables | `src/components/DashboardHeader.jsx`, `src/index.css` |
| 5. Everything composed in `App`, PropTypes on all components | `src/App.jsx`, the `propTypes` block at the bottom of each component |

The student data is in `src/data/students.js`.

## Lab 02: State, Effects and Interactivity

| Task | Where |
| ---- | ----- |
| 1. Students kept in `useState`, loaded by `useEffect` + `setTimeout` after 1.5 s, with a loading spinner | `src/App.jsx` (the first `useEffect`), `.spinner` in `src/index.css` |
| 2. Live search by name or major with a reusable `SearchBar` | `src/components/SearchBar.jsx`, filtering in `App.jsx` |
| 3. Favorite button in each card, count shown in the header | `StudentCard.jsx` keeps the icon state, `App.jsx` keeps the list of favorite ids and passes the count to `DashboardHeader` |
| 4. Browser tab title shows how many students are on screen | `src/App.jsx` (the second `useEffect`) |
| 5. `SortControls` with Default, Name (A–Z) and GPA (high to low) | `src/components/SortControls.jsx`, sorting in `App.jsx` |

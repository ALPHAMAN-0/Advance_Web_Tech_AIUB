# Student Dashboard (Practical React Lab Series)

A Student Dashboard built with React and Vite. The lab sheet has three labs, and each lab continues from the one before, so this is one project that grows step by step.

The lab sheet is in [`../../Lab_Task_PDFS/React Lab Task.pdf`](../../Lab_Task_PDFS/React%20Lab%20Task.pdf).

Each lab is one commit, so `git log` shows the project after Lab 01, after Lab 02 and after Lab 03.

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
| 1. Students kept in `useState`, loaded by `useEffect` + `setTimeout` after 1.5 s, with a loading spinner | The first `useEffect` (in `App.jsx` in Lab 02, now in `StudentProvider.jsx`), `.spinner` in `src/index.css` |
| 2. Live search by name or major with a reusable `SearchBar` | `src/components/SearchBar.jsx`, filtering in `App.jsx` |
| 3. Favorite button in each card, count shown in the header | In Lab 02 `StudentCard.jsx` kept the icon state and `App.jsx` kept the list of favorite ids. Lab 03 moved both into `StudentContext` |
| 4. Browser tab title shows how many students are on screen | The `useEffect` in `src/App.jsx` |
| 5. `SortControls` with Default, Name (A–Z) and GPA (high to low) | `src/components/SortControls.jsx`, sorting in `App.jsx` |

## Lab 03: Context and Form Validation

| Task | Where |
| ---- | ----- |
| 1. `ThemeContext` and `ThemeProvider` for light and dark mode, toggle button in the header | `src/context/ThemeContext.js`, `src/context/ThemeProvider.jsx`, the button in `DashboardHeader.jsx`, the `[data-theme='dark']` block in `src/index.css` |
| 2. `StudentContext` holds the students, search text, sort choice and favorites. `SearchBar`, `SortControls` and `StudentCard` read it with `useContext` | `src/context/StudentContext.js`, `src/context/StudentProvider.jsx` |
| 3. `AddStudentForm` with inline validation errors | `src/components/AddStudentForm.jsx` (the `validate` function) |
| 4. A valid form adds the student, resets the form and shows a success message for 3 seconds | `handleSubmit` and the `useEffect` in `AddStudentForm.jsx` |
| 5. Remove Student button on each card, student list saved in `localStorage` | `StudentCard.jsx`, the two `useEffect` blocks in `StudentProvider.jsx` |

Both providers wrap the app in `src/main.jsx`.

Validation rules:

- Full Name: must not be empty
- Student ID: numbers only, and not used by another student
- Major: must not be empty
- GPA: a number from 0 to 4.0

Each context is in its own small file next to its provider. A file that exports both a context and a component breaks Vite's Fast Refresh, and the linter warns about it.

### Saved data

The student list is saved in the browser under the key `student-dashboard-students`. To go back to the six sample students, open DevTools, go to Application > Local Storage, delete that key and refresh the page.

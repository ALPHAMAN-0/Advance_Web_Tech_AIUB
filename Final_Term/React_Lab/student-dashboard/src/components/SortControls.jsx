import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext.js';

// The three ways to order the student list.
const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
];

// A row of buttons. The chosen value (sortBy) lives in StudentContext.
function SortControls() {
  const { sortBy, setSortBy } = useContext(StudentContext);

  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by</span>
      {SORT_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={sortBy === option.value ? 'sort-button active' : 'sort-button'}
          aria-pressed={sortBy === option.value}
          onClick={() => setSortBy(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;

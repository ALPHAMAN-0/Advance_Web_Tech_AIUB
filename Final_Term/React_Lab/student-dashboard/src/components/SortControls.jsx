import PropTypes from 'prop-types';

// The three ways to order the student list.
const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
];

// A row of buttons. The parent owns the chosen value (sortBy).
function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by</span>
      {SORT_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={sortBy === option.value ? 'sort-button active' : 'sort-button'}
          aria-pressed={sortBy === option.value}
          onClick={() => onSortChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;

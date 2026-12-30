import PropTypes from 'prop-types';

// A text box for searching. It does not keep the text itself:
// the parent owns the text (query) and gets every change through onQueryChange.
function SearchBar({ query, onQueryChange, placeholder }) {
  return (
    <div className="search-bar">
      <label htmlFor="search">Search</label>
      <input
        id="search"
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );
}

SearchBar.propTypes = {
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default SearchBar;

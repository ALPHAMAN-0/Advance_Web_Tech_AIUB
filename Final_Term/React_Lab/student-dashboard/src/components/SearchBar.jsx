import { useContext } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.js';

// A text box for searching. The search text lives in StudentContext,
// so this component reads and changes it there instead of getting props.
function SearchBar({ placeholder }) {
  const { query, setQuery } = useContext(StudentContext);

  return (
    <div className="search-bar">
      <label htmlFor="search">Search</label>
      <input
        id="search"
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
    </div>
  );
}

SearchBar.propTypes = {
  placeholder: PropTypes.string,
};

export default SearchBar;

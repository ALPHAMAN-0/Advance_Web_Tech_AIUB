import { useContext } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.js';
import { ThemeContext } from '../context/ThemeContext.js';

// The top of the page: title, tagline, favorites count, theme button and navigation.
function DashboardHeader({ title, tagline, links }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favoriteIds } = useContext(StudentContext);

  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div>
          <h1>{title}</h1>
          <p className="tagline">{tagline}</p>
        </div>

        <div className="header-right">
          <span className="favorite-count">♥ Favorites: {favoriteIds.length}</span>
          <nav className="nav">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <button type="button" className="theme-button" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
        </div>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default DashboardHeader;

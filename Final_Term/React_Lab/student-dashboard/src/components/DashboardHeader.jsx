import PropTypes from 'prop-types';

// The top of the page: title, tagline, favorites count and the navigation bar.
function DashboardHeader({ title, tagline, links, favoriteCount }) {
  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div>
          <h1>{title}</h1>
          <p className="tagline">{tagline}</p>
        </div>

        <div className="header-right">
          <span className="favorite-count">♥ Favorites: {favoriteCount}</span>
          <nav className="nav">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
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
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;

import PropTypes from 'prop-types';

// The top of the page: title, tagline and the navigation bar.
function DashboardHeader({ title, tagline, links }) {
  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div>
          <h1>{title}</h1>
          <p className="tagline">{tagline}</p>
        </div>

        <nav className="nav">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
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

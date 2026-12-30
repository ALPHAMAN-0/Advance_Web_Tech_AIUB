import { useState } from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';

// Colors for the course tags. Each course takes the next color in the list.
const TAG_COLORS = ['#4f46e5', '#0d9488', '#c2410c', '#be185d', '#0369a1'];

// One card for one student.
function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
  isFavorite,
  onFavoriteToggle,
}) {
  // The card keeps its own favorite state for the icon and the color.
  // It starts from the value App already knows, so a card that was hidden
  // by the search comes back with the right state.
  const [favorite, setFavorite] = useState(isFavorite);

  function handleFavoriteClick() {
    setFavorite(!favorite);
    // Tell App too, so it can count the favorites for the header.
    onFavoriteToggle(id);
  }

  return (
    <article className="student-card">
      <div className="student-top">
        <span className="avatar">{avatar}</span>
        <div className="student-info">
          <h3 className="student-name">{name}</h3>
          <p className="student-meta">ID: {id}</p>
          <p className="student-meta">{major}</p>
        </div>
        <button
          type="button"
          className={favorite ? 'favorite-button active' : 'favorite-button'}
          aria-pressed={favorite}
          aria-label={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          onClick={handleFavoriteClick}
        >
          {favorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="stat-row">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="tag-row">
        {courses.map((course, index) => (
          <CourseTag
            key={course}
            courseName={course}
            color={TAG_COLORS[index % TAG_COLORS.length]}
          />
        ))}
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string).isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onFavoriteToggle: PropTypes.func.isRequired,
};

export default StudentCard;

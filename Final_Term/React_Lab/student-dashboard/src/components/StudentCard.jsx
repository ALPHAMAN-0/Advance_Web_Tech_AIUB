import { useContext } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.js';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';

// Colors for the course tags. Each course takes the next color in the list.
const TAG_COLORS = ['#4f46e5', '#0d9488', '#c2410c', '#be185d', '#0369a1'];

// One card for one student. The student's details come in as props.
// Favorites and removing come from StudentContext.
function StudentCard({ name, id, avatar, gpa, major, credits, courses }) {
  const { favoriteIds, toggleFavorite, removeStudent } = useContext(StudentContext);
  const isFavorite = favoriteIds.includes(id);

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
          className={isFavorite ? 'favorite-button active' : 'favorite-button'}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          onClick={() => toggleFavorite(id)}
        >
          {isFavorite ? '♥' : '♡'}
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

      <button type="button" className="remove-button" onClick={() => removeStudent(id)}>
        Remove Student
      </button>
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
};

export default StudentCard;

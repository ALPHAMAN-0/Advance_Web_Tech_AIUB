import PropTypes from 'prop-types';

// A small colored pill that shows one course name.
function CourseTag({ courseName, color }) {
  return (
    <span className="course-tag" style={{ backgroundColor: color }}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default CourseTag;

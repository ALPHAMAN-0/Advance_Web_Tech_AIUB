import { useContext, useEffect, useState } from 'react';
import { StudentContext } from '../context/StudentContext.js';

const emptyForm = { name: '', id: '', major: '', gpa: '', courses: '' };

// The registration form. A valid student goes straight into StudentContext,
// so the dashboard shows the new card without a page reload.
function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  // Hide the success message 3 seconds after it appears.
  useEffect(() => {
    if (successMessage === '') return;

    const timer = setTimeout(() => setSuccessMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  // One handler for every input: the input's name says which field to change.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  // Check every rule. Returns an object like { id: 'Student ID must ...' }.
  // An empty object means the form is valid.
  function validate() {
    const newErrors = {};
    const id = form.id.trim();
    const gpa = Number(form.gpa);

    if (form.name.trim() === '') {
      newErrors.name = 'Full name is required.';
    }

    if (id === '') {
      newErrors.id = 'Student ID is required.';
    } else if (!/^\d+$/.test(id)) {
      newErrors.id = 'Student ID must contain numbers only.';
    } else if (students.some((student) => student.id === id)) {
      newErrors.id = 'This Student ID is already used.';
    }

    if (form.major.trim() === '') {
      newErrors.major = 'Major is required.';
    }

    if (form.gpa.trim() === '') {
      newErrors.gpa = 'GPA is required.';
    } else if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
      newErrors.gpa = 'GPA must be between 0 and 4.0.';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // "Math, Physics, Math" becomes ['Math', 'Physics'].
    const courseList = form.courses
      .split(',')
      .map((course) => course.trim())
      .filter((course) => course !== '');
    const uniqueCourses = [...new Set(courseList)];

    addStudent({
      id: form.id.trim(),
      name: form.name.trim(),
      avatar: '🎓',
      gpa: Number(form.gpa),
      major: form.major.trim(),
      credits: 0,
      courses: uniqueCourses,
    });

    setSuccessMessage(`${form.name.trim()} was added to the dashboard.`);
    setForm(emptyForm);
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className={errors.name ? 'invalid' : ''}
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="id">Student ID</label>
          <input
            id="id"
            name="id"
            type="text"
            inputMode="numeric"
            className={errors.id ? 'invalid' : ''}
            value={form.id}
            onChange={handleChange}
          />
          {errors.id && <p className="field-error">{errors.id}</p>}
        </div>

        <div className="field">
          <label htmlFor="major">Major</label>
          <input
            id="major"
            name="major"
            type="text"
            className={errors.major ? 'invalid' : ''}
            value={form.major}
            onChange={handleChange}
          />
          {errors.major && <p className="field-error">{errors.major}</p>}
        </div>

        <div className="field">
          <label htmlFor="gpa">GPA</label>
          <input
            id="gpa"
            name="gpa"
            type="number"
            step="0.01"
            className={errors.gpa ? 'invalid' : ''}
            value={form.gpa}
            onChange={handleChange}
          />
          {errors.gpa && <p className="field-error">{errors.gpa}</p>}
        </div>

        <div className="field field-wide">
          <label htmlFor="courses">Courses (comma-separated)</label>
          <input
            id="courses"
            name="courses"
            type="text"
            placeholder="Web Technologies, Algorithms"
            value={form.courses}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className="primary-button">
        Add Student
      </button>

      {successMessage && (
        <p className="notification" role="status">
          ✓ {successMessage}
        </p>
      )}
    </form>
  );
}

export default AddStudentForm;

import { useContext, useEffect } from 'react';
import AddStudentForm from './components/AddStudentForm.jsx';
import DashboardHeader from './components/DashboardHeader.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StatBadge from './components/StatBadge.jsx';
import StudentCard from './components/StudentCard.jsx';
import { StudentContext } from './context/StudentContext.js';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Students', href: '#students' },
  { label: 'Add Student', href: '#add-student' },
];

function App() {
  // All student state now lives in StudentContext. App only reads it.
  const { students, loading, query, sortBy } = useContext(StudentContext);

  // Search: keep the students whose name or major contains the search text.
  const searchText = query.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchText) ||
      student.major.toLowerCase().includes(searchText),
  );

  // Sort: copy the list first, because sort() changes the array it is called on.
  let visibleStudents = filteredStudents;
  if (sortBy === 'name') {
    visibleStudents = [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'gpa') {
    visibleStudents = [...filteredStudents].sort((a, b) => b.gpa - a.gpa);
  }

  // Show the number of students on screen in the browser tab.
  const visibleCount = visibleStudents.length;
  useEffect(() => {
    if (loading) {
      document.title = 'Dashboard — Loading...';
    } else {
      const word = visibleCount === 1 ? 'Student' : 'Students';
      document.title = `Dashboard — ${visibleCount} ${word}`;
    }
  }, [visibleCount, loading]);

  // Numbers for the overview row, calculated from the student list.
  const totalCredits = students.reduce((sum, student) => sum + student.credits, 0);
  const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);
  const averageGpa = students.length > 0 ? totalGpa / students.length : 0;

  // Two different empty messages: nothing matches the search, or the list itself is empty.
  const emptyMessage =
    students.length === 0
      ? 'No students yet. Add one with the form below.'
      : 'No students match your search.';

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="All students, their majors and their results in one place."
        links={navLinks}
      />

      <main className="container">
        <section id="overview" className="overview">
          <StatBadge label="Students" value={students.length} />
          <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} />
          <StatBadge label="Total Credits" value={totalCredits} />
        </section>

        <section id="students">
          <h2 className="section-title">Students</h2>

          <div className="toolbar">
            <SearchBar placeholder="Search by name or major..." />
            <SortControls />
          </div>

          {loading && (
            <div className="loading" role="status">
              <div className="spinner" />
              <p>Loading students...</p>
            </div>
          )}

          {!loading && visibleStudents.length === 0 && (
            <p className="empty-message">{emptyMessage}</p>
          )}

          <div className="student-grid">
            {visibleStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                credits={student.credits}
                courses={student.courses}
              />
            ))}
          </div>
        </section>

        <section id="add-student">
          <h2 className="section-title">Add Student</h2>
          <AddStudentForm />
        </section>
      </main>
    </>
  );
}

export default App;

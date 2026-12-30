import { useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StatBadge from './components/StatBadge.jsx';
import StudentCard from './components/StudentCard.jsx';
import { students as studentData } from './data/students.js';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Students', href: '#students' },
];

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Pretend to fetch the students from an API: the data arrives after 1.5 seconds.
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentData);
      setLoading(false);
    }, 1500);

    // Cleanup: stop the timer if the component goes away before it fires.
    return () => clearTimeout(timer);
  }, []);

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

  // Add the id if it is not a favorite yet, remove it if it is.
  function handleFavoriteToggle(id) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  // Numbers for the overview row, calculated from the student list.
  const totalCredits = students.reduce((sum, student) => sum + student.credits, 0);
  const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);
  const averageGpa = students.length > 0 ? totalGpa / students.length : 0;

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="All students, their majors and their results in one place."
        links={navLinks}
        favoriteCount={favoriteIds.length}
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
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              placeholder="Search by name or major..."
            />
            <SortControls sortBy={sortBy} onSortChange={setSortBy} />
          </div>

          {loading && (
            <div className="loading" role="status">
              <div className="spinner" />
              <p>Loading students...</p>
            </div>
          )}

          {!loading && visibleStudents.length === 0 && (
            <p className="empty-message">No students match your search.</p>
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
                isFavorite={favoriteIds.includes(student.id)}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;

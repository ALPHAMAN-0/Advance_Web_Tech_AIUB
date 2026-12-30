import DashboardHeader from './components/DashboardHeader.jsx';
import StatBadge from './components/StatBadge.jsx';
import StudentCard from './components/StudentCard.jsx';
import { students } from './data/students.js';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Students', href: '#students' },
];

function App() {
  // Numbers for the overview row, calculated from the student list.
  const totalCredits = students.reduce((sum, student) => sum + student.credits, 0);
  const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);
  const averageGpa = totalGpa / students.length;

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
          <div className="student-grid">
            {students.map((student) => (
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
      </main>
    </>
  );
}

export default App;

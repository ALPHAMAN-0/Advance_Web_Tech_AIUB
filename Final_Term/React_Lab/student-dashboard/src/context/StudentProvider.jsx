import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { students as sampleStudents } from '../data/students.js';
import { StudentContext } from './StudentContext.js';

// The name the student list is saved under in the browser's localStorage.
const STORAGE_KEY = 'student-dashboard-students';

// Read the saved list. Returns null if nothing is saved or the saved text is broken.
function readSavedStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

// Wraps the app and keeps everything about students in one place:
// the list, the search text, the sort choice and the favorites.
export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Pretend to fetch the students from an API: the data arrives after 1.5 seconds.
  // A list saved by an earlier visit wins over the sample data.
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(readSavedStudents() ?? sampleStudents);
      setLoading(false);
    }, 1500);

    // Cleanup: stop the timer if the component goes away before it fires.
    return () => clearTimeout(timer);
  }, []);

  // Save the list every time it changes, so it survives a page refresh.
  // Wait until loading is done: the empty starting list must not replace the saved one.
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, loading]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function removeStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
    // A removed student cannot stay a favorite.
    setFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== id));
  }

  // Add the id if it is not a favorite yet, remove it if it is.
  function toggleFavorite(id) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  const value = {
    students,
    loading,
    query,
    setQuery,
    sortBy,
    setSortBy,
    favoriteIds,
    addStudent,
    removeStudent,
    toggleFavorite,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

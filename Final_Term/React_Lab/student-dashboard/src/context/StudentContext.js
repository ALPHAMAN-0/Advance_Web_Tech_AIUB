import { createContext } from 'react';

// Holds the student list, the search text, the sort choice and the favorites.
// Any component can read it with useContext(StudentContext).
export const StudentContext = createContext();

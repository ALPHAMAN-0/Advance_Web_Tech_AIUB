import { createContext } from 'react';

// Holds the current theme and the function that switches it.
// Any component can read it with useContext(ThemeContext).
export const ThemeContext = createContext();

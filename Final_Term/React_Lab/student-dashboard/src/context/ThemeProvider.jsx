import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from './ThemeContext.js';

// Wraps the app and keeps the current theme: 'light' or 'dark'.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // Put the theme on the <html> tag. index.css swaps its color variables
  // for [data-theme='dark'], so every component changes at once.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

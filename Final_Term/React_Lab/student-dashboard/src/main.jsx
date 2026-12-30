import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { StudentProvider } from './context/StudentProvider.jsx';
import { ThemeProvider } from './context/ThemeProvider.jsx';

// The two providers wrap the whole app, so every component can use both contexts.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <StudentProvider>
        <App />
      </StudentProvider>
    </ThemeProvider>
  </StrictMode>,
);

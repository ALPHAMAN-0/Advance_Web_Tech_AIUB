'use client';

import { useLayoutEffect } from 'react';
import Button from '@/custom_components/Button';

// Switches between light and dark mode.
export default function ThemeToggle() {
  // In development React resets the <html> tag once after the page loads,
  // which removes the class that the script in layout.tsx added.
  // This puts the saved theme back. In production it changes nothing.
  useLayoutEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  function toggleTheme() {
    // toggle() adds the class when it is missing and removes it when it is there.
    // It returns true when the class is on the element now.
    const isDark = document.documentElement.classList.toggle('dark');

    // Save the choice in the browser, so it is still there after a reload.
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  return (
    <Button variant="secondary" onClick={toggleTheme} aria-label="Switch between light and dark mode">
      {/* Tailwind shows the right text for the current theme, so no state is needed. */}
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </Button>
  );
}

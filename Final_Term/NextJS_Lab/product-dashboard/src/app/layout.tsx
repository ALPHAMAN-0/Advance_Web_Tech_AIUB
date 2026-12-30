import type { Metadata } from 'next';
import Navbar from '@/custom_components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Product Inventory Dashboard',
  description: 'A dashboard to view and manage the products of an inventory.',
};

// This small script runs before the page is painted. If the user chose the dark
// theme earlier, it adds the "dark" class at once, so there is no white flash.
const themeScript = `
  try {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (error) {}
`;

// The layout wraps every page: the Navbar on top, the page content below it.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script changes the class of <html> before React starts.
    // suppressHydrationWarning tells React that this difference is expected.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 dark:scheme-dark">
        <Navbar />
        {/* The content is centered, with a maximum width and padding on the sides. */}
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
      </body>
    </html>
  );
}

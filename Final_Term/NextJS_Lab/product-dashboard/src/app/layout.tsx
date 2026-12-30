import type { Metadata } from 'next';
import Navbar from '@/custom_components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Product Inventory Dashboard',
  description: 'A dashboard to view and manage the products of an inventory.',
};

// The layout wraps every page: the Navbar on top, the page content below it.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="page">{children}</main>
      </body>
    </html>
  );
}

'use client';

// usePathname and useState are hooks, and hooks only work in Client Components.
// That is why this file starts with 'use client'.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Button from '@/custom_components/Button';
import ThemeToggle from '@/custom_components/ThemeToggle';

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/rendering', label: 'Rendering' },
  { href: '/about', label: 'About' },
  { href: '/help', label: 'Help' },
];

export default function Navbar() {
  const pathname = usePathname();
  // On a small screen the links are hidden until the Menu button is pressed.
  const [menuOpen, setMenuOpen] = useState(false);

  // Home must match exactly. The other links also stay highlighted
  // on their sub pages, for example Products on /products/3.
  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="mr-auto text-lg font-bold text-brand dark:text-blue-400">
          Product Inventory
        </Link>

        {/* md:order-last puts these buttons after the links on a wide screen. */}
        <div className="flex items-center gap-2 md:order-last">
          <ThemeToggle />
          {/* The Menu button is only there on a small screen (md:hidden). */}
          <Button
            variant="secondary"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </Button>
        </div>

        {/* Small screen: a column under the bar, shown only when the menu is open.
            From md up: always shown, in a row. */}
        <div
          id="nav-links"
          className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col gap-1 md:flex md:w-auto md:flex-row`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              // Close the menu after a link is clicked.
              onClick={() => setMenuOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'bg-brand text-white'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

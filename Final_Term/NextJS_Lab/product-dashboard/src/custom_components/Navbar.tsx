'use client';

// usePathname is a hook, and hooks only work in Client Components.
// That is why this file starts with 'use client'.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/help', label: 'Help' },
];

export default function Navbar() {
  const pathname = usePathname();

  // Home must match exactly. The other links also stay highlighted
  // on their sub pages, for example Products on /products/3.
  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          Product Inventory
        </Link>

        <div className={styles.links}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? styles.activeLink : styles.link}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

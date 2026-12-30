import Link from 'next/link';

// Next.js shows this page for a URL that does not exist,
// and when a page calls notFound().
export default function NotFound() {
  return (
    <>
      <h1 className="page-title">404 - Page not found</h1>
      <p className="muted">The page or product you are looking for does not exist.</p>
      <p>
        <Link href="/products" className="text-link">
          Back to products
        </Link>
      </p>
    </>
  );
}

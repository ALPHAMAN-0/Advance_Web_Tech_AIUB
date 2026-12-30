import Link from 'next/link';

export default function HelpPage() {
  return (
    <>
      <h1 className="page-title">Help</h1>
      <p className="muted">How to use the dashboard.</p>

      <dl className="details">
        <dt>Home</dt>
        <dd>Shows the total number of products, the active products and the total stock.</dd>
        <dt>Products</dt>
        <dd>Shows every product as a card. Click &quot;View details&quot; on a card to open it.</dd>
        <dt>About</dt>
        <dd>Shows what this project is and who made it.</dd>
      </dl>

      <Link href="/products" className="text-link">
        Go to products
      </Link>
    </>
  );
}

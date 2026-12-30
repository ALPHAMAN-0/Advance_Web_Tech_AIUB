import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

// Shows a date like "Nov 2, 2026, 9:15 AM".
function formatDate(value: string) {
  return new Date(value).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  // params is a Promise, so it must be awaited.
  // The id comes from the URL, so it is a string. The ids in the data are numbers.
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));

  // No product with this id: show src/app/not-found.tsx.
  if (!product) {
    notFound();
  }

  return (
    <>
      <h1 className="page-title">{product.name}</h1>

      <dl className="details">
        <dt>ID</dt>
        <dd>{product.id}</dd>
        <dt>Name</dt>
        <dd>{product.name}</dd>
        <dt>Description</dt>
        <dd>{product.description || 'No description'}</dd>
        <dt>Price</dt>
        <dd>${product.price.toFixed(2)}</dd>
        <dt>Stock</dt>
        <dd>{product.stock}</dd>
        <dt>Category</dt>
        <dd>{product.category}</dd>
        <dt>Status</dt>
        <dd>{product.isActive ? 'Active' : 'Inactive'}</dd>
        <dt>Created at</dt>
        <dd>{formatDate(product.createdAt)}</dd>
        <dt>Updated at</dt>
        <dd>{formatDate(product.updatedAt)}</dd>
      </dl>

      <Link href="/products" className="text-link">
        Back to products
      </Link>
    </>
  );
}

'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import PriceStockForm from '@/custom_components/PriceStockForm';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductResponse } from '@/types/product';

// Shows a date like "Nov 2, 2026, 9:15 AM".
function formatDate(value: string) {
  return new Date(value).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function ProductDetailsPage() {
  // In a Client Component the id from the URL comes from useParams. It is a string.
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  // Errors of loading or toggling, shown at the top of the page.
  const [errors, setErrors] = useState<string[]>([]);
  // Errors of the price and stock form, shown inside that form.
  const [formErrors, setFormErrors] = useState<string[]>([]);

  // GET /products/:id when the page opens.
  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<ProductResponse>(`/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        // For a 404 the backend sends "Product with id 999 not found".
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  // PATCH /products/:id with only price and stock.
  async function handlePriceStockUpdate(values: { price: number; stock: number }) {
    try {
      await api.patch(`/products/${id}`, values);
      // Load the page data again, so the new values appear.
      const response = await api.get<ProductResponse>(`/products/${id}`);
      setProduct(response.data.data);
      setFormErrors([]);
    } catch (error) {
      setFormErrors(getErrorMessages(error));
    }
  }

  // PATCH /products/:id/toggle. The answer holds the changed product.
  async function handleToggle() {
    try {
      const response = await api.patch<ProductResponse>(`/products/${id}/toggle`);
      setProduct(response.data.data);
      setErrors([]);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  if (loading) {
    return <p className="muted">Loading...</p>;
  }

  // The product could not be loaded, for example /products/999.
  if (!product) {
    return (
      <>
        <h1 className="page-title">Product not found</h1>
        <ErrorAlert messages={errors} />
        <Link href="/products" className="text-link">
          Back to products
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">{product.name}</h1>
      <ErrorAlert messages={errors} />

      <dl className="details">
        <dt>ID</dt>
        <dd>{product.id}</dd>
        <dt>Name</dt>
        <dd>{product.name}</dd>
        <dt>Description</dt>
        <dd>{product.description || 'No description'}</dd>
        <dt>Price</dt>
        <dd>${Number(product.price).toFixed(2)}</dd>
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

      <div className="actions">
        <button type="button" className="button button-secondary" onClick={handleToggle}>
          Toggle Active
        </button>
        <Link href={`/products/${product.id}/edit`} className="text-link">
          Edit
        </Link>
      </div>

      <PriceStockForm
        initialPrice={Number(product.price)}
        initialStock={product.stock}
        onSubmit={handlePriceStockUpdate}
        errors={formErrors}
      />

      <Link href="/products" className="text-link">
        Back to products
      </Link>
    </>
  );
}

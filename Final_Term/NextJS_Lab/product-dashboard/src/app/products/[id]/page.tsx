'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from '@/custom_components/Button';
import Card from '@/custom_components/Card';
import ErrorAlert from '@/custom_components/ErrorAlert';
import Pill from '@/custom_components/Pill';
import PriceStockForm from '@/custom_components/PriceStockForm';
import SkeletonCards from '@/custom_components/SkeletonCards';
import TextLink from '@/custom_components/TextLink';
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
    return <SkeletonCards count={1} />;
  }

  // The product could not be loaded, for example /products/999.
  if (!product) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold sm:text-3xl">Product not found</h1>
        <ErrorAlert messages={errors} />
        <TextLink href="/products">Back to products</TextLink>
      </div>
    );
  }

  // Every row of the details box: a label and its value.
  const rows = [
    { label: 'ID', value: product.id },
    { label: 'Name', value: product.name },
    { label: 'Description', value: product.description || 'No description' },
    { label: 'Price', value: `$${Number(product.price).toFixed(2)}` },
    {
      label: 'Stock',
      value: (
        <span className="flex flex-wrap items-center gap-2">
          {product.stock}
          {product.stock < 10 && <Pill color="red">Low stock</Pill>}
        </span>
      ),
    },
    { label: 'Category', value: product.category },
    {
      label: 'Status',
      value: (
        <Pill color={product.isActive ? 'green' : 'gray'}>
          {product.isActive ? 'Active' : 'Inactive'}
        </Pill>
      ),
    },
    { label: 'Created at', value: formatDate(product.createdAt) },
    { label: 'Updated at', value: formatDate(product.updatedAt) },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">{product.name}</h1>
      <ErrorAlert messages={errors} />

      <Card>
        {/* Phone: the value is under its label. From sm up: two columns. */}
        <dl className="grid grid-cols-1 items-baseline gap-x-6 sm:grid-cols-[10rem_1fr] sm:gap-y-3">
          {rows.map((row) => (
            // "contents" makes this div invisible to the grid, so dt and dd are the grid cells.
            <div key={row.label} className="contents">
              <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">{row.label}</dt>
              <dd className="mb-3 sm:mb-0">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="secondary" onClick={handleToggle}>
          Toggle Active
        </Button>
        <TextLink href={`/products/${product.id}/edit`}>Edit</TextLink>
      </div>

      <PriceStockForm
        initialPrice={Number(product.price)}
        initialStock={product.stock}
        onSubmit={handlePriceStockUpdate}
        errors={formErrors}
      />

      <TextLink href="/products">Back to products</TextLink>
    </div>
  );
}

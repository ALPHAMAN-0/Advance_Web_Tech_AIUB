'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductForm from '@/custom_components/ProductForm';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductPayload, ProductResponse } from '@/types/product';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  // Errors of loading the product.
  const [loadErrors, setLoadErrors] = useState<string[]>([]);
  // Errors of saving, shown inside the form.
  const [formErrors, setFormErrors] = useState<string[]>([]);

  // GET /products/:id, to fill the form with the current values.
  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<ProductResponse>(`/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        setLoadErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  // PUT /products/:id replaces the whole product, so every editable field is sent.
  // id, createdAt and updatedAt are not sent: the backend answers 400 for unknown fields.
  async function handleReplace(payload: ProductPayload) {
    try {
      await api.put(`/products/${id}`, payload);
      router.push(`/products/${id}`);
    } catch (error) {
      setFormErrors(getErrorMessages(error));
    }
  }

  if (loading) {
    return <p className="muted">Loading...</p>;
  }

  if (!product) {
    return (
      <>
        <h1 className="page-title">Product not found</h1>
        <ErrorAlert messages={loadErrors} />
        <Link href="/products" className="text-link">
          Back to products
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">Edit Product</h1>
      <ProductForm
        // The form works with text, so the numbers become text here.
        initialValues={{
          name: product.name,
          description: product.description ?? '',
          price: String(product.price),
          stock: String(product.stock),
          category: product.category,
          isActive: product.isActive,
        }}
        onSubmit={handleReplace}
        errors={formErrors}
        submitLabel="Save Changes"
      />
      <p className="toolbar">
        <Link href={`/products/${id}`} className="text-link">
          Back to details
        </Link>
      </p>
    </>
  );
}

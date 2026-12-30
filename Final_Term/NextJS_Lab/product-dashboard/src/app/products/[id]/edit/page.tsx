'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductForm from '@/custom_components/ProductForm';
import SkeletonCards from '@/custom_components/SkeletonCards';
import TextLink from '@/custom_components/TextLink';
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
    return <SkeletonCards count={1} />;
  }

  if (!product) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold sm:text-3xl">Product not found</h1>
        <ErrorAlert messages={loadErrors} />
        <TextLink href="/products">Back to products</TextLink>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Edit Product</h1>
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
      <TextLink href={`/products/${id}`}>Back to details</TextLink>
    </div>
  );
}

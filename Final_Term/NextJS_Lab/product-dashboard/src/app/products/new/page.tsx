'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ProductForm from '@/custom_components/ProductForm';
import { api, getErrorMessages } from '@/lib/api';
import type { ProductFormValues, ProductPayload } from '@/types/product';

// A new product starts with empty fields. "Active" is checked.
const emptyProduct: ProductFormValues = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: '',
  isActive: true,
};

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  // POST /products with the data from the form.
  async function handleCreate(payload: ProductPayload) {
    try {
      await api.post('/products', payload);
      // Go to the Products page. The new product is at the top of the list.
      router.push('/products');
    } catch (error) {
      // Status 400: the backend sends one message for each rule that failed.
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <>
      <h1 className="page-title">Add Product</h1>
      <ProductForm
        initialValues={emptyProduct}
        onSubmit={handleCreate}
        errors={errors}
        submitLabel="Add Product"
      />
      <p className="toolbar">
        <Link href="/products" className="text-link">
          Back to products
        </Link>
      </p>
    </>
  );
}

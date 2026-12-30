'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductCard from '@/custom_components/ProductCard';
import SkeletonCards from '@/custom_components/SkeletonCards';
import TextLink from '@/custom_components/TextLink';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductListResponse } from '@/types/product';

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  // The name arrives encoded: "Office Supplies" is "Office%20Supplies" in the URL.
  // decodeURIComponent turns it back into the real name.
  const category = decodeURIComponent(params.category);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  // GET /products/category/:cat when the page opens.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>(
          `/products/category/${encodeURIComponent(category)}`,
        );
        setProducts(response.data.data);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [category]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Category: {category}</h1>

      <ErrorAlert messages={errors} />

      {loading && <SkeletonCards />}

      {!loading && errors.length === 0 && products.length === 0 && (
        <p className="text-slate-600 dark:text-slate-400">No products in this category</p>
      )}

      {products.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <TextLink href="/products">Back to products</TextLink>
    </div>
  );
}

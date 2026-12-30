'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductCard from '@/custom_components/ProductCard';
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
    <>
      <h1 className="page-title">Category: {category}</h1>

      <ErrorAlert messages={errors} />

      {loading && <p className="muted">Loading...</p>}

      {!loading && errors.length === 0 && products.length === 0 && (
        <p className="muted">No products in this category</p>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <p className="toolbar">
        <Link href="/products" className="text-link">
          Back to products
        </Link>
      </p>
    </>
  );
}

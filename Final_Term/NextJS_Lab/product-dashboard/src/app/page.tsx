'use client';

import { useEffect, useState } from 'react';
import Card from '@/custom_components/Card';
import ErrorAlert from '@/custom_components/ErrorAlert';
import SkeletonCards from '@/custom_components/SkeletonCards';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductListResponse } from '@/types/product';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  // Load all products once, when the page opens.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>('/products');
        setProducts(response.data.data);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // The three numbers are calculated from the products the API sent.
  const stats = [
    { label: 'Total products', value: products.length },
    { label: 'Active products', value: products.filter((product) => product.isActive).length },
    { label: 'Total stock', value: products.reduce((sum, product) => sum + product.stock, 0) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blue-600 sm:text-4xl dark:text-blue-400">
          Product Inventory Dashboard
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          See every product, its price and its stock in one place.
        </p>
      </div>

      <ErrorAlert messages={errors} />

      {loading && <SkeletonCards count={3} />}

      {/* The numbers are only shown when the products were loaded. */}
      {!loading && errors.length === 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

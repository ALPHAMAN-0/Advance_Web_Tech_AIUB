'use client';

import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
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
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <>
      <h1 className="page-title">Product Inventory Dashboard</h1>
      <p className="muted">See every product, its price and its stock in one place.</p>

      <ErrorAlert messages={errors} />

      {loading && <p className="muted">Loading...</p>}

      {/* The numbers are only shown when the products were loaded. */}
      {!loading && errors.length === 0 && (
        <div className="stats">
          <div className="stat">
            <p className="stat-number">{totalProducts}</p>
            <p className="muted">Total products</p>
          </div>
          <div className="stat">
            <p className="stat-number">{activeProducts}</p>
            <p className="muted">Active products</p>
          </div>
          <div className="stat">
            <p className="stat-number">{totalStock}</p>
            <p className="muted">Total stock</p>
          </div>
        </div>
      )}
    </>
  );
}

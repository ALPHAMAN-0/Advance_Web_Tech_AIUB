'use client';

import { useEffect, useState } from 'react';
import Card from '@/custom_components/Card';
import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductNameList from '@/custom_components/ProductNameList';
import TextLink from '@/custom_components/TextLink';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductListResponse } from '@/types/product';

// CSR: this is a Client Component. The HTML that the server sends only says
// "Loading...". The browser then asks the API for the products.
export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  // The time when the browser got the data. Empty until the data is there.
  const [loadedAt, setLoadedAt] = useState('');

  // Runs in the browser, after the page opens.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>('/products');
        setProducts(response.data.data);
        setLoadedAt(new Date().toLocaleTimeString('en-US'));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">CSR: Client-Side Rendering</h1>
      <p className="text-slate-600 dark:text-slate-400">
        The browser loaded these products with Axios. Refresh the page: you see
        &quot;Loading...&quot; first, and the time changes.
      </p>

      <ErrorAlert messages={errors} />

      {loading && <p>Loading...</p>}

      {loadedAt !== '' && (
        <>
          <Card>
            <p className="text-sm text-slate-600 dark:text-slate-400">The browser got the data at</p>
            <p className="text-2xl font-bold">{loadedAt}</p>
          </Card>
          <ProductNameList products={products} />
        </>
      )}

      <TextLink href="/rendering">Back to rendering</TextLink>
    </div>
  );
}

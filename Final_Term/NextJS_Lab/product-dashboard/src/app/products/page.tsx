'use client';

import { useEffect, useState } from 'react';
import Button from '@/custom_components/Button';
import ErrorAlert from '@/custom_components/ErrorAlert';
import FormField from '@/custom_components/FormField';
import ProductCard from '@/custom_components/ProductCard';
import SkeletonCards from '@/custom_components/SkeletonCards';
import TextLink from '@/custom_components/TextLink';
import { api, getErrorMessages } from '@/lib/api';
import type { Product, ProductListResponse, ProductResponse } from '@/types/product';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  // keyword is the text in the search box while the user types.
  // search is the text that was really searched for (set by the Search button).
  const [keyword, setKeyword] = useState('');
  const [search, setSearch] = useState('');

  // Runs when the page opens and again every time "search" changes.
  useEffect(() => {
    async function loadProducts() {
      try {
        // Empty search: GET /products. Otherwise: GET /products/search?keyword=...
        // The backend sends the newest product first.
        const response =
          search === ''
            ? await api.get<ProductListResponse>('/products')
            : await api.get<ProductListResponse>('/products/search', {
                params: { keyword: search },
              });
        setProducts(response.data.data);
        setErrors([]);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [search]);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(keyword.trim());
  }

  // PATCH /products/:id/toggle. The answer holds the changed product,
  // so it replaces the old one in the list. No page reload is needed.
  async function handleToggle(id: number) {
    try {
      const response = await api.patch<ProductResponse>(`/products/${id}/toggle`);
      const updated = response.data.data;
      setProducts(products.map((product) => (product.id === id ? updated : product)));
      setErrors([]);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  // DELETE /products/:id, after the user says yes.
  async function handleDelete(id: number) {
    if (!window.confirm('Delete this product?')) return;

    try {
      await api.delete(`/products/${id}`);
      // Take the product out of the list on the screen.
      setProducts(products.filter((product) => product.id !== id));
      setErrors([]);
    } catch (error) {
      // For example 404 when the product was already deleted.
      setErrors(getErrorMessages(error));
    }
  }

  // The category names of the products on screen, each name once.
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold sm:text-3xl">Products</h1>
        <TextLink href="/products/new">Add Product</TextLink>
      </div>

      {/* One column on a phone, one row from sm up. */}
      <form className="flex flex-col gap-2 sm:max-w-md sm:flex-row sm:items-end" onSubmit={handleSearch}>
        <FormField
          label="Search by name"
          name="keyword"
          placeholder="Product name"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <Button type="submit">Search</Button>
      </form>

      {categories.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="text-slate-600 dark:text-slate-400">Categories:</span>
          {categories.map((category) => (
            // A category name can have a space, so it is encoded for the URL.
            <TextLink key={category} href={`/products/category/${encodeURIComponent(category)}`}>
              {category}
            </TextLink>
          ))}
        </p>
      )}

      <ErrorAlert messages={errors} />

      {/* Six gray cards are shown while the products are loading. */}
      {loading && <SkeletonCards />}

      {!loading && errors.length === 0 && products.length === 0 && (
        <p className="text-slate-600 dark:text-slate-400">
          {search === '' ? 'No products yet' : `No products match "${search}"`}
        </p>
      )}

      {/* 1 column on a phone, 2 on a tablet, 3 on a desktop. */}
      {products.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

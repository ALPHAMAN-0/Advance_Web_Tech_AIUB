'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import ProductCard from '@/custom_components/ProductCard';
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
    <>
      <h1 className="page-title">Products</h1>

      <div className="toolbar">
        <form className="actions" onSubmit={handleSearch}>
          <label htmlFor="keyword">Search</label>
          <input
            id="keyword"
            type="text"
            className="input"
            placeholder="Product name"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          <button type="submit" className="button">
            Search
          </button>
        </form>

        <Link href="/products/new" className="text-link">
          Add Product
        </Link>
      </div>

      {categories.length > 0 && (
        <p className="toolbar">
          <span className="muted">Categories:</span>
          {categories.map((category) => (
            // A category name can have a space, so it is encoded for the URL.
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className="text-link"
            >
              {category}
            </Link>
          ))}
        </p>
      )}

      <ErrorAlert messages={errors} />

      {loading && <p className="muted">Loading...</p>}

      {!loading && errors.length === 0 && products.length === 0 && (
        <p className="muted">
          {search === '' ? 'No products yet' : `No products match "${search}"`}
        </p>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </>
  );
}

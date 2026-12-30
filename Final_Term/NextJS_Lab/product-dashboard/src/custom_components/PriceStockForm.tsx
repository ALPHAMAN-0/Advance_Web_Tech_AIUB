'use client';

import { useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import styles from './PriceStockForm.module.css';

type PriceStockFormProps = {
  initialPrice: number;
  initialStock: number;
  // The details page sends the PATCH request.
  onSubmit: (values: { price: number; stock: number }) => Promise<void>;
  errors: string[];
};

// A small form that changes only the price and the stock of a product.
export default function PriceStockForm({ initialPrice, initialStock, onSubmit, errors }: PriceStockFormProps) {
  const [price, setPrice] = useState(String(initialPrice));
  const [stock, setStock] = useState(String(initialStock));
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    // Inputs give text, so both values are converted to numbers.
    await onSubmit({ price: Number(price), stock: Number(stock) });
    setSubmitting(false);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Update price and stock</h2>
      <ErrorAlert messages={errors} />

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="quick-price">Price</label>
          <input
            id="quick-price"
            type="number"
            step="0.01"
            className="input"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="quick-stock">Stock</label>
          <input
            id="quick-stock"
            type="number"
            className="input"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
          />
        </div>

        <button type="submit" className="button" disabled={submitting}>
          {submitting ? 'Updating...' : 'Update'}
        </button>
      </div>
    </form>
  );
}

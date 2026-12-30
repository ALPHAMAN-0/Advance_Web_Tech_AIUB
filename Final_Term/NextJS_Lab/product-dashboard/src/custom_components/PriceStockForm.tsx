'use client';

import { useState } from 'react';
import Button from '@/custom_components/Button';
import Card from '@/custom_components/Card';
import ErrorAlert from '@/custom_components/ErrorAlert';
import FormField from '@/custom_components/FormField';
import { hasFieldError } from '@/lib/api';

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
    <Card>
      {/* noValidate switches the browser's own checks off, so the backend's messages are shown. */}
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <h2 className="text-lg font-semibold">Update price and stock</h2>
        <ErrorAlert messages={errors} />

        {/* One column on a phone, one row from sm up. */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <FormField
            label="Price"
            name="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            invalid={hasFieldError(errors, 'price')}
          />
          <FormField
            label="Stock"
            name="stock"
            type="number"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
            invalid={hasFieldError(errors, 'stock')}
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Updating...' : 'Update'}
          </Button>
        </div>
      </form>
    </Card>
  );
}

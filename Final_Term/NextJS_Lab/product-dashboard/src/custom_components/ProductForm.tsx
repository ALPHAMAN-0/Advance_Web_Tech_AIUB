'use client';

import { useState } from 'react';
import Button from '@/custom_components/Button';
import Card from '@/custom_components/Card';
import ErrorAlert from '@/custom_components/ErrorAlert';
import FormField from '@/custom_components/FormField';
import { hasFieldError } from '@/lib/api';
import type { ProductFormValues, ProductPayload } from '@/types/product';

type ProductFormProps = {
  // The values the form starts with: empty for a new product, filled for an edit.
  initialValues: ProductFormValues;
  // The page decides what happens on submit (POST for new, PUT for edit).
  onSubmit: (payload: ProductPayload) => Promise<void>;
  // Error messages from the backend, shown above the form.
  errors: string[];
  submitLabel: string;
};

// The form for a whole product. The "Add Product" and "Edit Product" pages both use it.
export default function ProductForm({ initialValues, onSubmit, errors, submitLabel }: ProductFormProps) {
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);

  // One handler for the text inputs: the input's name says which field to change.
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Inputs give text, so price and stock are converted to numbers.
    const payload: ProductPayload = {
      name: values.name.trim(),
      price: Number(values.price),
      category: values.category.trim(),
      isActive: values.isActive,
    };

    // Optional fields are only sent when they are filled in.
    // If they are left out, the backend uses its defaults.
    if (values.description.trim() !== '') {
      payload.description = values.description.trim();
    }
    if (values.stock.trim() !== '') {
      payload.stock = Number(values.stock);
    }

    setSubmitting(true);
    await onSubmit(payload);
    setSubmitting(false);
  }

  return (
    <Card className="max-w-xl">
      {/* noValidate switches the browser's own checks off, so the backend's messages are shown. */}
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <ErrorAlert messages={errors} />

        <FormField
          label="Name"
          name="name"
          value={values.name}
          onChange={handleChange}
          invalid={hasFieldError(errors, 'name')}
        />

        <FormField
          label="Description (optional)"
          name="description"
          value={values.description}
          onChange={handleChange}
          invalid={hasFieldError(errors, 'description')}
        />

        {/* One column on a phone, price and stock next to each other from sm up. */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <FormField
            label="Price"
            name="price"
            type="number"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            invalid={hasFieldError(errors, 'price')}
          />
          <FormField
            label="Stock (optional)"
            name="stock"
            type="number"
            value={values.stock}
            onChange={handleChange}
            invalid={hasFieldError(errors, 'stock')}
          />
        </div>

        <FormField
          label="Category"
          name="category"
          value={values.category}
          onChange={handleChange}
          invalid={hasFieldError(errors, 'category')}
        />

        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 accent-brand"
            checked={values.isActive}
            onChange={(event) => setValues({ ...values, isActive: event.target.checked })}
          />
          Active
        </label>

        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </Button>
      </form>
    </Card>
  );
}

'use client';

import { useState } from 'react';
import ErrorAlert from '@/custom_components/ErrorAlert';
import type { ProductFormValues, ProductPayload } from '@/types/product';
import styles from './ProductForm.module.css';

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
  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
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
    <form className={styles.form} onSubmit={handleSubmit}>
      <ErrorAlert messages={errors} />

      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" className="input" value={values.name} onChange={handleChange} />
      </div>

      <div className={styles.field}>
        <label htmlFor="description">Description (optional)</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="input"
          value={values.description}
          onChange={handleChange}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="price">Price</label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            className="input"
            value={values.price}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="stock">Stock (optional)</label>
          <input
            id="stock"
            name="stock"
            type="number"
            className="input"
            value={values.stock}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="category">Category</label>
        <input
          id="category"
          name="category"
          type="text"
          className="input"
          value={values.category}
          onChange={handleChange}
        />
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={values.isActive}
          onChange={(event) => setValues({ ...values, isActive: event.target.checked })}
        />
        Active
      </label>

      <button type="submit" className="button" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}

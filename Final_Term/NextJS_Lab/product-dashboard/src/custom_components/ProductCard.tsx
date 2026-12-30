import Link from 'next/link';
import type { Product } from '@/types/product';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
  // The two buttons are optional. A page that passes a function gets the button.
  onToggle?: (id: number) => void;
  onDelete?: (id: number) => void;
};

// One card for one product. It gets the whole product object as a single prop.
export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <h2 className={styles.name}>{product.name}</h2>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.description}>{product.description || 'No description'}</p>

      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p className={product.isActive ? styles.active : styles.inactive}>
        {product.isActive ? 'Active' : 'Inactive'}
      </p>

      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>

      <div className="actions">
        {onToggle && (
          <button type="button" className="button button-secondary" onClick={() => onToggle(product.id)}>
            Toggle Active
          </button>
        )}
        {onDelete && (
          <button type="button" className="button button-danger" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        )}
      </div>
    </article>
  );
}

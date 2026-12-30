import Link from 'next/link';
import type { Product } from '@/types/product';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
};

// One card for one product. It gets the whole product object as a single prop.
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <h2 className={styles.name}>{product.name}</h2>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.description}>{product.description || 'No description'}</p>

      <p>Price: ${product.price.toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p className={product.isActive ? styles.active : styles.inactive}>
        {product.isActive ? 'Active' : 'Inactive'}
      </p>

      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
    </article>
  );
}

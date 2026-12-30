import ProductCard from '@/custom_components/ProductCard';
import { products } from '@/data/products';

export default function ProductsPage() {
  return (
    <>
      <h1 className="page-title">Products</h1>
      <p className="muted">{products.length} products in the inventory.</p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
